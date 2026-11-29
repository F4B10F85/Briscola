
import { determineTrickWinner } from "../game/rules.js";


/**
 * Calcola il costo strategico di una carta.
 *
 * Il BOT cerca di conservare:
 * - carte che valgono molti punti;
 * - briscole;
 * - carte con molta forza.
 */
function getCardCost(card, trumpSuit) {

    const points = card.points;
    const strength = card.strength;

    const trumpPenalty = card.suit === trumpSuit
        ? 1000
        : 0;

    return (
        points * 100 +
        trumpPenalty +
        strength
    );
}


/**
 * Sceglie una carta dalla mano del BOT.
 *
 * Se il BOT è il primo a giocare:
 * preferisce una carta debole e non di briscola.
 *
 * Se il BOT è il secondo:
 * prova a vincere la presa spendendo
 * la carta meno costosa possibile.
 *
 * @param {Array} hand
 * @param {Array} currentTrick
 * @param {string} trumpSuit
 * @returns {Object} Carta scelta
 */
export function chooseEasyCard(
    hand,
    currentTrick = [],
    trumpSuit
) {

    if (!Array.isArray(hand) || hand.length === 0) {
        throw new Error("La mano del BOT è vuota o non valida.");
    }

    if (!Array.isArray(currentTrick) || currentTrick.length > 1) {
        throw new Error("La presa corrente non è valida.");
    }

    if (!trumpSuit) {
        throw new Error("Il seme di briscola non è valido.");
    }

    for (const card of hand) {

        if (
            !card ||
            !card.id ||
            !card.suit ||
            !Number.isFinite(card.points) ||
            !Number.isFinite(card.strength)
        ) {
            throw new Error("La mano contiene una carta non valida.");
        }
    }

    // Il BOT gioca per primo.
    if (currentTrick.length === 0) {

        const sortedHand = [...hand].sort((a, b) => {

            const costA = getCardCost(a, trumpSuit);
            const costB = getCardCost(b, trumpSuit);

            return costA - costB;

        });

        return sortedHand[0];
    }

    // Il BOT gioca per secondo.
    const opponentCard = currentTrick[0].card;

    if (!opponentCard) {
        throw new Error("La carta dell'avversario non è valida.");
    }

    const winningCards = hand.filter(card => {

        return determineTrickWinner(
            opponentCard,
            card,
            trumpSuit
        ) === 1;

    });

    // Se può vincere, cerca di spendere il meno possibile.
    const availableCards = winningCards.length > 0
        ? winningCards
        : hand;

    const sortedCards = [...availableCards].sort((a, b) => {

        return (
            getCardCost(a, trumpSuit) -
            getCardCost(b, trumpSuit)
        );

    });

    return sortedCards[0];
}
