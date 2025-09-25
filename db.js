const Sequelize = require('sequelize');
const configs = require('./config/config.json');
const { readdirSync } = require('fs');
const { join } = require('path');

const ENV = process.env.NODE_ENV || 'dev';
if (!configs) throw new Error(`Database config not found`);

const { username, database, password, ...rest } = configs;
rest.logging = ENV === 'dev';
const sequelize = new Sequelize(database, username, password, rest);

const loadDbModels = () => {
  const path = join(__dirname, 'src/models');
  const models = readdirSync(path);
  for (const modelFile of models) {
    if (!modelFile.includes('js')) continue;
    const model = require(`${path}/${modelFile}`);
    sequelize[model.name] = model;
  }
};

const testDbConnection = async () => {
  sequelize
    .authenticate()
    .then(() => console.log('Database is connected'))
    .catch(err => console.error('error connecting to database', err));
  loadDbModels();
};

module.exports = { sequelize, testDbConnection };
