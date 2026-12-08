-- Prevent authenticated clients from creating paid FTA profiles.
-- Trusted server-side roles remain able to create/update verified entitlements.
-- This migration affects INSERT only; the existing protect_tier() UPDATE trigger remains in place.

CREATE OR REPLACE FUNCTION public.protect_tier_insert()
RETURNS trigger
LANGUAGE plpgsql
AS $function$
BEGIN
  IF current_user IN (
    'postgres',
    'service_role',
    'supabase_admin',
    'supabase_auth_admin'
  ) THEN
    RETURN NEW;
  END IF;

  IF NEW.subscription_tier IS DISTINCT FROM 'free'
     OR NEW.subscription_expiry IS NOT NULL THEN
    RAISE EXCEPTION 'subscription entitlements require server-side verification'
      USING ERRCODE = '42501';
  END IF;

  RETURN NEW;
END;
$function$;

REVOKE ALL ON FUNCTION public.protect_tier_insert() FROM PUBLIC;

DROP TRIGGER IF EXISTS protect_tier_insert ON public.profiles;

CREATE TRIGGER protect_tier_insert
BEFORE INSERT ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.protect_tier_insert();
