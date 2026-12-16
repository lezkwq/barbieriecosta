# Barbieri e Costa Pinturas

Site institucional de página única para a Barbieri e Costa Pinturas, no Santinho, em Florianópolis. Atendimento 24 horas, todos os dias, pelo WhatsApp (48) 98876-1798. Inclui orçamento por WhatsApp, etapas do atendimento, serviços, diferenciais, avaliações do Google e simulador de cores com máscara da fachada.

Adaptado do repositório `lezkwq/fapinturaresidencial`, preservando estrutura, estilos, fotos, ilustrações, animações e interações. A adaptação substitui a copy, os contatos, os depoimentos e o nome nos espaços de marca. O nome tipográfico e as iniciais BC são SVGs de texto; não representam um logotipo oficial fornecido pela empresa.

## Executar

Requer Node.js 22 ou superior e pnpm 11, conforme a versão indicada em `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Para verificar o TypeScript, gerar a distribuição e executar a prévia de produção:

```sh
pnpm check
pnpm build
pnpm preview
```

O Vite grava a distribuição estática em `dist/`. O projeto usa React, TypeScript, CSS e os ícones Phosphor. As fontes Manrope e Shadows Into Light são locais. O arquivo de lock é o `pnpm-lock.yaml`.

## Editar dados, textos e imagens

- `src/business.ts` concentra nome, contatos, endereço, horário, área de atendimento, apresentação e mensagens de orçamento. Ao trocar o número, atualize `phone` em formato internacional com apenas dígitos e `phoneDisplay` no formato visível.
- `src/App.tsx` contém as opções de pintura, o processo e os serviços. `src/LowerSections.tsx` contém o card de diferenciais, os depoimentos e a paleta de fachada.
- Para usar uma foto autorizada do avaliador, salve-a em `public/assets/testimonials/` e preencha `photo` no depoimento correspondente com o caminho a partir de `public/`. Sem foto, o site usa as iniciais.
- Para substituir os elementos visuais, consulte [os arquivos de imagem e suas origens](docs/assets.md). Na troca da casa, atualize a máscara e a foto em conjunto, com as mesmas dimensões.

## Publicação definitiva

As fontes e os dados pesquisados estão em [revisão de conteúdo](docs/content-review.md). Para hospedar, configure o domínio definitivo no provedor e sirva a pasta `dist/`. O template mantém `noindex, nofollow`; na publicação definitiva, configure a URL canônica, `og:url` e o campo `url` dos dados estruturados, além da política de indexação. O site não define imagem de compartilhamento nem favicon, conforme solicitado. O envio deste projeto ao GitHub não configura hospedagem nem domínio.
