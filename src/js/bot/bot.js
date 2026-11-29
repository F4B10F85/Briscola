
import { chooseEasyCard } from "./easy.js";
import { playCard } from "../game/engine.js";


/**
 * Esegue il turno del BOT.
 *
 * Il BOT può giocare soltanto quando è il suo turno.
 *
 * @param {Object} game
 * @param {number} botPlayerIndex
 * @returns {Object}
 */
export function playBotTurn(game, botPlayerIndex = 1) {

    if (![0, 1].includes(botPlayerIndex)) {
        throw new Error("Indice del BOT non valido.");
    }

    if (game.status !== "playing") {
        throw new Error("La partita è terminata.");
    }

    if (game.currentPlayer !== botPlayerIndex) {
        throw new Error("Non è il turno del BOT.");
    }

    const botPlayer = game.players[botPlayerIndex];

    const selectedCard = chooseEasyCard(
        botPlayer.hand,
        game.currentTrick,
        game.trumpSuit
    );

    const result = playCard(
        game,
        botPlayerIndex,
        selectedCard.id
    );

    return {
        playerIndex: botPlayerIndex,
        card: selectedCard,
        result
    };
}
