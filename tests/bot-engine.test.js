
import test from "node:test";
import assert from "node:assert/strict";

import { createGame, playCard } from "../src/js/game/engine.js";
import { playBotTurn } from "../src/js/bot/bot.js";


test("Il BOT deve giocare quando è il suo turno", () => {

    const game = createGame({
        startingPlayer: 0
    });

    const humanCard = game.players[0].hand[0];

    playCard(game, 0, humanCard.id);

    const result = playBotTurn(game, 1);

    assert.equal(result.playerIndex, 1);
    assert.ok(result.card);
    assert.ok(result.result);

});


test("Il BOT non deve giocare fuori turno", () => {

    const game = createGame({
        startingPlayer: 0
    });

    assert.throws(() => {
        playBotTurn(game, 1);
    });

});



test("Il BOT deve giocare la carta e ricevere quella nuova dopo la presa", () => {

    const game = createGame({
        startingPlayer: 0
    });

    playCard(
        game,
        0,
        game.players[0].hand[0].id
    );

    const originalHandSize = game.players[1].hand.length;

    const result = playBotTurn(game, 1);

    // La presa viene completata e il BOT pesca una nuova carta.
    assert.equal(
        game.players[1].hand.length,
        originalHandSize
    );

    // La carta giocata non deve più essere nella mano.
    assert.ok(
        !game.players[1].hand.some(
            card => card.id === result.card.id
        )
    );

    // La carta deve essere stata assegnata a uno dei due giocatori.
    const cardCaptured = game.players.some(player =>
        player.capturedCards.some(
            card => card.id === result.card.id
        )
    );

    assert.ok(cardCaptured);

});



test("Il BOT non deve giocare dopo la fine della partita", () => {

    const game = createGame();

    game.status = "finished";

    assert.throws(() => {
        playBotTurn(game, game.currentPlayer);
    });

});


test("Il BOT deve rifiutare un indice giocatore non valido", () => {

    const game = createGame();

    assert.throws(() => {
        playBotTurn(game, 2);
    });

});

