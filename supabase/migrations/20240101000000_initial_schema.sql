-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

--------------------------------------------------------------------------------
-- 1. Customers (Tenants)
--------------------------------------------------------------------------------
CREATE TABLE public.customers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- RLS: Only accessible by users belonging to this customer (defined later via profiles)
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;

--------------------------------------------------------------------------------
-- 2. Profiles (Users)
-- Links to auth.users.
-- Note: 'role' is stored here.
--------------------------------------------------------------------------------
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    customer_id UUID NOT NULL REFERENCES public.customers(id),
    full_name TEXT,
    email TEXT, -- Denormalized for convenience
    role TEXT NOT NULL CHECK (role IN ('admin', 'manager', 'content_approver', 'viewer')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

--------------------------------------------------------------------------------
-- 3. Screens
--------------------------------------------------------------------------------
CREATE TABLE public.screens (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID NOT NULL REFERENCES public.customers(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    description TEXT,
    location TEXT,
    status TEXT NOT NULL DEFAULT 'offline' CHECK (status IN ('offline', 'online', 'paired', 'new')),
    last_seen_at TIMESTAMPTZ,

    -- Pairing info
    pairing_code TEXT UNIQUE,
    pairing_code_expires_at TIMESTAMPTZ,

    -- Player configuration
    config JSONB DEFAULT '{}'::JSONB, -- Stores current layout, playlist, etc.

    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.screens ENABLE ROW LEVEL SECURITY;

--------------------------------------------------------------------------------
-- 4. Assets
--------------------------------------------------------------------------------
CREATE TABLE public.assets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID NOT NULL REFERENCES public.customers(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('image', 'video', 'pdf', 'app', 'layout')),
    url TEXT, -- Can be null for 'app' types that are pure config
    metadata JSONB DEFAULT '{}'::JSONB, -- file_size, duration, app_config, etc.
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.assets ENABLE ROW LEVEL SECURITY;

--------------------------------------------------------------------------------
-- Helper Functions for RLS
--------------------------------------------------------------------------------

-- Function to get the current user's customer_id
CREATE OR REPLACE FUNCTION public.get_my_customer_id()
RETURNS UUID AS $$
BEGIN
  RETURN (SELECT customer_id FROM public.profiles WHERE id = auth.uid());
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

--------------------------------------------------------------------------------
-- RLS Policies
--------------------------------------------------------------------------------

-- CUSTOMERS
-- Users can view their own customer
CREATE POLICY "Users can view own customer" ON public.customers
    FOR SELECT
    USING (id = public.get_my_customer_id());

-- PROFILES
-- Users can view profiles in their own customer
CREATE POLICY "Users can view profiles in same customer" ON public.profiles
    FOR SELECT
    USING (customer_id = public.get_my_customer_id());

-- Users can update their own profile
CREATE POLICY "Users can update own profile" ON public.profiles
    FOR UPDATE
    USING (id = auth.uid());

-- SCREENS
-- Users can view/create/update/delete screens in their customer
CREATE POLICY "Users can manage screens in own customer" ON public.screens
    FOR ALL
    USING (customer_id = public.get_my_customer_id());

-- ASSETS
-- Users can manage assets in their customer
CREATE POLICY "Users can manage assets in own customer" ON public.assets
    FOR ALL
    USING (customer_id = public.get_my_customer_id());

--------------------------------------------------------------------------------
-- Player Access (Simple version for MVP)
-- Ideally, we create a function or use a separate mechanism.
-- For now, we allow reading screens if you have the pairing code (for pairing)
-- or if you are the owner.
--------------------------------------------------------------------------------

-- NOTE: Real-world player auth needs more robust token handling.
-- We'll assume the backend (Next.js API) handles the sensitive 'pairing' logic
-- using a service role, and the player connects via a public API that validates
-- a device token issued after pairing.
-- Thus, no specific public RLS needed for screens unless we want direct access.

--------------------------------------------------------------------------------
-- Trigger for new user handling (Optional / Admin controlled)
-- Since "No public signup", we assume users are created via API.
--------------------------------------------------------------------------------
