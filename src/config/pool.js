const {Pool} = require('pg')
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'mini-app-hananihongo',
    password: 'It08@4004',
    port: 5432,
})
module.exports = { pool }