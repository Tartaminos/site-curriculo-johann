# Auditoria de acessibilidade e responsividade

## Baseline automatizada

O Playwright verifica Chromium desktop e mobile contra a pasta `out`:

- landmarks, headings e navegação localizada;
- menu móvel, estado anunciado, fechamento e retorno de foco;
- header sticky e destinos de âncora em viewports curtas;
- overflow horizontal em 320 CSS px e fonte raiz a 200%;
- canonical, JSON-LD `Person`, assets e ausência de erros de runtime;
- axe completo, sem regras desabilitadas, bloqueando violações sérias e críticas.

## Matriz manual obrigatória

- larguras de 320, 375, 576, 768, 832, 1024 e 1440 CSS px;
- retrato e paisagem;
- zoom de 200% e fonte ampliada;
- teclado do início ao fim e indicador de foco;
- leitor de tela nos landmarks, headings, navegação e foto;
- contraste de texto, bordas essenciais, ação, hover e foco;
- `prefers-reduced-motion`;
- links com nomes compreensíveis fora do contexto.

## Limites

Automação não certifica conformidade WCAG. Leitor de tela, zoom visual,
contraste medido e dispositivos físicos devem ser repetidos antes da publicação.
