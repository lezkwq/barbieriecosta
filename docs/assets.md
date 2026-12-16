# Imagens e identidade visual

Na adaptação para a Barbieri e Costa Pinturas, todas as imagens do template foram preservadas sem alteração. `assets/brand/wordmark.svg` exibe o nome da empresa e `assets/brand/monogram.svg` exibe as iniciais BC nos mesmos espaços de marca. São SVGs de texto, não um logotipo oficial. As imagens antigas de marca permanecem como referência do template e não são usadas na página. A imagem de compartilhamento usa a casa ilustrativa existente.

Os arquivos ficam em `public/` e são servidos junto com o site. O rolo, o pincel, a textura, as pinceladas e a casa são imagens ilustrativas geradas com a ferramenta ImageGen do ChatGPT para esta prévia. A casa é a base visual do simulador.

| Arquivo em `public/` | Origem e tratamento |
| --- | --- |
| `assets/brand/logo-original.png` | Logotipo fornecido pela FA Pinturas, preservado como referência. |
| `assets/brand/logo-transparent.png`, `assets/brand/logo-header.png` | Mesmo logotipo, tratado localmente para remover o fundo branco, suavizar o contorno e ajustar a margem. As proporções e o desenho foram preservados. |
| `favicon.png`, `favicon-32x32.png`, `favicon-48x48.png`, `apple-touch-icon.png`, `og-image.png` | Exportações do logotipo original, centralizadas e preservando transparência. A imagem Open Graph mede 1200 × 630. |
| `assets/painting/hero-paint-roller.png`, `assets/painting/hero-paint-roller-mobile.png` | Rolo gerado com fundo transparente e exportado em 1320 × 937 e 700 × 497. |
| `assets/painting/large-paint-brush.png` | Pincel gerado com fundo transparente, recortado e exportado em 606 × 1080. |
| `assets/textures/navy-paint-texture.jpg` | Superfície de tinta gerada, reduzida e exportada como JPEG de 1280 × 720. |
| `assets/textures/brush-stroke-*.png`, `assets/textures/paint-mask.png`, `assets/textures/paint-edge-*.png` | Pincelada original gerada sobre transparência. A textura e as bordas serviram de base para as variações de cor, as máscaras e as transições. |
| `assets/house/house-exterior.png`, `assets/house/house-wall-mask.png` | Casa gerada. A máscara de 1100 × 563 segue o perímetro pintável e recorta telhado, vegetação, janelas, esquadrias e porta. |

Para trocar a casa, prepare a nova imagem e a máscara com as mesmas dimensões e o mesmo enquadramento. O canal alfa da máscara define as áreas que recebem cor. Para trocar o rolo, mantenha as versões desktop e mobile com a mesma proporção.

As fontes Manrope e Shadows Into Light são distribuídas em WOFF2 com suas respectivas licenças OFL em `public/assets/fonts/`. Os ícones Phosphor são distribuídos sob a [licença MIT](phosphor-MIT.txt).

O rolo, o pincel e a casa também têm versões WebP otimizadas com Sharp, nos mesmos diretórios e com os mesmos nomes-base dos PNG. As versões WebP preservam a transparência e medem cerca de 201 KB para o rolo desktop, 63 KB para o rolo mobile, 161 KB para o pincel e 129 KB para a casa.

## Instruções usadas na geração

- Rolo fotográfico de pintura em perspectiva, inclinado da esquerda para a direita, com fibras cobertas por tinta ciano, haste de aço curvada, cabo emborrachado azul-marinho e iluminação de estúdio. Objeto inteiro isolado sobre transparência em enquadramento horizontal, sem marcas ou texto.
- Pincel largo fotografado de frente, em posição vertical, com cabo de madeira clara e furo, virola de metal com rebites e cerdas claras mergulhadas em tinta azul profunda apenas nas pontas. Objeto inteiro isolado sobre transparência em enquadramento vertical, sem marcas ou texto.
- Casa familiar brasileira de porte médio, em vista frontal ligeiramente lateral, com paredes lisas em branco quente, telhado de telhas cinza, duas janelas escuras, porta de madeira e jardim baixo. Imagem horizontal isolada sobre transparência, com a faixa de jardim completa e luz natural suave.
- Fotografia macro horizontal de parede de reboco fino, recém-pintada em azul-marinho fosco, com relevo discreto, baixo contraste e iluminação frontal difusa uniforme.
- Pincelada única de tinta azul-marinho, longa e horizontal, em ascensão suave à direita. Matéria fosca realista com trilhas finas de cerdas, bordas irregulares e pequenas áreas transparentes.
