const path = require('path')
const express = require('express')
const app = express()
const morgan = require('morgan')
// express-handlebars v6+/v8 exports an `engine` function — import it by name
const { engine: exphbsEngine } = require('express-handlebars')
const port = 3000

app.use(morgan('combined'))

// Register the handlebars engine correctly (use the exported `engine`)
app.engine('hbs', exphbsEngine({
  extname: '.hbs'
}))
app.set('view engine', 'hbs')
app.set('views', path.join(__dirname, 'resources', 'views'))

console.log('Path to views:', path.join(__dirname, 'resources', 'views'))

app.get('/', (req, res) => {
  res.render('home')
})

app.listen(port, () => {
  console.log(`Example app listening on port: http://localhost:${port}`)
})
