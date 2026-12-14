-- Manual, read-only. Verify grants without disclosing owner IDs or the intake secret.
begin read only;
select to_regnamespace('business_suite') is not null as schema_exists,
       (select count(*) from business_suite.owners) as owner_count,
       exists (select 1 from business_suite.intake_config where singleton) as intake_configured,
       has_function_privilege('anon', 'business_suite.accept_lead(text,text,uuid,jsonb)', 'execute') as intake_rpc_available,
       not has_table_privilege('anon', 'business_suite.leads', 'select,insert,update,delete') as intake_cannot_access_table,
       not has_table_privilege('authenticated', 'business_suite.intake_config', 'select') as digest_is_private;
commit;
