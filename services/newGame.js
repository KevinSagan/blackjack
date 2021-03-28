function newGame(games) {
    const newGameData = {
        pDown:null,
        pUp:[3,17,44],
        pStaying:false,
        dDown:33,
        dUp:[22, 23],
        dStaying:true,
        money:500,
        bet:120
    }

    return games.deleteOne({})
    .then(result => {
        return games.insertOne({ testProp1:'testVal1', testProp2:'testVal2' });
    })
    .then(result => {
        return 'Game reset successful';
    })
    .catch(error => {
        console.error(error);
        return 'Game reset failed--contact your system administrator';
    });
}
module.exports = newGame;