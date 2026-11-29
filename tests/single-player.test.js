
import test from "node:test";
import assert from "node:assert/strict";

import {
    createSinglePlayerGame,
    playHumanTurn
} from "../src/js/game/single-player.js";


test("La partita deve iniziare con il turno del giocatore umano", () => {

    const game = createSinglePlayerGame();

    assert.equal(game.status, "playing");
    assert.equal(game.currentPlayer, 0);
    assert.equal(game.players[0].name, "Giocatore");
    assert.equal(game.players[1].name, "Computer");

});


test("Il giocatore umano deve poter giocare una carta", () => {

    const game = createSinglePlayerGame();

    const cardId = game.players[0].hand[0].id;

    const result = playHumanTurn(game, cardId);

    // La giocata umana deve essere stata accettata.
    assert.ok(result.humanResult);

    // Il BOT deve aver risposto almeno una volta.
    assert.ok(result.botActions.length >= 1);

    // Il BOT può giocare due volte se vince la presa
    // e diventa il primo giocatore della presa successiva.
    assert.ok(result.botActions.length <= 2);

    // La carta giocata dall'umano non deve più essere nella sua mano.
    assert.equal(
        game.players[0].hand.some(card => card.id === cardId),
        false
    );

    // Il controllo deve essere tornato al giocatore umano.
    if (game.status === "playing") {
        assert.equal(game.currentPlayer, 0);
    }

});


test("Il BOT deve restituire il controllo al giocatore umano", () => {

    const game = createSinglePlayerGame();

    const cardId = game.players[0].hand[0].id;

    playHumanTurn(game, cardId);

    if (game.status === "playing") {
        assert.equal(game.currentPlayer, 0);
    }

});


test("La partita completa deve terminare correttamente", () => {

    const game = createSinglePlayerGame();

    let turns = 0;

    while (game.status === "playing") {

        assert.equal(
            game.currentPlayer,
            0,
            "Deve essere il turno umano"
        );

        const cardId = game.players[0].hand[0].id;

        playHumanTurn(game, cardId);

        turns++;

        assert.ok(
            turns <= 20,
            "La partita ha superato il numero previsto di turni umani"
        );
    }

    assert.equal(game.status, "finished");
    assert.equal(game.tricksPlayed, 20);

    const result = game.players[0].points +
        game.players[1].points;

    assert.equal(result, 120);

});


test("Il risultato finale deve essere restituito quando la partita termina", () => {

    const game = createSinglePlayerGame();

    let lastResult = null;

    while (game.status === "playing") {

        const cardId = game.players[0].hand[0].id;

        lastResult = playHumanTurn(game, cardId);
    }

    assert.ok(lastResult.gameResult);
    assert.equal(lastResult.gameResult.status, "finished");
    assert.equal(lastResult.gameResult.totalPoints, 120);

});


test("Non deve essere possibile giocare fuori turno", () => {

    const game = createSinglePlayerGame();

    game.currentPlayer = 1;

    assert.throws(() => {
        playHumanTurn(
            game,
            game.players[0].hand[0].id
        );
    });

});


test("Non deve essere possibile giocare una partita terminata", () => {

    const game = createSinglePlayerGame();

    game.status = "finished";

    assert.throws(() => {
        playHumanTurn(
            game,
            game.players[0].hand[0].id
        );
    });

});


test("Devono essere personalizzabili i nomi dei giocatori", () => {

    const game = createSinglePlayerGame({
        humanName: "Marco",
        botName: "BOT Facile"
    });

    assert.equal(game.players[0].name, "Marco");
    assert.equal(game.players[1].name, "BOT Facile");

});
