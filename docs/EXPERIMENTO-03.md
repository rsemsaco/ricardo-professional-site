# Design 03 · Observatório

O experimento parte do commit `1dac0e5559154f155bca67e3b60ab48cc24eb90a` em `experiment/redesign-03`. A direção é a de um observatório editorial, com carvão e preto, texto gelo, cobalto nos destaques e laranja nas ações. A nuvem de pontos passa de uma órbita em Psicologia para uma onda em Dados.

## Fidelidade visual

| Referência | Aplicação no site |
| --- | --- |
| Abertura escura em tela cheia, título central e acento cobalto | Título de até 96 px em peso 400, palavras em máscaras independentes e seta de exploração. As fotografias profissionais aparecem na trajetória. |
| Navegação persistente, microtipografia monoespaçada e ação com acento quente | Cabeçalho com marca RM própria e seletor de área com linha laranja deslizante. Em telas menores, as duas áreas ficam expostas junto do menu de seções. |
| Título que se distribui na largura, parágrafo isolado e matriz de logos e imagens | Palavras vinculadas à rolagem em desktop, texto curto em uma coluna central e matriz de entrada para projetos ou áreas do HCor. Grafismos em linha reagem ao foco e ao cursor. |
| Retrato central, cartões laterais atenuados e pontos de registro cobalto | Carrossel com as fotos profissionais originais, diagramas e registros da trajetória. Controles explícitos e gesto horizontal no celular. |
| Profundidade por planos de carvão e contorno gelo | Fundo preto, superfícies de carvão e ardósia, linhas gelo e retículas cobalto. |

Na versão ao vivo em desktop, o texto de abertura mudou de frase com desfoque escalonado. No scroll, o título seguinte passou da composição compacta para a largura da página. O cursor sobre a matriz revelou uma imagem por trás das células. O clique em um cartão do carrossel abriu detalhes sobre um fundo difuso. Nos títulos, os estilos computados reportaram Monument a 96 e 64 px, peso 400 e tracking de −0,03 em. [Atlantic](https://atlantic.vc/) · [Antinomy Studio](https://www.antinomy.studio/project/atlantic)

O projeto usa **Inter Regular**, alternativa indicada no briefing a Monument, cujos arquivos licenciados para este uso não foram fornecidos, e **IBM Plex Mono Regular** para a função descrita como Mono. As fontes são servidas em WOFF2 local, com as licenças incluídas. As cores secundárias de leitura foram clareadas para contraste. [Inter](https://rsms.me/inter/) · [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono)

## Inventário de movimento

| Comportamento | Situação | Sequência no Design 03 |
| --- | --- | --- |
| Entrada e troca de frases com desfoque | Reproduzido na linguagem do movimento | Após 1.750 ms, o título da área ocupa o lugar do nome. Desfoque e recorte vertical de 660 ms, com atraso de 100 ms no segundo trecho. A troca de área reaplica a revelação. |
| Campo contínuo de partículas | Adaptado da especificação fornecida | 9.000 pontos no WebGL. Rotação e perspectiva respondem ao cursor e à rolagem. A geometria interpola entre as duas formas com amortecimento e o canvas permanece montado. A alternativa em Canvas 2D tem 3.800 pontos e cadência limitada a aproximadamente 30 quadros por segundo. |
| Mudança do campo ou do título durante a rolagem | Reproduzido na composição | O campo se desloca, amplia e perde intensidade conforme a página sai do hero. O título editorial abre espaço entre palavras num intervalo normalizado do scroll. No celular, o título quebra em linhas e o campo acompanha a rolagem. |
| Prévia ao passar pela matriz | Adaptado ao conteúdo | Traços ligados à célula aparecem por trás da matriz e se desenham em 840 ms. Foco oferece o mesmo destaque. Toque ou clique abre a janela descritiva. |
| Cartão abrindo detalhes sobre fundo difuso | Reproduzido na linguagem do movimento | O diálogo surge em 440 ms, com recorte, subida, escala e desfoque do fundo. Escape fecha e devolve o foco ao acionador. |
| Sequência de retratos enquadrados | Adaptado aos ativos de Ricardo | O trilho se desloca em 610 ms. A escala e a opacidade distinguem o quadro central. Há setas, seleção direta e gesto. Os quadros sem foto usam grafismos originais. |
| Alternância de experiência | Criado para o site | Indicador laranja desliza, título se recompõe e a mesma nuvem altera a geometria. A URL entra no histórico no momento da troca. |
| Ativos, vídeo e temporização exata de Atlantic | Limite da comparação | A sequência foi observada por estados no navegador. O campo da referência ficou sem desenho visível nessa sessão, então sua geometria, reação ao ponteiro e seus tempos exatos não puderam ser medidos. O efeito correspondente segue o briefing com um campo autoral. Vídeos, imagens, logotipos e código da referência não integram o build. |

O campo suspende o desenho contínuo quando fica fora da viewport ou quando a aba fica oculta. A preferência de movimento reduzido e o controle de pausa mostram a composição sem movimento contínuo. A seleção, o histórico e o acesso aos detalhes continuam disponíveis.

## Curadoria editorial

- **Psicologia.** A abertura apresenta a abordagem. As seis áreas do HCor passam a uma matriz consultável. O carrossel reúne clínica supervisionada, formação e prática hospitalar. Pesquisa, docência e princípios da FAP foram agrupados. O agendamento mantém as condições de habilitação e CRP.
- **Dados.** Os cinco projetos da versão-base aparecem na matriz. A trajetória destaca Thalora, a residência USP/Samsung Ocean e Escolarize. Os depoimentos mantêm as falas de origem. Serviços, competências, cursos e convites aparecem em linhas expansíveis com os CTAs e mensagens existentes.
- **Omissões na interface experimental.** Frases terapêuticas adicionais, textos isolados de Oncologia e Clínica da Pessoa Idosa, detalhes curriculares menores, descrições estendidas de cursos e a descrição do projeto de cada depoimento permanecem nos arquivos-fonte.

## Validação

- Build de produção Vite com JavaScript de 241,28 kB (77,39 kB gzip) e CSS de 20,20 kB (5,20 kB gzip), sem dependência adicional de animação.
- Chromium 158 nas duas rotas a 360, 390, 430, 768, 1024, 1440 e 1920 px, sem overflow horizontal. WOFF2 local confirmado por `document.fonts` e famílias efetivamente renderizadas confirmadas pelo protocolo de depuração.
- Sete verificações automatizadas de acessibilidade com axe-core WCAG A/AA, incluindo diálogo aberto e painel de consentimento. Teclado, toque emulado, histórico, acesso direto, fallback do GitHub Pages, contatos, destinos de CTAs, Consent Mode e parâmetros GA4 conferidos localmente.
- WebGL e fallback animado em Canvas 2D confirmados. Pausa de movimento, suspensão do loop de desenho fora da viewport e retomada verificadas. Captura de vídeo obtida da aplicação em execução.

## Prévia técnica

Com Node.js 22.12 ou superior, rode `npm install --ignore-scripts`, `npm run build` e `npm run preview -- --host 127.0.0.1`. As rotas locais são `http://127.0.0.1:4173/psicologia` e `http://127.0.0.1:4173/dados`. A prévia local bloqueia o carregamento externo do Analytics. O `dataLayer` permite conferir as chamadas sem tráfego para a propriedade de produção.
