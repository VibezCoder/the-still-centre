CREATE TABLE public.event_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  event_type text NOT NULL,
  guest_count integer NOT NULL,
  event_date date,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.event_enquiries TO service_role;
ALTER TABLE public.event_enquiries ENABLE ROW LEVEL SECURITY;