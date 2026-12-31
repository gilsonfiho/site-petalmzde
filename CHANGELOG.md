# Changelog

Todas as mudanças relevantes do projeto **petalmzde**.
Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/);
versionamento inspirado em [SemVer](https://semver.org/lang/pt-BR/).

## [0.11.1] - 2026-12-31
### Corrigido
- Painel admin: novo botão para escolher fotos, no lugar do campo do navegador que não abria no iPhone.
- Painel admin no celular: os botões não cobrem mais o nome e o preço, e a tela não passa da borda.

## [0.11.0] - 2026-12-31
### Adicionado
- Página própria para cada buquê, com fotos, descrição, personalização e botão de compartilhar (#21).
- Tela **Editar página** no painel admin: título, descrição, fotos e opções de personalização de cada buquê.
- Prévia do link no WhatsApp e nas redes sociais com o nome e a foto do buquê.
### Alterado
- Os cards do catálogo abrem a página do buquê; o pedido pelo WhatsApp é feito nela, com as escolhas e o total.
### Banco de dados
- Colunas `description`, `images` e `options` em `products` (`supabase/pagina-do-buque.sql`).

## [0.10.0] - 2026-12-31
### Adicionado
- Animação 3D do buquê Lírios Azuis na página inicial, depois do Monte seu Buquê.
- Monte seu Buquê: a mesma flor pode ter várias cores, com a quantidade de cada uma no resumo e no pedido.
- Checagem automática de lint e build nos PRs para `develop` e `main`.
### Alterado
- O pedido só é liberado com todas as flores do tamanho e com as cores escolhidas; a tela mostra o que falta.
- Site mais leve: painel admin em arquivo separado, fotos comprimidas e carregadas sob demanda.
- Fotos enviadas pelo admin são reduzidas antes do upload.
- Dependências atualizadas.
### Corrigido
- O preço não muda mais ao salvar um buquê sem alterar o preço ou a promoção.
- Falhas ao carregar o catálogo mostram um aviso com "Tentar de novo".
- O painel admin mostra os erros de carregamento, edição e exclusão.
- O cabeçalho e o resumo do pedido acompanham a rolagem.

## [0.9.0] - 2026-11-24
### Adicionado
- **Tamanhos** no Monte seu Buquê, com preço, quantidade de flores e limite de ornamentações por tamanho.
- Preço nos adicionais e total do pedido no resumo e na mensagem do WhatsApp.
- Aba **Valores / Tamanhos** no painel admin.
### Alterado
- Ornamentações separadas das flores, em uma seção própria.

## [0.8.0] - 2026-10-20
### Adicionado
- **Backend com Supabase**: catálogo de buquês e itens do "Monte seu Buquê" agora vêm do banco de dados.
- **Painel administrativo** em `/admin` (rota não linkada no site) com login por e-mail/senha.
- Gestão pela tela, sem commits: criar, editar, excluir e ativar/desativar buquês e itens.
- **Upload de imagens** direto pela tela (Supabase Storage).
- Campo de **promoção em %** com cálculo do preço final em tempo real.
- Storage e tabelas migrados com os dados existentes.
### Segurança
- RLS (Row Level Security): leitura pública, escrita restrita a administradores.
- Lista de administradores (`public.admins`) — criar conta não concede acesso de escrita.

## [0.7.0] - 2026-10-19
### Adicionado
- Novos buquês: Lírios Azuis, Homem Aranha Pelúcia, Snoopy, Rosas Vermelhas.
- Novos itens do Monte seu Buquê: Girassol (Tamanho G), Snoopy 10cm, Chaveiro com Foto.
### Alterado
- Atualização de preços do catálogo.
- Padronização da altura dos cards de produto (proporção uniforme).

## [0.6.0] - 2026-08-03
### Adicionado
- **Preços e promoções** nos cards, com valor riscado e selo de desconto.
- **Seleção de cor das flores** no Monte seu Buquê (paleta por item), incluída no pedido.
- Buquê Zoro One Piece ao catálogo.
### Alterado
- Cards sem moldura, com mais destaque para a imagem.
- Aba de catálogo renomeada para "Buquês".
- Botões de redes sociais ocultados do topo (hero) e altura ajustada.

## [0.5.0] - 2026-06-20
### Adicionado
- Preview de compartilhamento (Open Graph) com a logo e dimensões definidas.
- Favicon da logo.

## [0.4.0] - 2026-06-20
### Adicionado
- **Monte seu Buquê**: montagem personalizada com flores e adicionais, contadores
  e resumo do pedido enviado via WhatsApp.

## [0.3.0] - 2026-06-07
### Adicionado
- Botão do TikTok nas redes sociais.
### Corrigido
- Ajustes no rodapé: remoção de duplicidade da Shopee e organização dos links/contatos.
- Pontuação do copyright.

## [0.2.0] - 2026-06-06
### Alterado
- Identidade visual: cabeçalho branco, título em minúsculas, slogan único,
  logo sem texto, rodapé com melhor contraste.
- Título, meta tags e textos das páginas.

## [0.1.0] - 2026-06-06
### Adicionado
- Página inicial (hero, produtos em destaque, redes sociais).
- Página de produtos com grid completo e orçamento via WhatsApp.
- Roteamento (home e produtos) e deploy na Vercel (SPA via `vercel.json`).

## [0.0.1] - 2026-06-06
### Adicionado
- Estrutura inicial do projeto: React + Vite, ESLint, estilos base.
- Paleta de cores roxa/lavanda baseada na logo.
- Logo, imagens dos produtos e catálogo inicial.
