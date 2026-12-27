-- Correr uma vez no SQL Editor do Supabase
alter table medicamentos add column if not exists fonte text;
alter table medicamentos add column if not exists atualizado_em timestamptz;
