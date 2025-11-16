// As fases principais que vamos usar na v0.1.
// Mais tarde, se precisarmos, podemos adicionar MAIN2, CLEANUP, etc.
export type Phase = "UPKEEP" | "MAIN" | "COMBAT" | "END_STEP";

// Representa um "lembrete de trigger" configurado para um deck.
// Não é a carta em si, é só um apontamento para o jogador não se esquecer.
export interface TriggerReminder {
  id: string; // identificador único (usaremos uma função util mais tarde)
  name: string; // ex.: "Phyrexian Arena", "Landfall", "Upkeep do X"
  phase: Phase; // em que fase este trigger normalmente acontece
  note?: string; // nota opcional, ex.: "Perdes 1 de vida e fazes draw 1"
}

// Representa um deck configurado na app.
export interface Deck {
  id: string; // identificador único do deck
  name: string; // nome do deck, ex.: "Atraxa Counters"
  commander?: string; // opcional: nome do comandante
  triggers: TriggerReminder[]; // lista de triggers registados para este deck
}

// Jogador dentro de um jogo específico (não é o "utilizador" global).
export interface PlayerInGame {
  id: string; // id interno do jogador nesta partida
  name: string; // nome que aparece na mesa, ex.: "Zeca"
  deckId?: string; // id do deck escolhido (pode ser undefined se jogar sem deck registado)
  lifeTotal: number; // vida atual (40 no início de Commander por defeito)
}

// Estado completo de um jogo em andamento.
export interface GameState {
  id: string; // id do jogo (para guardar/carregar do localStorage)
  players: PlayerInGame[]; // jogadores desta partida
  activePlayerId: string; // id do jogador cujo turno está a decorrer
  turnNumber: number; // começa em 1, incrementa a cada novo turno
  phase: Phase; // fase atual do turno
}
