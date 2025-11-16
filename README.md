📘 GameTrackApp – README

GameTrackApp é uma aplicação web para mesas de Magic: the Gathering (especialmente Commander) que ajuda a evitar triggers esquecidos e a gerir o fluxo de jogo e vida de forma simples, colaborativa e rápida.

📌 🔹 Proposta de Valor

One-liner:

“GameTrackApp é uma app de mesa para Magic: the Gathering que lembra triggers, organiza fases e gere a vida dos jogadores num único dispositivo.”

Descrição expandida:
A GameTrackApp permite criar decks com triggers manuais, configurar mesas de Commander e acompanhar turnos, fases e vida dos jogadores. O foco principal é reduzir erros, evitar discussões e tornar o jogo mais fluído, especialmente em grupos onde triggers são frequentemente esquecidos.

👤 🔹 Público-Alvo

Jogadores de Commander casual e semicompetitivo que jogam em papel.

Grupos que utilizam já o telemóvel para contagem de vida.

Mesas que têm dificuldades com:

triggers esquecidos,

regras específicas por fase,

leitura de turnos e ordem de fases.

Não é para (v0.1):

Jogadores de competitivo (Standard, Modern, Pioneer, etc.)

Jogadores de Arena ou MTGO

Sincronização entre múltiplos telemóveis

Lojas com 20 mesas ao mesmo tempo

❗ 🔹 Problemas que a GameTrackApp Resolve

Triggers esquecidos (upkeep, landfall, end step, etc.)

Discussões por triggers ou regras específicas de fase

Gestão de vida dispersa (dado físico, apps diferentes, notas em papel)

Falta de estrutura no fluxo do turno e fases

🚫 🔹 Fora do Scope da v0.1 (Anti-Scope)

A primeira versão não incluirá:

Threat Radar

Trigger Vision (aprendizagem inteligente)

Integrações com Scryfall, Moxfield, Archidekt

AI ou OCR para leitura automática de cartas

Multiplayer online / sincronização via internet

Estatísticas avançadas por deck ou jogador

UI animada avançada ou efeitos gráficos complexos

Tudo isto será considerado após o MVP estar sólido e funcional.

🧩 🔹 Funcionalidades do MVP (v0.1)
✔ Gestão de Decks

Criar / editar / apagar decks

Adicionar triggers manuais:

Nome do trigger

Fase onde ocorre (Upkeep, Main, Combat, End Step)

Nota opcional

✔ Setup de Jogo

Selecionar nº de jogadores (2–4)

Nome de cada jogador

Escolher deck associado (opcional)

✔ Ecrã de Jogo

Contador de vida por jogador

Turno atual

Fase atual

Lista de triggers relevantes para a fase atual

Botões:

“Próxima fase”

“Passar turno”

✔ Persistência

Estado guardado em localStorage

Decks e triggers não desaparecem após refresh

Jogo pode ser retomado após recarregar página

👉 🔹 Critérios para “MVP Pronto para Beta”

A v0.1 é considerada pronta quando:

É possível criar pelo menos um deck com triggers.

É possível iniciar um jogo com 3–4 jogadores.

O fluxo de fases funciona sem erros.

Os triggers são apresentados corretamente nas fases adequadas.

A contagem de vida funciona sempre.

A app é totalmente utilizável num telemóvel em modo vertical.

A app não crasha ao recarregar a página.

Foi feito pelo menos um jogo real completo com o grupo.

🌍 🔹 Visão a Longo Prazo (v1.x)

No futuro, a GameTrackApp pretende tornar-se a app de referência para mesas de Commander, oferecendo:

⭐ Trigger Vision

Sistema inteligente que aprende automaticamente os triggers relevantes de cada deck através de jogos reais e adapta prioridades, ordem e chamadas de atenção.

⭐ Threat Radar

Módulo de avaliação de ameaça por jogador, criando uma visualização da “política da mesa”.

⭐ Estatísticas por Deck & Playgroup

Frequência de triggers

Tempo médio de jogo

Winrates

Turnos críticos

Análises de comportamento

⭐ Integração com Bases de Dados

Importação automática de listas de decks (Moxfield, Scryfall, Archidekt)

Reconhecimento de triggers por carta

⭐ UI Avançada e Animações

Feedback visual para dano/vida estilo Playground

Animações contextuais por fase

Destaque automático para triggers críticos

⚔️ 🔹 Diferenciação vs Outras Apps

Existem dezenas de apps para Magic (Lotus, Manabox, LifeElk…), mas:

GameTrackApp NÃO é apenas um contador de vida.

É o primeiro assistente de mesa focado em:

Triggers

Fluxo de fases

Turnos

Qualidade da jogabilidade

Consistência da mesa, e não do jogador individual

No futuro, o diferencial é ainda maior com:

Trigger Vision

Threat Radar

Perfis dinâmicos dos decks com base em jogos reais

Nenhuma app atualmente aborda isto.
