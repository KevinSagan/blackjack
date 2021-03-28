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
}
populateASuit(suits.HEARTS);
populateASuit(suits.CLUBS);
populateASuit(suits.DIAMONDS);
populateASuit(suits.SPADES);
Object.freeze(deck);

const drawACard = (...drawnCards) => {
    let card;
    do {
        card = getRandomInt(53);
    } while (drawnCards.includes(card))
    return card;
};

module.exports({ deck, suits, drawACard });