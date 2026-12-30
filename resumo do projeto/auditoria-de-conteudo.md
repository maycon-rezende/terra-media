# Auditoria do portal — outubro de 2026

## Atualização em 30/12/2026

Estilos organizados em folhas temáticas e busca/filtros disponíveis nos sete
catálogos. A entrada mantém a trilha tocando na chegada à home, e o menu surge
após o título. Os testes de navegador e as referências antigas a arquivos ainda
ausentes estão registrados em [Atualização de 30/12/2026](atualizacao-2026-12-30.md).

## Atualização em 27/12/2026

O repositório atual tem 63 páginas HTML, incluindo a entrada de Moria.
As 62 páginas de conteúdo receberam menu e rodapé compartilhados.
A home ganhou guia introdutório, curiosidades, cenas ilustradas e despedida.
A página de Aragorn foi revisada e recebeu a história ilustrada de Númenor.
As páginas da Primeira e Segunda Era já existem e estão ligadas ao hub de Eras.

O inventário abaixo registra a situação original. O detalhamento da retomada
está em [Atualização de 27/12/2026](atualizacao-2026-12-27.md).

## Inventário

O portal possui 60 páginas HTML, com quatro grupos principais:

- hubs: Home, Regiões, Personagens, Eras, Magos, Dragões, Vilões e Crônicas;
- páginas de regiões;
- perfis de personagens;
- histórias autorais e casais.

## Problemas encontrados

### Prioridade alta

1. **Cronologia incompleta e inconsistente.** O hub de Eras apresentava apenas O Hobbit, Sociedade e Quarta Era. A Primeira e a Segunda Era, fundamentais para entender Morgoth, os Silmarils, Númenor e a forja dos Anéis, não possuíam páginas.
2. **Páginas com estilos visuais diferentes.** A Home tem visual noturno/cinematográfico, enquanto Eras, História e diversos hubs ainda usam fundos claros e cartões simples.
3. **Links internos quebrados (etapa concluída em 27/12/2026).** A revisão do clone encontrou dois destinos ativos no perfil de Gollum: `sam.html` não existe, e `sociedade.html` foi substituído por `era-sociedade.html`. Sam agora aparece como texto até que haja um perfil próprio. Bardo, Batalha, Bombur e Thranduil, citados nesta auditoria, não aparecem mais como destinos de links no código atual.
4. **Navegação geral padronizada.** As páginas de conteúdo têm o mesmo menu e rodapé da home, com retorno ao portal, atalho para “Comece aqui” e acesso às Eras e às Crônicas. Links específicos de cada página continuam junto do conteúdo.

### Prioridade média

- A página História mistura cronologia, livros, filmes e biografia; deve ser dividida em uma experiência de “Comece aqui”.
- Perfis curtos de anões, magos, dragões e vilões precisam de uma estrutura comum: resumo, papel na história, relações, aparições e curiosidades.
- Alguns hubs apresentam somente listas de links, sem contexto para iniciantes.

## Ordem de melhoria

1. Reconstruir Eras como cronologia canônica: Primeira, Segunda, Terceira e Quarta Era.
2. Criar página “Comece aqui” para leitores novos.
3. Padronizar hubs de Personagens, Regiões, Magos, Dragões e Vilões.
4. Criar páginas ausentes ou substituir links por referências válidas.
5. Padronizar páginas de perfil.
6. Somente após conteúdo e navegação maduros: criar “Biblioteca de Tolkien”, com artes, sinopses, avisos de afiliação e links Hotmart.

## Diretriz editorial

Cada página deve funcionar em dois níveis:

- **Descubra:** explicação curta, clara e sem pressupor conhecimento prévio.
- **Aprofunde-se:** cronologia, relações, curiosidades e links para conteúdos relacionados.

O conteúdo autoral permanece identificado em “Crônicas da Terra Média”, separado do material canônico.
