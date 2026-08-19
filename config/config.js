require("dotenv").config();

const development = {
username: process.env.DB_USER,
password: process.env.DB_PASS,
database: process.env.DB_DATABASE,
host: process.env.DB_HOST,
port: process.env.DB_PORT,
dialect: process.env.DB_DIALECT
}

const production={
  use_env_variable: process.env.DATABASE_URL,
  dialect: process.env.DB_DIALECT,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  }
}

module.exports = {
    development,
    production
};
