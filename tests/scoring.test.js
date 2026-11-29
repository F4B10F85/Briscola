
import test from "node:test";
import assert from "node:assert/strict";

import {
    calculatePoints,
    determineWinner,
    getGameResult
} from "../src/js/game/scoring.js";


const cards = [
    { id: "1", points: 11 },
    { id: "2", points: 10 },
    { id: "3", points: 4 },
    { id: "4", points: 3 },
    { id: "5", points: 2 },
    { id: "6", points: 0 }
];


test("Il calcolo deve sommare correttamente i punti", () => {

    assert.equal(calculatePoints(cards), 30);

});


test("Un elenco vuoto deve restituire zero punti", () => {

    assert.equal(calculatePoints([]), 0);

});


test("Il calcolo deve rifiutare un elenco non valido", () => {

    assert.throws(() => {
        calculatePoints(null);
    });

});


test("Il calcolo deve rifiutare carte con punti non validi", () => {

    assert.throws(() => {
        calculatePoints([
            { id: "1", points: 11 },
            { id: "2", points: "10" }
        ]);
    });

});


test("Deve vincere il giocatore con più punti", () => {

    const player1 = {
        id: "player1",
        points: 65
    };

    const player2 = {
        id: "player2",
        points: 55
    };

    assert.equal(
        determineWinner(player1, player2),
        "player1"
    );

});


test("La partita deve terminare in pareggio con punti uguali", () => {

    const player1 = {
        id: "player1",
        points: 60
    };

    const player2 = {
        id: "player2",
        points: 60
    };

    assert.equal(
        determineWinner(player1, player2),
        "draw"
    );

});


test("Deve rifiutare punteggi non validi", () => {

    assert.throws(() => {
        determineWinner(
            { id: "player1", points: 60 },
            { id: "player2", points: "60" }
        );
    });

});


test("Il riepilogo deve contenere i risultati corretti", () => {

    const game = {
        status: "finished",

        players: [
            {
                id: "player1",
                name: "Giocatore 1",
                capturedCards: [
                    { id: "1", points: 11 },
                    { id: "2", points: 10 },
                    { id: "3", points: 4 }
                ]
            },
            {
                id: "player2",
                name: "Giocatore 2",
                capturedCards: [
                    { id: "4", points: 3 },
                    { id: "5", points: 2 },
                    { id: "6", points: 0 }
                ]
            }
        ]
    };

    const result = getGameResult(game);

    assert.equal(result.status, "finished");
    assert.equal(result.winner, "player1");
    assert.equal(result.players[0].points, 25);
    assert.equal(result.players[1].points, 5);
    assert.equal(result.totalPoints, 30);
    assert.equal(result.totalCards, 6);

});


test("Il riepilogo deve riconoscere un pareggio", () => {

    const game = {
        status: "finished",

        players: [
            {
                id: "player1",
                name: "Giocatore 1",
                capturedCards: [
                    { id: "1", points: 11 }
                ]
            },
            {
                id: "player2",
                name: "Giocatore 2",
                capturedCards: [
                    { id: "2", points: 11 }
                ]
            }
        ]
    };

    const result = getGameResult(game);

    assert.equal(result.winner, "draw");

});


test("Il riepilogo deve rifiutare una partita non valida", () => {

    assert.throws(() => {
        getGameResult(null);
    });

});
