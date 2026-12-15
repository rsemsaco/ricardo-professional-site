# Design 02 · Em contexto

Base de comparação comum `1dac0e5559154f155bca67e3b60ab48cc24eb90a`. Branch `experiment/redesign-02`.

## Fidelidade visual

| Elemento da referência | Implementação |
| --- | --- |
| Campo vermelho de abertura, passagem para creme e retorno ao vermelho no rodapé | Gradiente dos tokens com textura fina em SVG, barra de navegação branca sobre o topo e creme após a rolagem. |
| Hierarquia de 68/56/36 px, peso 600 e tracking negativo | Escala fluida que preserva os máximos para desktop. Geist variável e Atkinson Hyperlegible Next variável em WOFF2 local, com os pesos de 400 a 700 e as licenças OFL no repositório. |
| Fotografia humana, recorte de 32 px e informação suspensa | Retrato profissional de Psicologia com moldura sobreposta e nota contextual. A fotografia em evento aparece na trajetória de Dados. Os JPGs de origem foram mantidos e a interface usa derivados WebP. |
| Etapas numeradas e painel em profundidade | Princípios de FAP e frentes de trabalho permitem selecionar textos e ilustrações em um painel vinho. |
| Superfícies creme, pausas em blush e respostas em linhas divisórias | Hospital, formação, pesquisa, competências e cursos usam divulgações progressivas. Vinhetas e bandejas de portfólio variam o ritmo entre seções. |
| Conversão direta e comportamento de interface | Botões de 12 px, navegação persistente, menu de seções no celular e troca de experiência com indicador deslizante, recorte animado e preferência por movimento reduzido. |

A página pública de Baba foi revisada no navegador em desktop. A abertura usa fotografia recortada, textura sobre o vermelho e informação suspensa. A navegação clara muda de superfície ao rolar, e a organização interna alterna cartões ilustrados, cenas com pessoas e depoimentos. A proposta adapta esse comportamento ao site pessoal com fotos do Ricardo, desenhos conceituais nos projetos e um diagrama de processo na abertura de Dados. [Baba](https://www.baba.com/)

A referência pede Söhne. A família é oferecida pela Klim Type Foundry e a licença de uso para este site não foi fornecida. Geist foi selecionada como substituição explícita de display pela construção grotesca e pelo peso intermediário. A tipografia de leitura utiliza Atkinson Hyperlegible Next, conforme a especificação. [Klim Type Foundry](https://klim.co.nz/fonts/soehne/) · [Geist](https://vercel.com/font) · [Braille Institute](https://www.brailleinstitute.org/freefont/)

## Curadoria

| Área | Apresentação experimental |
| --- | --- |
| Psicologia | Abertura mais curta, indicadores já publicados na faixa inicial e FAP em três etapas selecionáveis. Unidades do HCor, formação, pesquisa e docência passam a listas expansíveis. O aviso de pré-lançamento ganhou uma seção própria. |
| Dados | Abertura de posicionamento e ilustração conceitual de processo. Serviços selecionáveis. Projetos reagrupados em um portfólio com My Little CIF em destaque, seguido de Thalora, Escolarize, Mapeamento HCor e Sistema COPSOQ II. Cargos ficam ao lado do retrato profissional. |
| Depoimentos e cursos | Depoimentos originais em sequência manual. Cursos, convites e ferramentas aparecem em acordeões. Os links e mensagens de WhatsApp mantêm os destinos e textos preexistentes. |

Os arquivos `psychologyContent.js` e `dataContent.js` preservam as informações de origem. A interface experimental deixou de repetir frases terapêuticas complementares, textos independentes de Oncologia e Clínica da Pessoa Idosa, a contagem `10+` de educação, os textos adicionais dos projetos dos depoimentos, as etiquetas dos projetos, os slogans de cada serviço e as descrições longas dos cursos. A trajetória hospitalar, a formação, os títulos das iniciativas, os depoimentos e os CTAs correspondentes continuam acessíveis. A área de atendimento continua condicionada à configuração de habilitação e CRP.

## Movimento e testes

O movimento se concentra na composição inicial, no desenho das conexões, no seletor de experiência e na troca de painéis. A navegação usa View Transitions nos navegadores compatíveis e troca direta nos demais. Scroll-driven animations são usadas apenas na ilustração da faixa de Psicologia quando o navegador oferece suporte.

Para reproduzir o build a partir do código-fonte, use Node.js 22.12+ e execute:

```bash
npm install --ignore-scripts
npm run build
npm run preview -- --host 127.0.0.1
```

A prévia do Vite atende em `http://127.0.0.1:4173`. Os servidores locais bloqueiam a requisição à tag externa de Analytics. Os eventos permanecem disponíveis no `dataLayer` para inspeção local.

A revisão do build em Chromium 158 cobriu as duas rotas nas larguras de 360, 390, 430, 768, 1024, 1440 e 1920 px. Não houve overflow horizontal ou erro JavaScript nessa matriz. As fontes foram conferidas por `document.fonts` e pelo painel de fontes do protocolo de depuração nos glifos renderizados. Foram executadas seis verificações axe-core WCAG A/AA, incluindo o painel de consentimento, sem violações automatizadas. Teclado, histórico, recarga, fallback do GitHub Pages, destinos dos CTAs, persistência de consentimento, eventos GA4 e transição nativa foram conferidos. Os testes usaram rotas locais e interceptaram links externos acionados.
