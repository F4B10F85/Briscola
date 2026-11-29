
/**
 * Calcola i punti contenuti in un insieme di carte.
 *
 * @param {Array} cards
 * @returns {number}
 */
export function calculatePoints(cards) {

    if (!Array.isArray(cards)) {
        throw new Error("L'elenco delle carte non è valido.");
    }

    return cards.reduce((total, card) => {

        if (!card || !Number.isFinite(card.points)) {
            throw new Error("Una o più carte hanno un punteggio non valido.");
        }

        return total + card.points;

    }, 0);
}


/**
 * Determina il vincitore confrontando i punti
 * dei due giocatori.
 *
 * @param {Object} player1
 * @param {Object} player2
 * @returns {string}
 */
export function determineWinner(player1, player2) {

    if (
        !player1 ||
        !player2 ||
        !Number.isFinite(player1.points) ||
        !Number.isFinite(player2.points)
    ) {
        throw new Error("I punteggi dei giocatori non sono validi.");
    }

    if (player1.points > player2.points) {
        return player1.id;
    }

    if (player2.points > player1.points) {
        return player2.id;
    }

    return "draw";
}


/**
 * Crea il riepilogo finale della partita.
 *
 * @param {Object} game
 * @returns {Object}
 */
export function getGameResult(game) {

    if (
        !game ||
        !Array.isArray(game.players) ||
        game.players.length !== 2
    ) {
        throw new Error("La partita non contiene due giocatori validi.");
    }

    const [player1, player2] = game.players;

    const points1 = calculatePoints(player1.capturedCards);
    const points2 = calculatePoints(player2.capturedCards);

    const winner = determineWinner(
        {
            id: player1.id,
            points: points1
        },
        {
            id: player2.id,
            points: points2
        }
    );

    return {
        status: game.status,
        winner,

        players: [
            {
                id: player1.id,
                name: player1.name,
                points: points1,
                capturedCards: player1.capturedCards.length
            },
            {
                id: player2.id,
                name: player2.name,
                points: points2,
                capturedCards: player2.capturedCards.length
            }
        ],

        totalPoints: points1 + points2,
        totalCards:
            player1.capturedCards.length +
            player2.capturedCards.length
    };
}
