\getenv demo_password POSTGRES_PASSWORD
alter user authenticator with password :'demo_password';
alter user supabase_auth_admin with password :'demo_password';
