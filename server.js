const express = require('express');
const cors = require('cors');
const sequelize = require('./config/db.config');
const jokeRoutes = require('./routes/joke.routes');

const app = express();

app.use(cors());
app.use(express.json());

// Cette ligne permet de charger ton fichier index.html
app.use(express.static(__dirname)); 

app.use('/api/v1/blagues', jokeRoutes);

const PORT = process.env.PORT || 3000;
sequelize.sync().then(() => {
  console.log("BDD synchronisée");
  app.listen(PORT, () => {
    console.log(`Serveur prêt : http://localhost:${PORT}`);
  });
});