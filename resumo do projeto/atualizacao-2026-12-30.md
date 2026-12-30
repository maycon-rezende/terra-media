# Atualização do portal em 30/12/2026

## Entrada, música e menu

- A trilha começa no gesto de entrada com a senha correta. A transição para a home mantém o mesmo elemento de áudio conectado e em reprodução.
- O HTML e os estilos da home são preparados durante a entrada. Se essa preparação falhar, a navegação convencional continua disponível.
- `audio/prologo-home.mp3` é uma versão otimizada da faixa já existente no projeto: 6.937.748 bytes, aproximadamente 60% menor que os 17.457.109 bytes originais. O arquivo original foi preservado.
- Foram reduzidos 2,8 segundos do início quase silencioso, com ajuste gradual de ganho na introdução, limitação de picos e uma entrada suave de 120 ms. A faixa não foi substituída por outra música.
- O menu aparece após a animação do título “Terra Média”, por volta de 5,5 segundos. Quem prefere movimento reduzido recebe o conteúdo e o menu imediatamente.
- Foram corrigidos o estado final das animações do subtítulo e do botão da home e o formato do anel no celular.

O início com som depende da política do navegador. A entrada pela senha aproveita uma interação válida; em uma abertura direta da home, quando o navegador bloqueia autoplay, o primeiro clique ou tecla tenta iniciar a trilha. Referência: [guia de reprodução automática da MDN](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay).

## Estilos organizados

Não restam blocos `<style>` nos arquivos HTML. A entrada e a home usam `entry.css` e `home.css`, mantendo `home-discovery.css` para as seções da home.

Os estilos de 57 páginas foram extraídos para oito folhas por tema:

- `theme-catalogs.css`: catálogos e seus visuais existentes;
- `theme-companions.css`: perfis da companhia;
- `theme-regions.css`: regiões;
- `theme-history.css`: páginas históricas e eras;
- `theme-legends.css` e `theme-legends-extra-1.css`: demais perfis e histórias canônicas;
- `theme-chronicles.css` e `theme-chronicles-extra-1.css`: histórias autorais.

As regras compartilhadas usam os atributos `data-theme` e `data-page` no HTML. O escopo com `:where()` preserva a especificidade, e a ordem original da cascata foi mantida. Os estilos suplementares continuam na posição original de carregamento. As animações próprias de cada página receberam nomes exclusivos para evitar conflitos entre os temas.

A consolidação reduziu 904 blocos de regras para 668. Estilos pontuais em atributos, como a imagem de cada card, continuam junto dos respectivos elementos.

## Busca e filtros

Os sete catálogos usam `hub-search.js` e `hub-search.css`: Personagens, Regiões, Eras, Crônicas, Magos, Dragões e Vilões.

- Busca por texto sem distinguir maiúsculas ou acentos, combinada com a categoria selecionada.
- Contagem dos resultados, mensagem para busca vazia e botão “Limpar filtros”.
- Categorias com estado acessível, operação por teclado e limpeza pela tecla Escape.
- Conteúdo disponível mesmo sem JavaScript; os controles aparecem quando o comportamento está pronto.
- Personagens agora reúne 29 perfis existentes. As Crônicas incluem os quatro viajantes e os dois encontros já presentes no projeto.

Para adicionar um item, mantenha `data-hub-item` e os grupos em `data-groups`. Uma categoria deve ter um botão `data-hub-filter` correspondente. Não é necessário alterar o script para novos itens.

## Validação

- Fluxo real no Chrome com a política padrão de reprodução: senha incorreta silenciosa, senha correta, continuidade do mesmo áudio, menu antes/depois do título, voltar, recarregar e movimento reduzido.
- Home e sete catálogos conferidos em desktop e em 390 px, sem transbordamento horizontal. Foi corrigida a largura dos cards nas telas pequenas.
- Todas as categorias, busca combinada, nomes sem acentos, resultado vazio, limpeza por teclado e conteúdo sem JavaScript passaram.
- Comparação de estilos computados em 51 páginas de conteúdo antes/depois da extração: nenhuma diferença nas propriedades verificadas. Os catálogos foram validados separadamente, pois receberam interface nova.
- Sintaxe dos scripts e `git diff --check` aprovados.
- A análise da trilha otimizada confirmou início audível nos primeiros instantes, sem a longa introdução quase silenciosa.

## Pendências anteriores identificadas

A verificação geral encontrou referências antigas a fundos não fornecidos, como `balin-moria.jpg`, `gondor-banner.jpg` e `imagens/pergaminho-textura.png`, além de links legados para `style.css`. Elas já existiam e não foram substituídas por imagens arbitrárias nesta organização. O rascunho `ver-depois.html` também depende de `style.css` e `script.js` ausentes. A próxima revisão de assets deve tratar esses casos.

Os efeitos de partículas de algumas páginas antigas dependem de biblioteca externa; a comparação visual de estilos foi executada com recursos externos bloqueados. A entrada, a home e os novos filtros não dependem dessa biblioteca.

## Próximas etapas

1. Revisar os fundos e as dependências antigas apontados acima.
2. Desenvolver novas histórias para as Crônicas da Terra Média.
3. Ampliar os perfis curtos com relações, aparições e curiosidades.
