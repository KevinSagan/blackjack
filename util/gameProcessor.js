const { suits, deck, drawCards } = require('./deck');

/**
 * Do the work of the dealer; read the current game state,
 * and peform actions until further input is needed from the player,
 * then return the game state at that point
 * @param {*} gameState 
 */
const processGameState = (gameState) => {
    return { ...gameState };
}
module.exports = processGameState;