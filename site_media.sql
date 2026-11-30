-- Tabla para guardar logo, slots, biblioteca, extras y pop-ups
create table if not exists site_media (
  id text primary key,
  data jsonb,
  updated_at timestamptz default now()
);

-- Habilitar RLS
alter table site_media enable row level security;

-- Lectura pública (cualquier visitante puede ver el contenido publicado)
create policy "Public read" on site_media
  for select using (true);

-- Escritura solo para usuarios autenticados (tú desde el panel admin)
create policy "Auth write" on site_media
  for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');