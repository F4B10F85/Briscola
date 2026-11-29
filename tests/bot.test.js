
import test from "node:test";
import assert from "node:assert/strict";

import {
    chooseEasyCard
} from "../src/js/bot/easy.js";


const trumpSuit = "denari";


function createCard(id, suit, points, strength) {
    return {
        id,
        suit,
        points,
        strength
    };
}


test("Il BOT deve scegliere una carta dalla propria mano", () => {

    const hand = [
        createCard("asso", "coppe", 11, 10),
        createCard("due", "spade", 0, 1),
        createCard("tre", "denari", 10, 9)
    ];

    const selected = chooseEasyCard(hand, [], trumpSuit);

    assert.ok(hand.some(card => card.id === selected.id));

});


test("Il BOT deve preferire una carta debole quando inizia", () => {

    const hand = [
        createCard("asso", "coppe", 11, 10),
        createCard("due", "spade", 0, 1),
        createCard("sette", "bastoni", 0, 5)
    ];

    const selected = chooseEasyCard(hand, [], trumpSuit);

    assert.equal(selected.id, "due");

});


test("Il BOT deve evitare di usare briscole quando inizia", () => {

    const hand = [
        createCard("due-denari", "denari", 0, 1),
        createCard("due-spade", "spade", 0, 1)
    ];

    const selected = chooseEasyCard(hand, [], trumpSuit);

    assert.equal(selected.id, "due-spade");

});


test("Il BOT deve vincere quando può farlo con una carta economica", () => {

    const opponentCard = createCard(
        "quattro-coppe",
        "coppe",
        0,
        2
    );

    const hand = [
        createCard("asso-coppe", "coppe", 11, 10),
        createCard("sei-coppe", "coppe", 0, 4),
        createCard("due-spade", "spade", 0, 1)
    ];

    const currentTrick = [
        {
            playerIndex: 0,
            card: opponentCard
        }
    ];

    const selected = chooseEasyCard(
        hand,
        currentTrick,
        trumpSuit
    );

    assert.equal(selected.id, "sei-coppe");

});


test("Il BOT deve usare la briscola quando serve per vincere", () => {

    const opponentCard = createCard(
        "asso-coppe",
        "coppe",
        11,
        10
    );

    const hand = [
        createCard("due-spade", "spade", 0, 1),
        createCard("due-denari", "denari", 0, 1)
    ];

    const currentTrick = [
        {
            playerIndex: 0,
            card: opponentCard
        }
    ];

    const selected = chooseEasyCard(
        hand,
        currentTrick,
        trumpSuit
    );

    assert.equal(selected.id, "due-denari");

});


test("Il BOT deve scartare una carta economica se non può vincere", () => {

    const opponentCard = createCard(
        "asso-coppe",
        "coppe",
        11,
        10
    );

    const hand = [
        createCard("tre-spade", "spade", 10, 9),
        createCard("due-bastoni", "bastoni", 0, 1)
    ];

    const currentTrick = [
        {
            playerIndex: 0,
            card: opponentCard
        }
    ];

    const selected = chooseEasyCard(
        hand,
        currentTrick,
        trumpSuit
    );

    assert.equal(selected.id, "due-bastoni");

});


test("Il BOT non deve modificare la propria mano", () => {

    const hand = [
        createCard("asso", "coppe", 11, 10),
        createCard("due", "spade", 0, 1)
    ];

    const originalHand = structuredClone(hand);

    chooseEasyCard(hand, [], trumpSuit);

    assert.deepEqual(hand, originalHand);

});


test("Il BOT deve rifiutare una mano vuota", () => {

    assert.throws(() => {
        chooseEasyCard([], [], trumpSuit);
    });

});


test("Il BOT deve rifiutare una presa non valida", () => {

    const hand = [
        createCard("due", "spade", 0, 1)
    ];

    assert.throws(() => {
        chooseEasyCard(
            hand,
            [{ card: hand[0] }, { card: hand[0] }],
            trumpSuit
        );
    });

});
