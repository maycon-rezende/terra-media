-- Execute somente em um projeto Supabase dedicado à comunidade Terra Média.
create table public.personagens_fanfic (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  nome text not null check (char_length(trim(nome)) between 1 and 80),
  jogador text not null check (char_length(trim(jogador)) between 1 and 80),
  origem text not null check (char_length(trim(origem)) between 1 and 100),
  sistema text not null check (char_length(trim(sistema)) between 1 and 100),
  povo text not null default '' check (char_length(povo) <= 100),
  classe text not null default '' check (char_length(classe) <= 100),
  campanha text not null default '' check (char_length(campanha) <= 120),
  equipamentos text not null default '' check (char_length(equipamentos) <= 3000),
  habilidades text not null default '' check (char_length(habilidades) <= 3000),
  aparencia text not null default '' check (char_length(aparencia) <= 1500),
  historia text not null check (char_length(trim(historia)) between 1 and 3000),
  feitos text not null check (char_length(trim(feitos)) between 1 and 3000),
  criado_em timestamptz not null default now()
);

alter table public.personagens_fanfic enable row level security;
revoke all on public.personagens_fanfic from anon, authenticated;
grant select on public.personagens_fanfic to anon, authenticated;
grant insert, update, delete on public.personagens_fanfic to authenticated;
create policy "Leitura pública" on public.personagens_fanfic for select to anon, authenticated using (true);
create policy "Criar próprio personagem" on public.personagens_fanfic for insert to authenticated with check ((select auth.uid()) = owner_id);
create policy "Editar próprio personagem" on public.personagens_fanfic for update to authenticated using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
create policy "Excluir próprio personagem" on public.personagens_fanfic for delete to authenticated using ((select auth.uid()) = owner_id);
