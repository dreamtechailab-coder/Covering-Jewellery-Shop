-- Run ONCE in the Supabase SQL editor after `prisma migrate deploy`.
-- All data access goes through the Express backend (Prisma, as the table owner), which bypasses RLS.
-- Enabling RLS with NO policies means the public anon/authenticated Data API can read or write nothing.
ALTER TABLE public."Admin"              ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Customer"           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Address"            ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Category"           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Product"            ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."ProductImage"       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Inventory"          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Cart"               ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."CartItem"           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Order"              ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."OrderItem"          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Payment"            ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."OrderStatusHistory" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employees            ENABLE ROW LEVEL SECURITY;
ALTER TABLE public._prisma_migrations   ENABLE ROW LEVEL SECURITY;
