# Human to Data

A versão integra a Psicologia do experimento Em Contexto e a página Dados do Observatório, com os respectivos layouts e sistemas tipográficos. A nova paleta azul pertence a Psicologia. A passagem entre as áreas usa o campo procedural de Dados como continuidade visual.

| Origem | Commit aprovado | Uso |
| --- | --- | --- |
| Design 02 · Em Contexto | `500b8a2c0af037bb03f06f99dbb00f75aab263bb` | Psicologia, fotografia, tipografia, componentes e comportamento |
| Design 03 · Observatório | `983b7be3efd8428a4cc378ff94bd76d24485c560` | Base da branch, experiência Dados e renderizador procedural |

## A · Integração fiel

Stylesheets por experiência em `src/styles/data` e `src/styles/psychology`, limitadas pela marca `data-experience` no documento. Esse escopo também alcança os diálogos renderizados fora da seção que os dispara. Cada página mantém o tratamento visual próprio da navegação. O seletor, o estado de consentimento e o roteamento usam a mesma implementação. As quatro fontes são locais e as licenças acompanham os arquivos.

As medidas das caixas e famílias CSS dos cabeçalhos, títulos, seções, imagens e rodapés coincidiram com os builds aprovados nas comparações de 390 e 1440 px antes da recoloração. As diferenças de rasterização foram localizadas nos contornos e no carrossel.

## B · Psicologia em azul

| Função | Valor de referência na integração |
| --- | --- |
| Azul principal e tema do navegador | `#2855a6` |
| Azul luminoso | `#386ac2` |
| Azul profundo | `#173a70` |
| Superfície azul suave | `#dde9f7` |
| Papel | `#f3f6fa` |

O mapeamento inclui vinhos, tons blush, gradientes, bordas, sombras, ilustrações, estados interativos e consentimento. A fotografia mantém o arquivo original e a sobreposição quente do retrato aprovado. O enquadramento e a distribuição editorial seguem o Design 02.

## C · Transição entre áreas

De Psicologia para Dados, dez curvas Bézier cruzadas surgem sobre a página. A iluminação percorre os fios, que se dispersam e se tornam os pontos da onda procedural do hero. No outro sentido, a onda concentra-se em filamentos sobre um fundo que volta progressivamente ao azul. A primeira passagem de cada sessão tem 1,71 s na ida para Dados ou 1,55 s na ida para Psicologia. As seguintes têm 1,32 s.

A rota muda quando a camada cobre a troca de composição. O canvas muda de posição no DOM e mantém o contexto, a geometria e a fase. A camada usa o loop da transição enquanto está ativa. Fora dela, o renderizador do hero volta ao ciclo em que pausa fora da viewport ou com a página oculta. O contexto é liberado ao sair de Dados. Canvas 2D é a alternativa a WebGL, e SVG cobre a indisponibilidade das duas APIs. O estado aprovado de Dados volta a usar a geometria, a paleta e o ritmo do Observatório.

Acesso direto e recarga abrem a rota pedida. A opção de movimento reduzido e a pausa seguem pelo caminho imediato. Escape conclui a troca e a navegação pelo histórico interrompe a animação. A ação de teclado devolve o foco ao seletor da área de destino.

## Validação

- Build de produção concluído com Vite. O tamanho comprimido foi de aproximadamente 84 kB de JavaScript e 12 kB de CSS, excluindo fontes e imagens.
- Chromium com as duas transições em 360, 390, 430, 768, 1024, 1440 e 1920 px. Foram verificados os limites da viewport, os alvos do seletor, teclado, recarga, rotas diretas e histórico.
- Geist, Atkinson Hyperlegible Next, Inter e IBM Plex Mono confirmadas como fontes renderizadas pelo navegador via Chrome DevTools Protocol.
- A comparação de Dados utilizou movimento reduzido para fixar o campo. O hero correspondeu aos originais nas larguras capturadas. Em desktop os poucos pixels diferentes concentram-se no carrossel fora do hero.
- Painel FAP, bloqueio do agendamento, projetos, modais, carrosséis, WhatsApp, curso externo, redes sociais e consentimento verificados.
- O ensaio com cliques repetidos registrou um `mode_switch` por troca aceita, com os parâmetros originais, e uma chamada de configuração de GA4 no documento. Nenhum page view adicional foi disparado pelo código da transição. Os testes bloquearam a saída para o Google Analytics. A implementação de Analytics e os arquivos de SEO e GitHub Pages da base foram preservados.
- Verificações automatizadas axe nos estados de Psicologia e Dados em desktop e mobile, no consentimento inicial e em um modal de projeto, sem violações nas regras WCAG 2.x A/AA verificadas.
- WebGL, Canvas 2D e SVG testados no Chromium. O ensaio usou GPU emulada e não mede desempenho em hardware móvel real.

## Executar a branch

```sh
git clone --branch integration/human-to-data https://github.com/rsemsaco/ricardo-professional-site.git
cd ricardo-professional-site
npm ci
npm run build
npm run preview -- --host 127.0.0.1
```

Abra os endereços `/psicologia` e `/dados` a partir da URL local mostrada por Vite. O projeto requer Node.js 22.12 ou superior. Para avaliação sem instalar dependências, o ZIP de aprovação inclui o build, o servidor local com bloqueio de Analytics e um inicializador para Windows. O servidor foi conferido a partir do ZIP extraído em Linux. O clique no inicializador `.cmd` não foi executado em Windows.
