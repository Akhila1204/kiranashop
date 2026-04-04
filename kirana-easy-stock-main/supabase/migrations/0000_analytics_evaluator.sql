-- Ensure the needed tables exist for the deterministic calculation

CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0,
    selling_price NUMERIC NOT NULL DEFAULT 0,
    cost_price NUMERIC NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.sales (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    items JSONB NOT NULL,
    total_amount NUMERIC NOT NULL DEFAULT 0,
    timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.restocks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES public.products(id),
    quantity_added INTEGER NOT NULL,
    cost_price NUMERIC NOT NULL,
    total_cost NUMERIC NOT NULL,
    timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    total_revenue NUMERIC NOT NULL DEFAULT 0,
    total_cost NUMERIC NOT NULL DEFAULT 0,
    total_profit NUMERIC NOT NULL DEFAULT 0,
    top_products JSONB,
    low_products JSONB,
    business_status TEXT,
    timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security (RLS) but allow access for now
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sales ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.restocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anon read access on products" ON public.products FOR SELECT USING (true);
CREATE POLICY "Allow anon read access on sales" ON public.sales FOR SELECT USING (true);
CREATE POLICY "Allow anon read access on restocks" ON public.restocks FOR SELECT USING (true);
CREATE POLICY "Allow anon read access on analytics" ON public.analytics FOR SELECT USING (true);

CREATE POLICY "Allow service role full access" ON public.products USING (true);
CREATE POLICY "Allow service role full access" ON public.sales USING (true);
CREATE POLICY "Allow service role full access" ON public.restocks USING (true);
CREATE POLICY "Allow service role full access" ON public.analytics USING (true);
