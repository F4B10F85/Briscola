
import {
    createDeck,
    shuffleDeck,
    drawCard
} from "./deck.js";

import {
    determineTrickWinner
} from "./rules.js";


function createPlayer(id, name) {
    return {
        id,
        name,
        hand: [],
        capturedCards: [],
        points: 0
    };
}


/**
 * Crea una nuova partita.
 */
export function createGame({
    player1 = "Giocatore 1",
    player2 = "Giocatore 2",
    startingPlayer = 0
} = {}) {

    if (![0, 1].includes(startingPlayer)) {
        throw new Error("Giocatore iniziale non valido.");
    }

    const deck = shuffleDeck(createDeck());

    const players = [
        createPlayer("player1", player1),
        createPlayer("player2", player2)
    ];

    // Distribuzione alternata.
    for (let i = 0; i < 3; i++) {
        players[0].hand.push(deck.shift());
        players[1].hand.push(deck.shift());
    }

    // Briscola scoperta, da pescare per ultima.
    const trumpCard = deck.pop();

    return {
        players,
        deck,
        trumpCard,
        trumpAvailable: true,
        trumpSuit: trumpCard.suit,
        currentPlayer: startingPlayer,
        currentTrick: [],
        tricksPlayed: 0,
        status: "playing",
        winner: null,
        history: []
    };
}


/**
 * Gioca una carta.
 */
export function playCard(game, playerIndex, cardId) {

    if (game.status !== "playing") {
        throw new Error("La partita è terminata.");
    }

    if (![0, 1].includes(playerIndex)) {
        throw new Error("Indice giocatore non valido.");
    }

    if (playerIndex !== game.currentPlayer) {
        throw new Error("Non è il turno di questo giocatore.");
    }

    if (game.currentTrick.length >= 2) {
        throw new Error("La presa precedente non è stata completata.");
    }

    const player = game.players[playerIndex];

    const cardIndex = player.hand.findIndex(
        card => card.id === cardId
    );

    if (cardIndex === -1) {
        throw new Error("La carta selezionata non è nella mano.");
    }

    const [card] = player.hand.splice(cardIndex, 1);

    const play = {
        playerIndex,
        playerName: player.name,
        card
    };

    game.currentTrick.push(play);

    const playedEvent = {
        type: "card-played",
        playerIndex,
        playerName: player.name,
        card
    };

    // Prima carta della presa.
    if (game.currentTrick.length === 1) {

        game.currentPlayer = 1 - playerIndex;

        game.history.push(playedEvent);

        return {
            completed: false,
            card,
            events: [playedEvent]
        };
    }

    return resolveTrick(game, playedEvent);
}


/**
 * Risolve una presa completa.
 */
function resolveTrick(game, secondPlayedEvent) {

    const firstPlay = game.currentTrick[0];
    const secondPlay = game.currentTrick[1];

    // determineTrickWinner restituisce la posizione
    // della carta vincente nella presa, NON il giocatore.
    const winningCardPosition = determineTrickWinner(
        firstPlay.card,
        secondPlay.card,
        game.trumpSuit
    );

    const winnerIndex = winningCardPosition === 0
        ? firstPlay.playerIndex
        : secondPlay.playerIndex;

    const winner = game.players[winnerIndex];

    const trickCards = [
        firstPlay.card,
        secondPlay.card
    ];

    const trickPoints = trickCards.reduce(
        (total, card) => total + card.points,
        0
    );

    winner.capturedCards.push(...trickCards);
    winner.points += trickPoints;

    game.tricksPlayed++;

    const completedTrick = {
        type: "trick-completed",
        trickNumber: game.tricksPlayed,
        plays: structuredClone(game.currentTrick),
        cards: structuredClone(trickCards),
        winnerIndex,
        winnerName: winner.name,
        points: trickPoints
    };

    game.currentTrick = [];
    game.currentPlayer = winnerIndex;

    const events = [
        secondPlayedEvent,
        completedTrick
    ];

    // Pesca prima il vincitore.
    const winnerDraw = drawForPlayer(game, winnerIndex);

    if (winnerDraw) {
        events.push({
            type: "card-drawn",
            playerIndex: winnerIndex,
            playerName: winner.name,
            card: winnerDraw,
            isTrump: winnerDraw.id === game.trumpCard.id
        });
    }

    // Poi pesca l'altro giocatore.
    const loserIndex = 1 - winnerIndex;
    const loser = game.players[loserIndex];

    const loserDraw = drawForPlayer(game, loserIndex);

    if (loserDraw) {
        events.push({
            type: "card-drawn",
            playerIndex: loserIndex,
            playerName: loser.name,
            card: loserDraw,
            isTrump: loserDraw.id === game.trumpCard.id
        });
    }

    if (game.players.every(player => player.hand.length === 0)) {
        finishGame(game);
    }

    game.history.push(...events);

    return {
        completed: true,
        winnerIndex,
        winnerName: winner.name,
        cards: trickCards,
        points: trickPoints,
        events
    };
}


/**
 * Pesca una carta per il giocatore.
 */
function drawForPlayer(game, playerIndex) {

    let card = null;

    if (game.deck.length > 0) {

        const result = drawCard(game.deck);

        card = result.card;
        game.deck = result.remainingDeck;

    } else if (game.trumpAvailable) {

        card = game.trumpCard;
        game.trumpAvailable = false;
    }

    if (!card) {
        return null;
    }

    game.players[playerIndex].hand.push(card);

    return card;
}


/**
 * Conclude la partita.
 */
function finishGame(game) {

    const [player1, player2] = game.players;

    game.status = "finished";

    if (player1.points > player2.points) {
        game.winner = player1.id;
    } else if (player2.points > player1.points) {
        game.winner = player2.id;
    } else {
        game.winner = "draw";
    }
}


/**
 * Restituisce una copia dello stato della partita.
 */
export function getGameState(game) {
    return structuredClone(game);
}
