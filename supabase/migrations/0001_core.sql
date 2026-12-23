-- Explore Sri Lanka 3D: core schema. Run with `supabase db push`.
create extension if not exists postgis;

create type city_status as enum ('playable', 'aerial', 'disabled');
create type accuracy as enum ('unverified', 'coordinate-verified', 'boundary-verified', 'footprint-verified', 'surveyed');

create table cities (
  id text primary key, name text not null, description text not null default '',
  latitude double precision not null check (latitude between 5.8 and 10.0), longitude double precision not null check (longitude between 79.4 and 82.0),
  thumbnail text, available_status city_status not null default 'aerial',
  location geography(point, 4326) generated always as (st_setsrid(st_makepoint(longitude, latitude), 4326)::geography) stored
);
create table landmarks (
  id text primary key, name text not null, city_id text not null references cities on delete restrict, category text not null,
  latitude double precision not null check (latitude between 5.8 and 10.0), longitude double precision not null check (longitude between 79.4 and 82.0),
  description text not null default '', history text not null default '', model_url text, image_url text, image_credit text,
  source text not null check (length(source) > 0), accuracy_status accuracy not null default 'unverified', updated_at timestamptz not null default now(),
  location geography(point, 4326) generated always as (st_setsrid(st_makepoint(longitude, latitude), 4326)::geography) stored,
  check (image_url is null or image_credit is not null)
);
create index landmarks_location_idx on landmarks using gist (location);
create index landmarks_city_idx on landmarks (city_id);
create table assets_3d (
  id uuid primary key default gen_random_uuid(), asset_name text not null, asset_category text not null, model_url text not null, licence text not null check (length(licence) > 0),
  geographical_coordinates geography(point, 4326)
);
create table user_progress (
  id uuid primary key default gen_random_uuid(), user_id uuid not null unique references auth.users on delete cascade,
  last_city text references cities, last_location jsonb, saved_locations jsonb not null default '[]', updated_at timestamptz not null default now()
);
create table admins (user_id uuid primary key references auth.users on delete cascade);

create function is_admin() returns boolean language sql stable security definer set search_path = '' as $$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;
create function landmarks_near(lat double precision, lon double precision, metres double precision) returns setof landmarks language sql stable
  as $$ select * from landmarks where st_dwithin(location, st_setsrid(st_makepoint(lon, lat), 4326)::geography, metres) order by location <-> st_setsrid(st_makepoint(lon, lat), 4326)::geography $$;

alter table cities enable row level security; alter table landmarks enable row level security; alter table assets_3d enable row level security; alter table user_progress enable row level security; alter table admins enable row level security;
create policy "anyone reads cities" on cities for select using (true);
create policy "anyone reads landmarks" on landmarks for select using (true);
create policy "anyone reads assets" on assets_3d for select using (true);
create policy "admins write cities" on cities for all using (is_admin()) with check (is_admin());
create policy "admins write landmarks" on landmarks for all using (is_admin()) with check (is_admin());
create policy "admins write assets" on assets_3d for all using (is_admin()) with check (is_admin());
create policy "own progress" on user_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
