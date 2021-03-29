const newGame = require('../services/newGame');

const successfulPromise = new Promise((resolve, reject) => { resolve(null); });
const failedPromise = new Promise((resolve, reject) => { reject(null); });

//returns a fake mongodb collection that mocks deleteOne and insertOne, and resolves or rejects based on parameters
const createMockedGamesCollection = (deleteSuccessfully, createSuccessfully) => {
    return {
        deleteOne: jest.fn((filter) => deleteSuccessfully ? successfulPromise : failedPromise),
        insertOne: jest.fn((data) => createSuccessfully ? successfulPromise : failedPromise)
    }
};

/**
 * Currently an integration test; mongodb is mocked, but deck and game processor are not.
 * TODO mock remaining dependencies
 */
describe('Test newGame service', () => {
    beforeAll(() => {
        jest.spyOn(global.console, 'error').mockImplementation(() => {});
    });

    afterAll(() => {
        global.console.error.mockRestore();
    });

    test('deletion failed', async () => {
        /* Setup */
        const games = createMockedGamesCollection(false, false);
        /* Run */
        const playerVisibleData = await newGame(games);
        /* Verify */
        //deletion called correctly
        expect(games.deleteOne.mock.calls.length).toBe(1);
        //creation not called
        expect(games.insertOne.mock.calls.length).toBe(0);
        //returned null
        expect(playerVisibleData).toBeNull();
    });

    test('deletion successful, creation failed', async () => {
        /* Setup */
        const games = createMockedGamesCollection(true, false);
        /* Run */
        const playerVisibleData = await newGame(games);
        /* Verify */
        //deletion called correctly
        expect(games.deleteOne.mock.calls.length).toBe(1);
        //creation called correctly
        expect(games.insertOne.mock.calls.length).toBe(1);
        expect(games.insertOne.mock.calls[0][0].money).toBe(1000);
        //returned null
        expect(playerVisibleData).toBeNull();
    });

    //will be rendered obsolete when gameProcessor is mocked and remaining test cases can be written
    test('deletion successful, creation successful', async () => {
        /* Setup */
        const games = createMockedGamesCollection(true, true);
        /* Run */
        const playerVisibleData = await newGame(games);
        /* Verify */
        //deletion called correctly
        expect(games.deleteOne.mock.calls.length).toBe(1);
        //creation called correctly
        expect(games.insertOne.mock.calls.length).toBe(1);
        expect(games.insertOne.mock.calls[0][0].money).toBe(1000);
        //newly created game valid
        expect(playerVisibleData.pHand.length).toBe(2);
        expect(playerVisibleData.dHand.length).toBe(1);
    });

/*

    test('deletion successful, creation successful, player under 21, dealer under 17', () => {
    });

    test('deletion successful, creation successful, player under 21, dealer from 17 to 20', () => {
    });

    test('deletion successful, creation successful, player under 21, dealer at 21', () => {
    });

    test('deletion successful, creation successful, player at 21, dealer under 21', () => {
    });

    test('deletion successful, creation successful, player at 21, dealer at 21', () => {
    });

*/

});
