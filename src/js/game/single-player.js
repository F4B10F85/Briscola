
import { createGame, playCard } from "./engine.js";
import { playBotTurn } from "../bot/bot.js";
import { getGameResult } from "./scoring.js";


/**
 * Crea una nuova partita contro il BOT.
 */
export function createSinglePlayerGame({
    humanName = "Giocatore",
    botName = "Computer"
} = {}) {

    return createGame({
        player1: humanName,
        player2: botName,
        startingPlayer: 0
    });
}


/**
 * Gestisce la giocata del giocatore umano
 * e tutte le eventuali giocate consecutive del BOT.
 *
 * Restituisce il controllo quando:
 * - torna il turno umano;
 * - la partita termina.
 */
export function playHumanTurn(
    game,
    cardId,
    humanPlayerIndex = 0
) {

    const botPlayerIndex = 1 - humanPlayerIndex;

    if (![0, 1].includes(humanPlayerIndex)) {
        throw new Error("Indice del giocatore umano non valido.");
    }

    if (game.status !== "playing") {
        throw new Error("La partita è terminata.");
    }

    if (game.currentPlayer !== humanPlayerIndex) {
        throw new Error("Non è il turno del giocatore umano.");
    }

    const humanResult = playCard(
        game,
        humanPlayerIndex,
        cardId
    );

    const botActions = [];

    // Il BOT continua a giocare finché il turno non torna umano.
    while (
        game.status === "playing" &&
        game.currentPlayer === botPlayerIndex
    ) {

        const botAction = playBotTurn(
            game,
            botPlayerIndex
        );

        botActions.push(botAction);
    }

    return {
        humanResult,
        botActions,
        status: game.status,
        gameResult: game.status === "finished"
            ? getGameResult(game)
            : null
    };
}
