
-- Recreate handle_new_user to read role from user metadata
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  _role app_role;
BEGIN
  INSERT INTO public.profiles (user_id, full_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', ''));

  -- Read role from signup metadata, default to 'client'
  -- Only allow 'client' or 'employee' from signup; 'admin' must be set manually
  _role := COALESCE(
    CASE 
      WHEN NEW.raw_user_meta_data->>'role' IN ('client', 'employee') 
      THEN (NEW.raw_user_meta_data->>'role')::app_role
      ELSE 'client'::app_role
    END,
    'client'::app_role
  );

  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, _role);

  RETURN NEW;
END;
$function$;

-- Ensure the trigger exists
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
