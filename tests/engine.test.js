
import test from "node:test";
import assert from "node:assert/strict";

import {
    createGame,
    playCard,
    getGameState
} from "../src/js/game/engine.js";


test("La partita deve iniziare con tre carte per giocatore", () => {

    const game = createGame();

    assert.equal(game.players[0].hand.length, 3);

    assert.equal(game.players[1].hand.length, 3);

});


test("Il mazzo deve contenere 33 carte dopo la distribuzione", () => {

    const game = createGame();

    assert.equal(game.deck.length, 33);

});


test("La briscola deve essere determinata", () => {

    const game = createGame();

    assert.ok(game.trumpCard);

    assert.equal(
        game.trumpSuit,
        game.trumpCard.suit
    );

});


test("Un giocatore non può giocare fuori turno", () => {

    const game = createGame({
        startingPlayer: 0
    });

    assert.throws(() => {

        playCard(
            game,
            1,
            game.players[1].hand[0].id
        );

    });

});


test("Un giocatore non può giocare una carta non posseduta", () => {

    const game = createGame();

    assert.throws(() => {

        playCard(
            game,
            0,
            "carta_inesistente"
        );

    });

});


test("La prima carta passa il turno all'avversario", () => {

    const game = createGame({
        startingPlayer: 0
    });

    const card = game.players[0].hand[0];

    const result = playCard(
        game,
        0,
        card.id
    );

    assert.equal(result.completed, false);

    assert.equal(game.currentPlayer, 1);

    assert.equal(game.currentTrick.length, 1);

});


test("La seconda carta completa la mano", () => {

    const game = createGame({
        startingPlayer: 0
    });

    const card1 = game.players[0].hand[0];

    playCard(game, 0, card1.id);

    const card2 = game.players[1].hand[0];

    const result = playCard(
        game,
        1,
        card2.id
    );

    assert.equal(result.completed, true);

    assert.equal(game.currentTrick.length, 0);

    assert.equal(game.tricksPlayed, 1);

});


test("Le carte conquistate devono essere assegnate al vincitore", () => {

    const game = createGame({
        startingPlayer: 0
    });

    const card1 = game.players[0].hand[0];

    const card2 = game.players[1].hand[0];

    playCard(game, 0, card1.id);

    const result = playCard(game, 1, card2.id);

    const winner = game.players[result.winnerIndex];

    assert.equal(winner.capturedCards.length, 2);

});


test("Lo stato restituito deve essere una copia", () => {

    const game = createGame();

    const state = getGameState(game);

    assert.notEqual(state, game);

    assert.deepEqual(state, game);

});


test("La briscola scoperta deve essere pescata per ultima", () => {

    const game = createGame({
        startingPlayer: 0
    });

    // Prepariamo una situazione di prova:
    // il mazzo coperto è terminato.
    game.deck = [];

    game.trumpAvailable = true;

    game.players[0].hand = [
        {
            id: "asso_coppe",
            suit: "coppe",
            strength: 10,
            points: 11
        }
    ];

    game.players[1].hand = [
        {
            id: "due_spade",
            suit: "spade",
            strength: 1,
            points: 0
        }
    ];

    // La briscola è la carta ancora da pescare.
    game.trumpCard = {
        id: "tre_denari",
        suit: "denari",
        strength: 9,
        points: 10
    };

    game.trumpSuit = "denari";

    playCard(game, 0, "asso_coppe");

    const result = playCard(game, 1, "due_spade");

    const winner = game.players[result.winnerIndex];

    assert.ok(
        winner.hand.some(card => card.id === "tre_denari")
    );

    assert.equal(game.trumpAvailable, false);

});


test("La partita completa deve distribuire tutte le 40 carte", () => {

    const game = createGame();

    while (game.status === "playing") {

        const firstPlayer = game.currentPlayer;

        const firstCard = game.players[firstPlayer].hand[0];

        playCard(game, firstPlayer, firstCard.id);

        const secondPlayer = game.currentPlayer;

        const secondCard = game.players[secondPlayer].hand[0];

        playCard(game, secondPlayer, secondCard.id);

    }

    const capturedCards = game.players.flatMap(
        player => player.capturedCards
    );

    assert.equal(capturedCards.length, 40);

    assert.equal(
        new Set(capturedCards.map(card => card.id)).size,
        40
    );

    assert.equal(game.tricksPlayed, 20);

    assert.equal(game.status, "finished");

});


test("La partita completa deve assegnare 120 punti", () => {

    const game = createGame();

    while (game.status === "playing") {

        const firstPlayer = game.currentPlayer;

        playCard(
            game,
            firstPlayer,
            game.players[firstPlayer].hand[0].id
        );

        const secondPlayer = game.currentPlayer;

        playCard(
            game,
            secondPlayer,
            game.players[secondPlayer].hand[0].id
        );

    }

    const totalPoints = game.players.reduce(
        (total, player) => total + player.points,
        0
    );

    assert.equal(totalPoints, 120);

    assert.ok(
        ["player1", "player2", "draw"].includes(game.winner)
    );

});
