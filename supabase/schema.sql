-- =====================================================================
-- ANYAE — base de la gestion (Supabase / PostgreSQL)
-- À exécuter UNE fois dans Supabase : SQL Editor → New query → coller → Run.
-- Ne contient aucune clé ni aucun mot de passe.
-- =====================================================================

-- Comptes autorisés à utiliser la gestion (la créatrice, Melvyn…)
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'admin' check (role in ('admin','lecture')),
  created_at timestamptz not null default now()
);

-- Catalogue publié (prix, produits, textes) : lisible par tout le monde
create table if not exists public.catalogue (
  id int primary key default 1 check (id = 1),
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- Données privées de la gestion (commandes, clientes, stocks, argent…)
create table if not exists public.erp_records (
  id text primary key,
  coll text not null,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by uuid default auth.uid()
);
create index if not exists erp_records_coll on public.erp_records(coll);

-- Demandes déposées depuis le site (seulement si « demandes:true » dans anyae-config.js)
create table if not exists public.demandes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind text,
  data jsonb not null check (pg_column_size(data) < 8000),
  statut text not null default 'nouvelle' check (statut in ('nouvelle','traitee','archivee'))
);

-- Qui est administratrice ?
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists(select 1 from public.admins where user_id = auth.uid() and role = 'admin');
$$;
create or replace function public.is_member() returns boolean
language sql stable security definer set search_path = public as $$
  select exists(select 1 from public.admins where user_id = auth.uid());
$$;

-- horodatage automatique
create or replace function public.touch() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;
drop trigger if exists t_cat on public.catalogue;  create trigger t_cat before update on public.catalogue for each row execute function public.touch();
drop trigger if exists t_rec on public.erp_records; create trigger t_rec before update on public.erp_records for each row execute function public.touch();

-- Règles d'accès (RLS)
alter table public.admins enable row level security;
alter table public.catalogue enable row level security;
alter table public.erp_records enable row level security;
alter table public.demandes enable row level security;

drop policy if exists "admins : voir son rôle" on public.admins;
create policy "admins : voir son rôle" on public.admins for select to authenticated using (user_id = auth.uid());

drop policy if exists "catalogue : lecture publique" on public.catalogue;
create policy "catalogue : lecture publique" on public.catalogue for select to anon, authenticated using (true);
drop policy if exists "catalogue : écriture admin" on public.catalogue;
create policy "catalogue : écriture admin" on public.catalogue for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "gestion : lecture équipe" on public.erp_records;
create policy "gestion : lecture équipe" on public.erp_records for select to authenticated using (public.is_member());
drop policy if exists "gestion : écriture admin" on public.erp_records;
create policy "gestion : écriture admin" on public.erp_records for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "demandes : dépôt public" on public.demandes;
create policy "demandes : dépôt public" on public.demandes for insert to anon, authenticated with check (statut = 'nouvelle');
drop policy if exists "demandes : lecture équipe" on public.demandes;
create policy "demandes : lecture équipe" on public.demandes for select to authenticated using (public.is_member());
drop policy if exists "demandes : suivi admin" on public.demandes;
create policy "demandes : suivi admin" on public.demandes for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "demandes : suppression admin" on public.demandes;
create policy "demandes : suppression admin" on public.demandes for delete to authenticated using (public.is_admin());

-- Fichier publié pour le site (anyae-data.js) : lecture publique, écriture admin
insert into storage.buckets (id, name, public) values ('site', 'site', true) on conflict (id) do nothing;
drop policy if exists "site : lecture publique" on storage.objects;
create policy "site : lecture publique" on storage.objects for select using (bucket_id = 'site');
drop policy if exists "site : dépôt admin" on storage.objects;
create policy "site : dépôt admin" on storage.objects for insert to authenticated with check (bucket_id = 'site' and public.is_admin());
drop policy if exists "site : remplacement admin" on storage.objects;
create policy "site : remplacement admin" on storage.objects for update to authenticated using (bucket_id = 'site' and public.is_admin());

-- Après avoir créé le compte de la créatrice (Authentication → Users → Add user) :
-- insert into public.admins (user_id, role) select id, 'admin' from auth.users where email = 'ADRESSE-DE-LA-CREATRICE';
