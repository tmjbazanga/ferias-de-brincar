# Férias de brincar

App de celular (funciona no navegador e pode ser instalado no Android) com brincadeiras diárias para uma criança de 2 anos, de 17/12/2026 a 21/02/2027.

- 4 sugestões por dia: tema da semana, movimento, linguagem e autonomia
- Modo "Começar": passo a passo em tela cheia com lista de materiais e cronômetro
- Marcar como feita, trocar sugestão, favoritas e "como ele reagiu"
- Músicas de canais oficiais tocando dentro do app
- 12 folhas A4 para baixar em PDF
- Progresso por área e diário do dia
- Funciona offline depois da primeira visita; o progresso fica salvo no aparelho (dá para salvar e abrir uma cópia)

## Como abrir no Android
Abra o endereço do GitHub Pages no Chrome, toque nos três pontinhos e escolha "Adicionar à tela inicial" (ou "Instalar app").

## Onde mexer
- `js/data.js`: atividades, temas das semanas, músicas e calendário
- `js/printables.js`: folhas para imprimir (SVG)
- `js/app.js`: telas e interações
- `css/app.css`: visual
Ao mudar arquivos, aumente a versão em `sw.js` (`fdb-v1` → `fdb-v2`) para o celular buscar a novidade.
