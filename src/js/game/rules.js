
/**
 * BRISCOLA
 * Regole per determinare il vincitore di una mano.
 */

 /**
  * Determina il vincitore tra due carte.
  *
  * @param {Object} firstCard - Carta giocata per prima.
  * @param {Object} secondCard - Carta giocata per seconda.
  * @param {string} trumpSuit - Seme di briscola.
  *
  * @returns {number}
  * 0 = Vince il primo giocatore.
  * 1 = Vince il secondo giocatore.
  */
export function determineTrickWinner(
    firstCard,
    secondCard,
    trumpSuit
) {

    // Caso 1: entrambe le carte sono dello stesso seme.
    if (firstCard.suit === secondCard.suit) {

        return secondCard.strength > firstCard.strength
            ? 1
            : 0;

    }

    // Caso 2: la seconda carta è briscola.
    if (secondCard.suit === trumpSuit) {
        return 1;
    }

    // Caso 3: la prima carta è briscola.
    if (firstCard.suit === trumpSuit) {
        return 0;
    }

    // Caso 4: semi differenti, nessuna briscola.
    // Vince sempre chi ha giocato per primo.
    return 0;

}


/**
 * Restituisce true se una carta è briscola.
 */
export function isTrump(card, trumpSuit) {

    return card.suit === trumpSuit;

}


/**
 * Restituisce la forza di una carta.
 */
export function getCardStrength(card) {

    return card.strength;

}
