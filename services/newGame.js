const deck = require('../util/deck');

const initialGameData = {
    pDown: null,
    pUp: [],
    pStaying: false,
    dDown: null,
    dUp: [],
    dStaying: false,
    money:1000,
    bet:0
}
Object.freeze(initialGameData);

function newGame(games) {
    let cards = deck.drawCards(3, []);
    let newGameData = { ...initialGameData,
        pDown: cards[0],
        pUp: cards[1],
        dDown: cards[2],
    };
    return games.deleteOne({})
    .then(result => games.insertOne(newGameData))
    .then(result => 'Game reset successful')
    .catch(error => {
        console.error(error);
        return 'Game reset failed--contact your system administrator';
    });
}

module.exports = newGame;