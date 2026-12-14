-- Manual, read-only. Report counts and dependencies without exporting personal data.
begin read only;

select current_database() as database_name,
       to_regnamespace('ai_office') as live_schema,
       to_regnamespace('retired_ai_office') as archived_schema;

select schemaname, tablename,
       (xpath('/table/row/total/text()', query_to_xml(
         format('select count(*) as total from %I.%I', schemaname, tablename),
         false, false, ''
       )))[1]::text::bigint as row_count,
       rowsecurity
from pg_tables
where schemaname in ('ai_office', 'retired_ai_office')
order by schemaname, tablename;

select conrelid::regclass as from_table, confrelid::regclass as to_table,
       pg_get_constraintdef(oid) as foreign_key
from pg_constraint
where contype = 'f' and (
  connamespace in (to_regnamespace('ai_office'), to_regnamespace('retired_ai_office'))
  or confrelid in (select oid from pg_class where relnamespace in (
    to_regnamespace('ai_office'), to_regnamespace('retired_ai_office')
  ))
);

select pubname, schemaname, tablename
from pg_publication_tables
where schemaname in ('ai_office', 'retired_ai_office');

select pg_describe_object(d.classid, d.objid, d.objsubid) as dependent,
       pg_describe_object(d.refclassid, d.refobjid, d.refobjsubid) as references_object
from pg_depend d
cross join lateral pg_identify_object(d.refclassid, d.refobjid, d.refobjsubid) referenced
cross join lateral pg_identify_object(d.classid, d.objid, d.objsubid) dependent
where referenced.schema in ('ai_office', 'retired_ai_office')
  and dependent.schema is distinct from referenced.schema;

select schemaname, tablename, policyname, roles, cmd, qual, with_check
from pg_policies
where schemaname = 'realtime' and tablename = 'messages'
  and (policyname like 'ai_office_%' or concat(qual, with_check) like '%ai-office:office:v1%');

-- Job commands are inspected for references without returning tokens or URLs.
select case when to_regclass('cron.job') is not null then query_to_xml(
  $query$select jobid, active from cron.job
    where command ~* '(ai[-_]office|retired_ai_office|scraper[-_]kit)'$query$,
  false, false, ''
) end as matching_database_jobs;

select n.nspname, p.proname, pg_get_function_identity_arguments(p.oid) as arguments
from pg_proc p join pg_namespace n on n.oid = p.pronamespace
where n.nspname not in ('ai_office', 'retired_ai_office', 'pg_catalog', 'information_schema')
  and p.prosrc ~* '(^|[^a-z0-9_])(ai_office|retired_ai_office)([^a-z0-9_]|$)';

commit;
