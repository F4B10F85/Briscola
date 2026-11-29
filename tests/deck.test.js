
import test from "node:test";
import assert from "node:assert/strict";

import {
    createDeck,
    shuffleDeck,
    drawCard,
    getDeckPoints,
    validateDeck,
    SUITS
} from "../src/js/game/deck.js";


test("Il mazzo deve contenere 40 carte", () => {

    const deck = createDeck();

    assert.equal(deck.length, 40);

});


test("Il mazzo deve contenere 4 semi", () => {

    const deck = createDeck();

    const suits = new Set(
        deck.map(card => card.suit)
    );

    assert.equal(suits.size, 4);

    assert.deepEqual(
        [...suits].sort(),
        [...SUITS].sort()
    );

});


test("Il mazzo deve totalizzare 120 punti", () => {

    const deck = createDeck();

    assert.equal(getDeckPoints(deck), 120);

});


test("Non devono esserci carte duplicate", () => {

    const deck = createDeck();

    const ids = deck.map(card => card.id);

    assert.equal(
        new Set(ids).size,
        40
    );

});


test("Il mazzo deve superare la validazione", () => {

    const deck = createDeck();

    assert.equal(validateDeck(deck), true);

});


test("La mescolata deve mantenere tutte le carte", () => {

    const deck = createDeck();

    const shuffled = shuffleDeck(deck);

    assert.equal(shuffled.length, 40);

    assert.deepEqual(
        [...deck.map(card => card.id)].sort(),
        [...shuffled.map(card => card.id)].sort()
    );

    assert.notEqual(shuffled, deck);

});


test("La pesca deve rimuovere una carta", () => {

    const deck = createDeck();

    const result = drawCard(deck);

    assert.ok(result.card);

    assert.equal(result.remainingDeck.length, 39);

});


test("Non è possibile pescare da un mazzo vuoto", () => {

    const result = drawCard([]);

    assert.equal(result.card, null);

    assert.equal(result.remainingDeck.length, 0);

});
