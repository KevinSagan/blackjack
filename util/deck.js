const suits = {
    HEARTS: Symbol('HEARTS'),
    CLUBS: Symbol('CLUBS'),
    DIAMONDS: Symbol('DIAMONDS'),
    SPADES: Symbol('SPADES')
};
Object.freeze(suits);

const deck = [];
const populateASuit = (suit) => {
    for (let i = 1; i <= 13; i++) {
        deck.push({ 'suit': suit, value: i });
    }
};
populateASuit(suits.HEARTS);
populateASuit(suits.CLUBS);
populateASuit(suits.DIAMONDS);
populateASuit(suits.SPADES);
Object.freeze(deck);

const drawCards = (numCardsToDraw, ...drawnCards) => {
    let cards = [];
    while (cards.length < numCardsToDraw) {
        const card = Math.random() * Math.floor(52);
        if (!drawnCards.includes(card)) {
            cards.push(card);
        }
    }
    return cards;
};

module.exports = { deck, suits, drawCards };