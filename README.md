# Ricardo Professional Site

Site profissional de Ricardo Maggessi com duas experiências integradas:

- `/psicologia`
- `/dados`

A arquitetura segue a **Referência do Site**: uma mesma marca pessoal que transita entre uma linguagem humana, clínica e orgânica e outra estruturada, tecnológica e orientada a dados.

## Etapa atual

**Etapa 2 — Experiências completas de Psicologia e Dados.**

A página de Psicologia contém a arquitetura completa de abordagem FAP, demandas clínicas, modalidades, experiência, HCor, formação, pesquisa, educação e CTA final. O agendamento fica tecnicamente bloqueado enquanto o CRP não estiver configurado em `siteConfig.js`.

A página de Dados contém posicionamento, serviços, saúde + dados, cargos, projetos, cases, hard skills, formação complementar, cursos, palestras e CTAs de WhatsApp centralizados.

## Stack

- React 19
- Vite 8
- CSS nativo
- IntersectionObserver para animações de entrada
- History API para rotas
- Sem backend
- Sem analytics/tracking
- Sem armazenamento de dados pessoais
- Sem bibliotecas extras de animação ou roteamento

## Organização principal

```text
src/
├── animations/
├── app/
├── components/
│   ├── content/
│   ├── layout/
│   ├── media/
│   └── navigation/
├── data/
│   ├── dataContent.js
│   ├── navigation.js
│   ├── psychologyContent.js
│   └── siteConfig.js
├── pages/
├── sections/
└── styles/
```

## Dados configuráveis

`src/data/siteConfig.js` centraliza:

- CRP e ativação do agendamento de Psicologia;
- número do WhatsApp;
- mensagens pré-preenchidas por serviço;
- links sociais;
- caminhos das fotografias;
- configuração-base de deploy.

## Fotografias futuras

Os placeholders estão preparados para:

- `public/images/psychology/ricardo-psychology.webp`
- `public/images/data/ricardo-data.webp`

## Desenvolvimento

Node.js 22.12+.

```bash
npm install
npm run dev
```

## Validação

```bash
npm run build
```

O GitHub Actions executa o build em branches de trabalho, PRs e `main`.

## Publicação

O site ainda **não está publicado**. Configuração final de GitHub Pages, domínio, SEO de lançamento, fotografias e auditoria visual final ficam para a Etapa 3.

## Experimento 01 — Studio Editorial

Commit-base comum para comparação com os Designs 02 e 03: `1dac0e5559154f155bca67e3b60ab48cc24eb90a`.

Para avaliar o build localmente, use Node.js 22.12+:

```bash
git clone --branch experiment/redesign-01-studio https://github.com/rsemsaco/ricardo-professional-site.git
cd ricardo-professional-site
npm install --ignore-scripts
npm run build
npm run preview -- --host 127.0.0.1
```

Abra `http://127.0.0.1:4173/psicologia` e `http://127.0.0.1:4173/dados`. Os servidores locais do Vite bloqueiam o carregamento do script externo do Google Analytics. A tag e o Consent Mode do HTML compilado são os mesmos da versão-base.

A tipografia segue a escala 80/64/48, com dimensões fluidas, entrelinha de 1,6 no corpo e de 1,08 nos títulos de 64 px. Inter e Inter Tight são servidas localmente. O preto é sólido nas seções de contraste. Os retratos usam versões WebP derivadas dos JPGs já existentes. Sem imagens de produto no repositório, o portfólio usa composições tipográficas com os títulos, textos e links de origem.
