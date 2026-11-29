# Cabanas do Rio — entrega da galeria

**Pronto para revisão de João Pedro em ambiente local.** A página inicial apresenta uma seleção das duas acomodações e a rota `/galeria` reúne as 71 fotografias do cliente. A publicação permanece sob responsabilidade de João Pedro.

## O que revisar

| Antes | Depois | Motivo |
| --- | --- | --- |
| A página inicial apresentava as fotos nas seções de cada cabana e na galeria em perspectiva. | Um Halo Reel, após o comparador, permite percorrer seis fotos das duas cabanas e abrir a galeria completa. | Facilitar a descoberta do acervo a partir da página inicial. |
| “Ver todas as fotos” abria a seleção do cartão da cabana. | Cada link abre a galeria filtrada para a acomodação escolhida. O controle “Explorar” continua abrindo a foto no cartão. | Distinguir a ampliação de uma imagem da exploração de uma acomodação. |
| O site dependia da conexão com Google Fonts durante o build e dois logotipos apontavam para a pasta antiga. | Playfair Display e Montserrat são servidas localmente, com suas licenças. Os logotipos carregam de `public/Emblemas`. | Reproduzir a identidade aprovada e tornar o build independente do serviço de fontes. |

O Manual Oficial, o briefing mestre, o complemento de qualidade fotográfica e a prancha em `public/Identidade Visual` orientaram a revisão. A ficha individual do cliente não foi localizada. A documentação técnica do próprio projeto e os arquivos de referência das duas animações serviram de base para a implementação.

A paleta usa verde oliva `#2E3E2E`, verde natural `#6B7050`, verde floresta `#3B4B1F`, terracota `#B56541`, areia `#E8E3D6` e marrom `#3A2F24`. Os botões principais receberam formato de cápsula e seta em círculo. A página de galeria reutiliza o cabeçalho e o rodapé do site.

## Fotografias e interação

| Área | Seleção e comportamento |
| --- | --- |
| Halo Reel | Fachada, banheira e rio da Cabana do Rio. Varanda, jardim com fogueira e sala com lareira do Mirante. As fotos percorrem uma elipse cuja largura acompanha o espaço disponível. |
| Tumble Deck | Fachada, hidromassagem e exterior noturno do Mirante. Sala com rede, montanhas e varanda da Cabana do Rio. Cada avanço inclina a foto pela borda inferior e revela a seguinte. |
| Galeria completa | 41 imagens da Cabana do Rio e 30 do Mirante do Caeté. Os filtros têm URLs próprias e funcionam com o histórico do navegador. Um filtro inválido abre o conjunto completo. |
| Ampliação | O diálogo abre o JPEG original, preserva a proporção, informa a cabana e permite percorrer a seleção por botões, teclado ou gesto horizontal. Ao fechar, o foco volta à miniatura. |

Os dois componentes novos avançam por ação do visitante. A rolagem vertical continua disponível sobre os cartões. Com a preferência de movimento reduzido, as fotos mudam diretamente. As animações do Hero e da galeria em perspectiva continuam nos componentes existentes.

## Qualidade das imagens

| Acervo | Quantidade | Faixa de largura original | Tamanho total dos JPEGs |
| --- | ---: | ---: | ---: |
| Cabana do Rio | 41 | 900–1600 px | 13,55 MB |
| Mirante do Caeté | 30 | 898–1097 px | 10,97 MB |

O inventário em [inventario-fotografias.csv](inventario-fotografias.csv) registra o nome anterior, o caminho atual, o formato, as dimensões e o tamanho em bytes de cada arquivo. Das 71 imagens, 70 são verticais. A foto atual do Hero, `public/cabanadorio/cabana-do-rio-rio-01.jpeg`, mede **900 × 1600 px**. Uma foto horizontal do mesmo trecho do rio, fornecida em resolução maior, permitiria enquadramento mais amplo e melhor nitidez no desktop.

O Next.js gera as versões responsivas sob demanda. A grade usa carregamento adiado, a seleção de abertura recebe prioridade e a ampliação usa o original. Durante o teste, uma miniatura foi entregue em WebP com 86.664 bytes. Nos testes a 2× e 3×, o navegador solicitou cartões de 384 e 640 px no Halo Reel e de 640 e 750 px no Tumble Deck. Essas medidas descrevem as amostras locais. Os indicadores de desempenho de visitantes reais dependem da publicação.

## Validação executada

| Verificação | Resultado |
| --- | --- |
| Build de produção, TypeScript e ESLint | Aprovados. A página inicial, a galeria, a rota de disponibilidade e o sitemap foram gerados ou registrados pelo build. |
| Testes automatizados existentes | 28 de 28 aprovados, incluindo os casos de indisponibilidade de dados e intervalos de reserva. |
| Arquivos de imagem | As 73 referências locais distintas em código e estilos apontam para arquivos existentes. |
| Layout | Página inicial e galeria verificadas no Chrome em 320, 375, 390, 430, 768, 1024, 1440 e 1920 px. Nenhuma dessas larguras apresentou rolagem horizontal da página. |
| Navegação | Verificados os três filtros, URL inválida, retorno pelo histórico, acesso a partir da acomodação, menu mobile, canonical e inclusão no sitemap. |
| Interação | Verificados o avanço dos cartões, as setas do teclado, o gesto horizontal em tela emulada, o fechamento por Escape, o retorno do foco e a rolagem sobre o deck. |
| Movimento reduzido | O cartão ativo aparece sem inclinação ou movimento de queda. |
| Carregamento | As duas fontes locais carregaram. Nenhum erro de execução ou resposta HTTP local de erro foi observado no percurso testado. |

A validação de celular foi feita por emulação no Chrome, inclusive com densidades 2× e 3×. Safari em iPhone, aparelhos físicos, métricas de produção e reservas reais não fizeram parte do teste.

## Arquivos de implementação

- **Rotas e identidade** — `src/app/galeria/page.tsx`, `src/app/page.tsx`, `src/app/layout.tsx`, `src/app/globals.css`, `src/app/fonts/`, `src/app/sitemap.ts` e `next.config.ts`.
- **Acervo e apresentação** — `src/components/data/gallery-photos.ts`, `src/components/data/redesign-content.ts`, `src/components/gallery/photo-grid.tsx`, `src/components/gallery/photo-showcase.tsx`, `src/components/gallery/showcase.css` e `src/components/sections/halo-section.tsx`.
- **Integração com o site** — cabeçalho, rodapé, logotipo, Hero, links das galerias de cada cabana e lightbox compartilhado.

## Revisão local e publicação

Na pasta do cliente, execute `npm run dev` e abra o endereço exibido no terminal. Confira a página inicial e os três endereços da galeria.

- `/galeria`
- `/galeria?cabana=cabanas`
- `/galeria?cabana=mirante`

O repositório contém também a reorganização anterior das fotografias. Na revisão do Git, confira se as pastas de imagens e fontes acompanham o código. A aprovação visual, o push e a publicação são manuais.
