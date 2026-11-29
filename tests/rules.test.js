
import test from "node:test";
import assert from "node:assert/strict";

import {
    determineTrickWinner,
    isTrump,
    getCardStrength
} from "../src/js/game/rules.js";


// Carte di prova.
const assoCoppe = {
    suit: "coppe",
    strength: 10,
    points: 11
};

const treCoppe = {
    suit: "coppe",
    strength: 9,
    points: 10
};

const dueCoppe = {
    suit: "coppe",
    strength: 1,
    points: 0
};

const assoSpade = {
    suit: "spade",
    strength: 10,
    points: 11
};

const treDenari = {
    suit: "denari",
    strength: 9,
    points: 10
};


test("Vince la carta più forte dello stesso seme", () => {

    assert.equal(
        determineTrickWinner(
            treCoppe,
            assoCoppe,
            "spade"
        ),
        1
    );

});


test("Vince la prima carta se è più forte", () => {

    assert.equal(
        determineTrickWinner(
            assoCoppe,
            treCoppe,
            "spade"
        ),
        0
    );

});


test("La briscola batte un seme differente", () => {

    assert.equal(
        determineTrickWinner(
            assoCoppe,
            dueCoppe,
            "denari"
        ),
        0
    );

    assert.equal(
        determineTrickWinner(
            assoCoppe,
            treDenari,
            "denari"
        ),
        1
    );

});


test("Tra due briscole vince quella più forte", () => {

    assert.equal(
        determineTrickWinner(
            treDenari,
            assoSpade,
            "denari"
        ),
        0
    );

});


test("Senza briscola vince chi gioca per primo", () => {

    assert.equal(
        determineTrickWinner(
            assoCoppe,
            treDenari,
            "spade"
        ),
        0
    );

});


test("La funzione riconosce correttamente la briscola", () => {

    assert.equal(
        isTrump(treDenari, "denari"),
        true
    );

    assert.equal(
        isTrump(assoCoppe, "denari"),
        false
    );

});


test("La funzione restituisce la forza della carta", () => {

    assert.equal(
        getCardStrength(assoCoppe),
        10
    );

});
