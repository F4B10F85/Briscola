
    /**
     * BRISCOLA
     * Gestione del mazzo italiano da 40 carte.
     *
     * Questo modulo è indipendente dalla grafica
     * e può essere utilizzato sia offline che online.
     */

    // Semi del mazzo.
    export const SUITS = [
        "coppe",
        "denari",
        "spade",
        "bastoni"
    ];

    // Carte disponibili per ogni seme.
    export const CARD_VALUES = [
        { rank: "asso", label: "Asso", points: 11, strength: 10 },
        { rank: "tre", label: "3", points: 10, strength: 9 },
        { rank: "re", label: "Re", points: 4, strength: 8 },
        { rank: "cavallo", label: "Cavallo", points: 3, strength: 7 },
        { rank: "fante", label: "Fante", points: 2, strength: 6 },
        { rank: "sette", label: "7", points: 0, strength: 5 },
        { rank: "sei", label: "6", points: 0, strength: 4 },
        { rank: "cinque", label: "5", points: 0, strength: 3 },
        { rank: "quattro", label: "4", points: 0, strength: 2 },
        { rank: "due", label: "2", points: 0, strength: 1 }
    ];

    /**
     * Crea un mazzo completo da 40 carte.
     */
    export function createDeck() {

        const deck = [];

        for (const suit of SUITS) {

            for (const card of CARD_VALUES) {

                deck.push({
                    id: `${card.rank}_${suit}`,
                    suit: suit,
                    rank: card.rank,
                    label: card.label,
                    points: card.points,
                    strength: card.strength
                });

            }

        }

        return deck;
    }

    /**
     * Mescola il mazzo con algoritmo Fisher-Yates.
     * Non modifica il mazzo originale.
     */
    export function shuffleDeck(deck) {

        const shuffledDeck = [...deck];

        for (let i = shuffledDeck.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [shuffledDeck[i], shuffledDeck[j]] =
                [shuffledDeck[j], shuffledDeck[i]];

        }

        return shuffledDeck;
    }

    /**
     * Pesca una carta dalla cima del mazzo.
     *
     * Restituisce:
     * - card: carta pescata
     * - remainingDeck: mazzo rimanente
     */
    export function drawCard(deck) {

        if (deck.length === 0) {
            return {
                card: null,
                remainingDeck: []
            };
        }

        return {
            card: deck[0],
            remainingDeck: deck.slice(1)
        };
    }

    /**
     * Restituisce il totale dei punti del mazzo.
     */
    export function getDeckPoints(deck) {

        return deck.reduce(
            (total, card) => total + card.points,
            0
        );

    }

    /**
     * Verifica che il mazzo sia valido.
     */
    export function validateDeck(deck) {

        if (deck.length !== 40) {
            return false;
        }

        const uniqueIds = new Set(
            deck.map(card => card.id)
        );

        if (uniqueIds.size !== 40) {
            return false;
        }

        if (getDeckPoints(deck) !== 120) {
            return false;
        }

        return true;
    }
