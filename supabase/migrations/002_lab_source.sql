-- Lab page leads ("propose a process"). The process description is stored in `message`,
-- so only the accepted sources change. Apply before deploying the lab form.
alter table public.leads drop constraint if exists leads_source_check;
alter table public.leads add constraint leads_source_check check (source in ('calculator','partner','lab'));
