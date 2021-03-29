"use strict";
const express = require('express').express;
const MongoClient = require('mongodb').MongoClient;
const app = express();

const newGame = require('services/newGame.js')

//TODO move creds out of source code
const uri = "mongodb+srv://kevdev:dealmein@cluster0.3krit.mongodb.net/myFirstDatabase?retryWrites=true&w=majority";
const client = new MongoClient(uri, { useNewUrlParser: true, useUnifiedTopology: true });
client.connect().then(client => {
    const db = client.db('blackjack');
    const games = db.collection('games')
    
    app.use(express.json());
    
    app.put('/newgame', (req, res) => {
        const ret = newGame(games);
        if (ret != null) {
            res.send(ret);
        } else {
            res.send('Game reset failed--contact your system administrator');
        }
    });

/*

    app.get('/blgame', (req, res) => {

        games.find().toArray()
        .then(results => {
          console.log(results)
        })
        .catch(error => console.error(error))

        res.send('Hello World');
    });
    
    app.post('/blgame', (req, res) => {
        console.log(req.body);

        games.insertOne(req.body)
    .then(result => {
      console.log(result)
      res.redirect('/');
    })
    .catch(error => console.error(error))
    });

    app.put('/blgame', (req, res) => {
        games.findOneAndUpdate(
            { "player":"kevin" },
            { $set: req.body },
            {}
          )
        .then(result => {
            console.log(result)
        })
        .catch(error => console.error(error))

        console.log(req.body)
    })

    app.delete('/blgame', (req, res) => {
        games.deleteOne(
            { player: req.body.player }
          )
          .then(result => {
            if (result.deletedCount === 0) {
              return res.json('No game to delete')
            }
            res.json(`Deleted ${req.body.player}'s game`);
          })
          .catch(error => console.error(error))
      })


*/

    app.listen(3000, () => {});
}).catch(console.error)
