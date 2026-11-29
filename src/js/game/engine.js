
import {
    createDeck,
    shuffleDeck,
    drawCard
} from "./deck.js";

import {
    determineTrickWinner
} from "./rules.js";


/**
 * Crea un nuovo giocatore.
 */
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

    let deck = shuffleDeck(createDeck());

    const players = [
        createPlayer("player1", player1),
        createPlayer("player2", player2)
    ];

    // Distribuzione iniziale alternata.
    for (let i = 0; i < 3; i++) {

        players[0].hand.push(deck.shift());
        players[1].hand.push(deck.shift());

    }

    // Carta scoperta di briscola.
    // Verrà pescata per ultima.
    const trumpCard = deck.pop();

    return {

        players,

        // Carte ancora coperte.
        deck,

        // Carta scoperta sotto il mazzo.
        trumpCard,

        // Indica se la briscola è ancora da pescare.
        trumpAvailable: true,

        trumpSuit: trumpCard.suit,

        currentPlayer: startingPlayer,

        currentTrick: [],

        tricksPlayed: 0,

        status: "playing",

        winner: null

    };

}


/**
 * Gioca una carta.
 */
export function playCard(game, playerIndex, cardId) {

    if (game.status !== "playing") {
        throw new Error("La partita è terminata.");
    }

    if (playerIndex !== game.currentPlayer) {
        throw new Error("Non è il turno di questo giocatore.");
    }

    if (game.currentTrick.length >= 2) {
        throw new Error("La mano precedente non è stata completata.");
    }

    const player = game.players[playerIndex];

    const cardIndex = player.hand.findIndex(
        card => card.id === cardId
    );

    if (cardIndex === -1) {
        throw new Error("La carta selezionata non è nella mano.");
    }

    const [card] = player.hand.splice(cardIndex, 1);

    game.currentTrick.push({
        playerIndex,
        card
    });

    // Prima carta: passa il turno.
    if (game.currentTrick.length === 1) {

        game.currentPlayer = 1 - playerIndex;

        return {
            completed: false,
            card
        };

    }

    return resolveTrick(game);

}


/**
 * Risolve una mano.
 */
function resolveTrick(game) {

    const firstPlay = game.currentTrick[0];

    const secondPlay = game.currentTrick[1];

    const winnerIndex = determineTrickWinner(
        firstPlay.card,
        secondPlay.card,
        game.trumpSuit
    );

    const winner = game.players[winnerIndex];

    // Assegnazione delle carte.
    winner.capturedCards.push(
        firstPlay.card,
        secondPlay.card
    );

    winner.points +=
        firstPlay.card.points +
        secondPlay.card.points;

    game.tricksPlayed++;

    game.currentTrick = [];

    // Chi vince inizia la mano successiva.
    game.currentPlayer = winnerIndex;

    // Il vincitore pesca per primo.
    drawForPlayer(game, winnerIndex);

    // L'avversario pesca per secondo.
    drawForPlayer(game, 1 - winnerIndex);

    // Verifica della fine della partita.
    if (game.players.every(player => player.hand.length === 0)) {

        finishGame(game);

    }

    return {
        completed: true,
        winnerIndex,
        winnerName: winner.name
    };

}


/**
 * Pesca una carta per un giocatore.
 *
 * Ordine:
 * 1. Mazzo coperto.
 * 2. Carta scoperta di briscola.
 * 3. Nessuna carta disponibile.
 */
function drawForPlayer(game, playerIndex) {

    let card = null;

    // Prima si pesca dal mazzo coperto.
    if (game.deck.length > 0) {

        const result = drawCard(game.deck);

        card = result.card;

        game.deck = result.remainingDeck;

    }

    // Quando il mazzo coperto è finito,
    // si pesca la briscola scoperta.
    else if (game.trumpAvailable) {

        card = game.trumpCard;

        game.trumpAvailable = false;

    }

    // Nessuna carta disponibile.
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
