-- Aplicado ao projeto terra-media: imagens públicas com escrita exclusiva do dono.
alter table public.personagens_fanfic add column imagem_path text default null
  check (imagem_path is null or (length(imagem_path) <= 180 and split_part(imagem_path,'/',1) = owner_id::text));
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('personagens','personagens',true,3145728,array['image/jpeg','image/png','image/webp']);
create policy "personagens upload do dono" on storage.objects for insert to authenticated
  with check (bucket_id='personagens' and (storage.foldername(name))[1]=(select auth.uid())::text);
create policy "personagens listar do dono" on storage.objects for select to authenticated
  using (bucket_id='personagens' and owner_id=(select auth.uid())::text);
create policy "personagens excluir do dono" on storage.objects for delete to authenticated
  using (bucket_id='personagens' and owner_id=(select auth.uid())::text);
