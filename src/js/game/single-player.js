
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
 * Gestisce il turno umano e le eventuali giocate
 * consecutive del BOT.
 *
 * Restituisce tutti gli eventi nell'ordine in cui
 * devono essere mostrati dall'interfaccia.
 */
export function playHumanTurn(
    game,
    cardId,
    humanPlayerIndex = 0
) {

    if (![0, 1].includes(humanPlayerIndex)) {
        throw new Error("Indice del giocatore umano non valido.");
    }

    const botPlayerIndex = 1 - humanPlayerIndex;

    if (game.status !== "playing") {
        throw new Error("La partita è terminata.");
    }

    if (game.currentPlayer !== humanPlayerIndex) {
        throw new Error("Non è il turno del giocatore umano.");
    }

    const events = [];
    const botActions = [];

    // Giocata umana.
    const humanResult = playCard(
        game,
        humanPlayerIndex,
        cardId
    );

    events.push(...(humanResult.events ?? []));

    // Il BOT gioca finché il turno non torna umano
    // oppure la partita termina.
    while (
        game.status === "playing" &&
        game.currentPlayer === botPlayerIndex
    ) {

        const botAction = playBotTurn(
            game,
            botPlayerIndex
        );

        botActions.push(botAction);

        if (botAction.result?.events) {
            events.push(...botAction.result.events);
        }
    }

    return {
        humanResult,
        botActions,
        events,
        status: game.status,
        gameResult: game.status === "finished"
            ? getGameResult(game)
            : null
    };
}
