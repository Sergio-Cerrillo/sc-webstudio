-- Manual only. Never run with the archive migration as a batch.
-- Requires verified backup, confirmed exclusivity, and explicit deletion approval.
-- RESTRICT blocks dependencies outside the approved objects; the transaction rolls back.
begin;

do $$
declare
  archive regnamespace := to_regnamespace('retired_ai_office');
  item record;
  approved_tables constant text[] := array[
    'owners','companies','contacts','opportunities','pipeline_history','commercial_profile','company_evidence',
    'worker_identity','worker_presence','employees','tasks','task_attempts','task_events','office_events',
    'prospect_sources','prospect_weights','prospect_candidates','commercial_cards','tavily_search_usage'
  ];
  protected_tables constant text[] := array[
    'companies','contacts','opportunities','pipeline_history','company_evidence','prospect_candidates','commercial_cards'
  ];
  has_data boolean;
  objects text;
begin
  if archive is null then
    if to_regnamespace('ai_office') is not null then
      raise exception 'The live schema must be reviewed and archived first';
    end if;
    return;
  end if;

  -- Block writes while checking rows. No deletion when the legacy CRM contains business records.
  for item in select relname from pg_class where relnamespace = archive and relkind in ('r', 'p') order by oid loop
    if not item.relname = any(approved_tables) then
      raise exception 'Unexpected table in retired schema: %', item.relname;
    end if;
    execute format('lock table retired_ai_office.%I in access exclusive mode', item.relname);
  end loop;
  for item in select relname from pg_class where relnamespace = archive and relname = any(protected_tables) loop
    execute format('select exists (select 1 from retired_ai_office.%I)', item.relname) into has_data;
    if has_data then
      raise exception 'Preserve and review the business records in retired_ai_office.% before any purge', item.relname;
    end if;
  end loop;

  select string_agg(format('retired_ai_office.%I', relname), ', ') into objects
  from pg_class where relnamespace = archive and relkind in ('r', 'p');
  if objects is not null then execute 'drop table ' || objects || ' restrict'; end if;

  select string_agg(format('retired_ai_office.%I(%s)', proname, pg_get_function_identity_arguments(oid)), ', ')
  into objects from pg_proc where pronamespace = archive and prokind = 'f';
  if objects is not null then execute 'drop function ' || objects || ' restrict'; end if;

  drop type if exists retired_ai_office.pipeline_stage restrict;
  drop schema retired_ai_office restrict;
end;
$$;

commit;
