const newGame = require('../services/newGame');

/**
 * Currently an integration test; mongodb is mocked, but deck is not.
 * Will mock deck here after deck has its own unit test coverage
 */

const successfulPromise = new Promise((resolve, reject) => { resolve(null); });
const failedPromise = new Promise((resolve, reject) => { reject(null); });

test('deletion successful, creation successful', () => {
    /* Setup */
    const games = {
        deleteOne: jest.fn((filter) => successfulPromise),
        insertOne: jest.fn((data) => successfulPromise)
    };

    /* Run */
    const playerVisibleData = newGame(games)

    /* Verify */
    //deletion called correctly
    expect(deleteOne.mock.calls.length).toBe(1);
    //creation called correctly
    expect(insertOne.mock.calls.length).toBe(1);
    expect(insertOne.mock.calls[0][0].money).toBe(1000);
    //newly created game valid
    assert -1 < playerVisibleData.pDown < 52
    assert -1 < playerVisibleData.pUp < 52
    assert -1 < playerVisibleData.dDown < 52
    assert (playerVisibleData.pDown != playerVisibleData.pUp &&
            playerVisibleData.pDown != playerVisibleData.dDown &&
            playerVisibleData.pUp != playerVisibleData.dDown);
});