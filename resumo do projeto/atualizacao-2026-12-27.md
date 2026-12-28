# Atualização do portal em 27/12/2026

## Home

- Menu compacto com acesso a “Comece aqui” e adaptação para celular.
- Cursor luminoso e retirada do botão de música do menu, com ajuste do caminho do áudio.
- Painel do Condado e galeria dos personagens principais.
- Guia introdutório e três cards de curiosidades.
- Cenas ilustradas das charadas de Bilbo e Gollum, Valfenda e Mordor.
- Despedida com estrada ao anoitecer, a frase “Nem todos os que vagueiam estão perdidos” e acesso às Crônicas.

## Navegação

- Menu e rodapé compartilhados nas 62 páginas de conteúdo, em `site-chrome.js` e `site-chrome.css`.
- Atalhos para o portal, guia da home, Regiões, Personagens, Eras e Crônicas.
- Links de retorno corrigidos para a home e manutenção dos links relacionados de cada página.
- Ajustes de estrutura HTML e viewport para acomodar a navegação.

## Aragorn e Númenor

- Imagens e legendas da jornada de Aragorn reorganizadas.
- Leitura e imagens dos capítulos ajustadas para celular.
- Conteúdo visível quando as animações de entrada não carregam.
- História de Númenor entre a linhagem do rei e a galeria, com acesso à Segunda Era.
- Ilha antes da queda e durante a inundação apresentadas em comparação.
- Panorama dos navios de Elendil, Isildur e Anárion encerrando a seção.

## Imagens novas

Ilustrações criadas com o gerador integrado e incorporadas ao repositório.

- `imagens/cena-charadas-bilbo-gollum.png`
- `imagens/estrada-ao-anoitecer.png`
- `imagens/numenor-antes-da-queda.png`
- `imagens/numenor-a-queda.png`
- `imagens/numenor-fuga-para-terra-media.png`

A cena da travessia é uma representação artística da fuga e da esperança de alcançar a Terra Média.

## Verificações e pendências

Foram conferidos os arquivos referenciados nas novas seções, os destinos da
navegação compartilhada, a sintaxe dos scripts alterados e os diffs do Git.
A conferência visual completa em navegador continua pendente porque as
tentativas de prévia neste ambiente não abriram.

As próximas etapas do escopo são consolidar estilos repetidos, ampliar busca
e filtros nos hubs e desenvolver novas histórias para as Crônicas.

<details>
<summary>Prompt da ilustração da travessia</summary>

Use case: illustration-story. Create the concluding image in a cinematic trilogy about Númenor. The two input images are visual references ONLY for the island, the ship designs, realistic painterly texture and color grading. Create a new wide 2:1 ocean composition, an evocative artistic representation of the escape of Elendil, Isildur and Anárion with their people, heading toward Middle-earth. Show a fleet of weathered wooden sailing ships with ivory sails, three prominent vessels at different distances moving in the same direction, with several smaller ships partly veiled by rain and ocean mist behind them. Elevated three-quarter rear viewpoint, clear wakes and a strong left-to-right sense of travel. Distant western storm clouds and a faint collapsing island silhouette at far left evoke Númenor behind them; a dim, remote mountainous shore and a break of soft gold light toward the right suggest the destination of Middle-earth as a narrative panorama rather than a literal geographical map. Wind-tossed dark teal seas, silver spray, slate-blue sky, ivory sails catching the first light beyond the storm. Fine ropes, carved hulls and convincing scale. Focus on survival and a new beginning, no foreground portraits. Keep the lead ships within central two-thirds of frame. No weapons, battle, gore, text, logos or watermarks. Match the painterly cinematic realism of the reference images. Do not recreate a film or television frame.

</details>
