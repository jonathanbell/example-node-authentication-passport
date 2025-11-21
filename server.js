const express = require('express');
const app = express();
const port = process.env.PORT || 7777;

// Database models
const models = require('./app/models');

// Passport (see strategies below)
const passport = require('passport');

// Express
const flash = require('connect-flash');
const cookieParser = require('cookie-parser');
const session = require('express-session');

// Use Passport, passing options
app.use(
  session({
    secret: 'itsourlittlesecret',
    resave: false,
    saveUninitialized: true,
    // TODO: change to secure cookies in production.
    cookie: { secure: false },
  })
);
app.use(passport.initialize());

// Persist login sessions
app.use(passport.session());

// https://medium.com/@prashantramnyc/node-js-with-passport-authentication-simplified-76ca65ee91e5

// Read cookies (needed for auth)
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// View templates
const mustacheExpress = require('mustache-express');
app.engine('mustache', mustacheExpress());
app.set('view engine', 'mustache');
app.set('views', './app/views');

// Use `connect-flash` in order to flash messages stored in session
app.use(flash());

// Load Passport strategies first
require('./config/passport')(passport, models.user);

// Passes variables to our templates and all requests
app.use((req, res, next) => {
  res.locals.flashes = req.flash();
  res.locals.user = req.user || null;
  res.locals.currentPath = req.path;
  next();
});

// Load our routes and pass in our app with Passport
require('./app/routes')(app);

// Sync database (creates tables if they don't exist)
models.sequelize.sync().then(() => {
  app.listen(port);
  console.log(`App is listening on port ${port}. http://localhost:${port}/`);
});
