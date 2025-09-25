require('dotenv').config();
const express = require('express');
const db = require('./db.js');
const app = express();

const { PORT = 3000 } = process.env;
const startApp = async () => {
  await db.testDbConnection();
  app.listen(PORT, err => {
    if (!err) {
      console.log('Starting Server');
    } else {
      console.log(err);
    }
  });
};

startApp()
  .then(() => {
    console.log(`Server listening at http://localhost:${PORT}`);
  })
  .catch(err => {
    console.log('Server Start Error');
    console.log(err);
  });

app.get('/test', async (req, res) => {
  try {
    const users = await db.sequelize['user'].findAll({ raw: true });
    console.log(users);
    res.json({ status: 'ok' });
  } catch (err) {
    console.log(err);
  }
});

module.exports = app;
