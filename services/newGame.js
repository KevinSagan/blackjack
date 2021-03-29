const deck = require('../util/deck');
const processGameState = require('../util/gameProcessor');

const initialGameData = {
    pHand: null,
    pStaying: false,
    dHand: null,
    dStaying: false,
    money: 1000,
    bet: 0
};
Object.freeze(initialGameData);

/**
 * Initializes a new game by:
 * deleting the old game state record
 * creating a new game state
 * processing the game state until it is ready for the player's first turn
 * persisting the game state
 * 
 * @param {*} the db collection containing the game state record
 * @returns current game state, minus dealer's facedown card; or null on failure
 */
function newGame(games) {
    let newGameData = { ...initialGameData, pHand:[], dHand:[] };
    let cards = deck.drawCards(4, []);
    newGameData.pHand.push(cards[0]);
    newGameData.pHand.push(cards[1]);
    newGameData.dHand.push(cards[2]);
    newGameData.dHand.push(cards[3]);
    newGameData = processGameState(newGameData);
    return games.deleteOne({})
    .then(result => games.insertOne(newGameData))
    .then(result => {
        newGameData.dHand.shift(); //remove face-down dealer card
        return newGameData;
    })
    .catch(error => {
        console.error(error);
        return null;
    });
}

module.exports = newGame;