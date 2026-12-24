require('dotenv').config();
const { Sequelize } = require('sequelize');
const pg = require('pg');

const databaseUrl = process.env.DATABASE_URL;

const sequelizeOptions = {
  dialect: 'postgres',
  dialectModule: pg,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    },
  },
  pool: {
    max: 2,
    min: 0,
    idle: 10000,
  },
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
};

const sequelize = databaseUrl
  ? new Sequelize(databaseUrl, sequelizeOptions)
  : new Sequelize('postgres://localhost:5432/fleettrack', sequelizeOptions);

const testDatabaseConnection = async () => {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL belum dikonfigurasi pada environment variables');
  }
  await sequelize.authenticate();
};

module.exports = {
  sequelize,
  testDatabaseConnection,
};
