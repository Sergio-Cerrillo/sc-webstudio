-- Manual only. Run after inventory, dependency review, backup, and owner approval.
-- Retains all records, so active business records can be identified and recovered.
begin;

do $$
declare
  policy record;
begin
  if to_regnamespace('ai_office') is null then
    return;
  end if;
  if to_regnamespace('retired_ai_office') is not null then
    raise exception 'An archive already exists; review both schemas before continuing';
  end if;

  -- Remove only the module's four policies on its dedicated broadcast topic.
  for policy in
    select polname, coalesce(pg_get_expr(polqual, polrelid), '') ||
      coalesce(pg_get_expr(polwithcheck, polrelid), '') as expression
    from pg_policy
    where polrelid = to_regclass('realtime.messages') and polname in (
      'ai_office_receive_office', 'ai_office_isolate_office',
      'ai_office_deny_anon_office', 'ai_office_deny_client_publish'
    )
  loop
    if position('ai-office:office:v1' in policy.expression) = 0 then
      raise exception 'Unexpected Realtime policy definition: %', policy.polname;
    end if;
    execute format('drop policy %I on realtime.messages', policy.polname);
  end loop;

  revoke all on schema ai_office from public, anon, authenticated, service_role;
  alter schema ai_office rename to retired_ai_office;
end;
$$;

commit;
