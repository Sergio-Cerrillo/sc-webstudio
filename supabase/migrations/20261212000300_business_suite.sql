-- Manual only. Creates isolated business data; does not modify existing users or tables.
begin;
create schema business_suite;
revoke all on schema business_suite from public, anon, authenticated, service_role;
grant usage on schema business_suite to anon, authenticated;

create table business_suite.owners (
  user_id uuid primary key references auth.users(id) on delete cascade
);
create function business_suite.is_owner() returns boolean language sql stable security definer
set search_path = '' as $$
  select coalesce((auth.jwt()->>'is_anonymous')::boolean, false) = false
     and exists (select 1 from business_suite.owners where user_id = auth.uid())
$$;
revoke all on function business_suite.is_owner() from public, anon, authenticated, service_role;
grant execute on function business_suite.is_owner() to authenticated;
alter table business_suite.owners enable row level security;

create table business_suite.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(btrim(name)) between 1 and 100),
  company text not null default '' check (length(company) <= 140),
  email text not null check (length(email) <= 254 and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  phone text not null default '' check (length(phone) <= 40),
  website text not null default '' check (length(website) <= 500 and (website = '' or website ~ '^https?://')),
  sector text not null default '' check (sector in ('','hosteleria','bienestar','deporte','otro')),
  objective text not null default '' check (objective in ('','presencia','ventas','procesos','captacion','personalizado')),
  message text not null check (length(btrim(message)) between 10 and 3000),
  source text not null check (source in ('diagnostico','manual')),
  attribution jsonb not null default '{}' check (jsonb_typeof(attribution) = 'object' and length(attribution::text) <= 1024),
  privacy_version text check (length(privacy_version) <= 100),
  stage text not null default 'nuevo' check (stage in ('nuevo','contactado','cualificado','propuesta','ganado','perdido')),
  qualification text not null default 'pendiente' check (qualification in ('pendiente','encaja','no_encaja')),
  notes text not null default '' check (length(notes) <= 3000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default clock_timestamp()
);
create index leads_created_idx on business_suite.leads(created_at desc, id);
create index leads_stage_created_idx on business_suite.leads(stage, created_at desc, id);

create table business_suite.followups (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references business_suite.leads(id) on delete restrict,
  kind text not null check (kind in ('seguimiento','reunion')),
  title text not null check (length(btrim(title)) between 1 and 160),
  due_on date not null,
  completed_at timestamptz,
  created_at timestamptz not null default now()
);
create index followups_open_idx on business_suite.followups(due_on, id) where completed_at is null;

create table business_suite.templates (
  id uuid primary key default gen_random_uuid(),
  title text not null check (length(btrim(title)) between 1 and 120),
  body text not null check (length(btrim(body)) between 1 and 3000),
  updated_at timestamptz not null default clock_timestamp()
);

create table business_suite.activity (
  id bigint generated always as identity primary key,
  lead_id uuid not null references business_suite.leads(id) on delete restrict,
  kind text not null check (kind in ('alta','etapa','cualificacion','edicion','seguimiento','completado')),
  detail text not null default '' check (length(detail) <= 160),
  created_at timestamptz not null default now()
);

create table business_suite.intake_config (
  singleton boolean primary key default true check (singleton),
  key_digest bytea not null check (octet_length(key_digest) = 32),
  privacy_version text not null check (length(btrim(privacy_version)) between 1 and 100)
);
create table business_suite.intake_limits (
  bucket text not null,
  window_at timestamptz not null,
  hits integer not null check (hits between 1 and 120),
  primary key (bucket, window_at)
);
create index intake_limits_window_idx on business_suite.intake_limits(window_at);

alter table business_suite.leads enable row level security;
alter table business_suite.followups enable row level security;
alter table business_suite.templates enable row level security;
alter table business_suite.activity enable row level security;
alter table business_suite.intake_config enable row level security;
alter table business_suite.intake_limits enable row level security;
revoke all on all tables in schema business_suite from public, anon, authenticated, service_role;
grant select on business_suite.leads, business_suite.followups, business_suite.templates, business_suite.activity to authenticated;
grant insert (id, name, company, email, phone, website, sector, objective, message, source) on business_suite.leads to authenticated;
grant update (name, company, email, phone, website, sector, objective, message, stage, qualification, notes) on business_suite.leads to authenticated;
grant insert (id, lead_id, kind, title, due_on), update (completed_at) on business_suite.followups to authenticated;
grant insert (id,title,body), update (title,body) on business_suite.templates to authenticated;

create policy lead_read on business_suite.leads for select to authenticated using ((select business_suite.is_owner()));
create policy lead_create on business_suite.leads for insert to authenticated with check (source = 'manual' and (select business_suite.is_owner()));
create policy lead_update on business_suite.leads for update to authenticated using ((select business_suite.is_owner())) with check ((select business_suite.is_owner()));
create policy followup_read on business_suite.followups for select to authenticated using ((select business_suite.is_owner()));
create policy followup_create on business_suite.followups for insert to authenticated with check ((select business_suite.is_owner()));
create policy followup_update on business_suite.followups for update to authenticated using ((select business_suite.is_owner())) with check ((select business_suite.is_owner()));
create policy template_read on business_suite.templates for select to authenticated using ((select business_suite.is_owner()));
create policy template_create on business_suite.templates for insert to authenticated with check ((select business_suite.is_owner()));
create policy template_update on business_suite.templates for update to authenticated using ((select business_suite.is_owner())) with check ((select business_suite.is_owner()));
create policy activity_read on business_suite.activity for select to authenticated using ((select business_suite.is_owner()));

create function business_suite.touch_record() returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at := clock_timestamp();
  return new;
end $$;
create trigger lead_touch before update on business_suite.leads for each row execute function business_suite.touch_record();
create trigger template_touch before update on business_suite.templates for each row execute function business_suite.touch_record();

create function business_suite.record_activity() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if tg_table_name = 'leads' then
    if tg_op = 'INSERT' then
      insert into business_suite.activity(lead_id,kind,detail) values (new.id,'alta',new.source);
    else
      if old.stage <> new.stage then
        insert into business_suite.activity(lead_id,kind,detail) values (new.id,'etapa',new.stage);
      end if;
      if old.qualification <> new.qualification then
        insert into business_suite.activity(lead_id,kind,detail) values (new.id,'cualificacion',new.qualification);
      end if;
      if old.stage = new.stage and old.qualification = new.qualification
        and (to_jsonb(old) - 'updated_at') is distinct from (to_jsonb(new) - 'updated_at') then
        insert into business_suite.activity(lead_id,kind) values (new.id,'edicion');
      end if;
    end if;
  elsif tg_op = 'INSERT' then
    insert into business_suite.activity(lead_id,kind,detail) values (new.lead_id,'seguimiento',new.kind);
  elsif new.completed_at is not null and old.completed_at is null then
    insert into business_suite.activity(lead_id,kind,detail) values (new.lead_id,'completado',new.kind);
  end if;
  return new;
end $$;
revoke all on function business_suite.record_activity() from public, anon, authenticated, service_role;
create trigger lead_activity after insert or update on business_suite.leads for each row execute function business_suite.record_activity();
create trigger followup_activity after insert or update on business_suite.followups for each row execute function business_suite.record_activity();

-- Only the server knows the high-entropy secret, which is not the public Supabase key.
create function business_suite.accept_lead(secret text, client_bucket text, submission uuid, input jsonb)
returns text language plpgsql security definer set search_path = '' as $$
declare
  config business_suite.intake_config%rowtype;
  slot timestamptz := date_trunc('hour', statement_timestamp());
  total integer;
begin
  select * into config from business_suite.intake_config where singleton;
  if not found or length(secret) not between 32 and 128
     or sha256(convert_to(secret, 'UTF8')) is distinct from config.key_digest then
    return 'unavailable';
  end if;
  if submission is null or client_bucket is null or client_bucket !~ '^[0-9a-f]{64}$'
     or input->>'privacy_version' is distinct from config.privacy_version
     or input->'consent' is distinct from 'true'::jsonb then
    return 'invalid';
  end if;
  if exists (select 1 from business_suite.leads where id = submission and source = 'diagnostico'
      and email = input->>'email' and name = input->>'name' and message = input->>'message') then
    return 'accepted';
  end if;
  delete from business_suite.intake_limits where window_at < slot - interval '24 hours';
  insert into business_suite.intake_limits(bucket,window_at,hits) values ('all',slot,1)
  on conflict (bucket,window_at) do update set hits = business_suite.intake_limits.hits + 1
    where business_suite.intake_limits.hits < 120 returning hits into total;
  if total is null then return 'limited'; end if;
  insert into business_suite.intake_limits(bucket,window_at,hits) values (client_bucket,slot,1)
  on conflict (bucket,window_at) do update set hits = business_suite.intake_limits.hits + 1
    where business_suite.intake_limits.hits < 8 returning hits into total;
  if total is null then return 'limited'; end if;
  insert into business_suite.leads(id,name,company,email,phone,website,sector,objective,message,
    source,attribution,privacy_version)
  values(submission,input->>'name',input->>'company',input->>'email',input->>'phone',input->>'website',
    input->>'sector',input->>'objective',input->>'message','diagnostico',input->'attribution',config.privacy_version)
  on conflict (id) do nothing;
  if found then return 'accepted'; end if;
  if exists (select 1 from business_suite.leads where id = submission and source = 'diagnostico'
      and email = input->>'email' and name = input->>'name' and message = input->>'message') then
    return 'accepted';
  end if;
  return 'invalid';
end $$;
revoke all on function business_suite.accept_lead(text,text,uuid,jsonb) from public, anon, authenticated, service_role;
grant execute on function business_suite.accept_lead(text,text,uuid,jsonb) to anon;

create function business_suite.summary() returns jsonb language sql stable set search_path = '' as $$
  select jsonb_build_object(
    'stages', coalesce((select jsonb_object_agg(stage, total) from (
      select stage,count(*) total from business_suite.leads group by stage
    ) grouped), '{}'::jsonb),
    'open', (select count(*) from business_suite.followups where completed_at is null),
    'late', (select count(*) from business_suite.followups where completed_at is null and due_on < (now() at time zone 'Europe/Madrid')::date)
  )
$$;
revoke all on function business_suite.summary() from public, anon, authenticated, service_role;
grant execute on function business_suite.summary() to authenticated;
notify pgrst, 'reload schema';
commit;
