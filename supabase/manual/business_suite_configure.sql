-- Owner only, in SQL Editor after review and deployment configuration.
-- Replace these blank inputs. Use an existing owner UID from Auth.
-- Install only the SHA-256 hex digest of the server secret, never the secret itself.
begin;
do $$
declare
  owner_input text := '14bbcc1f-b70e-483f-8bc8-a35dd7eeb5b1';
  digest_input text := '132d39a9302ac84bbaec842b0c938c2b1f7f2d84f79ef04052bf8a21a20675a3';
  privacy_input text := 'v1';
begin
  if owner_input = '' or digest_input !~ '^[0-9a-f]{64}$' or privacy_input = '' then
    raise exception 'Set the owner UID, SHA-256 digest and approved privacy version first';
  end if;
  insert into business_suite.owners values (owner_input::uuid) on conflict do nothing;
  insert into business_suite.intake_config(singleton,key_digest,privacy_version)
  values (true,decode(digest_input,'hex'),privacy_input)
  on conflict (singleton) do update set key_digest=excluded.key_digest,
    privacy_version=excluded.privacy_version;
end;
$$;
commit;
