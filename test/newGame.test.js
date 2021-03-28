const newGame = require('../services/newGame');

/*
TEST:
    deletion correctly run
    creation correctly run
    new game in initial state--cards dealt
    returns info player should have (down card, up card, dealer up card
*/

const successfulPromise = new Promise((resolve, reject) => { resolve(null); });
const failedPromise = new Promise((resolve, reject) => { reject(null); });

test('deletion successful, creation successful', () => {
    const games = {
        deleteOne: jest.fn((filter) => successfulPromise),
        insertOne: jest.fn((data) => successfulPromise)
    };
    expect(newGame(games));
});