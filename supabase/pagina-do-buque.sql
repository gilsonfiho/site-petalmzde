-- Página de cada buquê (#21): descrição, fotos extras e personalização.
-- Só acrescenta colunas; nada do que já existe é alterado.
-- As regras de acesso da tabela products já valem para as colunas novas.
alter table public.products
  add column if not exists description text not null default '',
  add column if not exists images jsonb not null default '[]'::jsonb,
  add column if not exists options jsonb not null default '[]'::jsonb;
