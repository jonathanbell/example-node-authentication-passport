const bcrypt = require('bcrypt-nodejs');

module.exports = function (passport, user) {
  const User = user;
  const LocalStrategy = require('passport-local').Strategy;

  const generateHash = (password) => {
    const salt = bcrypt.genSaltSync();
    return bcrypt.hashSync(password, salt, null);
  };

  const isValidPassword = function (plainTxtPassword, encryptedPassword) {
    console.log(generateHash(plainTxtPassword), encryptedPassword);
    return bcrypt.compareSync(plainTxtPassword, encryptedPassword);
  };

  passport.use(
    'local-signup',
    new LocalStrategy(
      {
        usernameField: 'email',
        passwordField: 'password',
        // Allows us to pass back the entire request to the callback below
        passReqToCallback: true,
      },
      // Callback...
      function (req, email, password, done) {
        User.findOne({ where: { email: email } }).then(function (user) {
          if (user) {
            return done(null, false);
          }

          const data = {
            email,
            password: generateHash(password),
          };

          User.create(data).then(function (newUser, created) {
            if (!newUser) return done(null, false);
            return done(null, newUser);
          });
        });
      }
    )
  );

  passport.use(
    'local-signin',
    new LocalStrategy(
      {
        // By default, local strategy uses "username" and "password", we will
        // override "username" with "email"
        usernameField: 'email',
        passwordField: 'password',
        passReqToCallback: true,
      },
      // Callback...
      function (req, email, password, done) {
        User.findOne({ where: { email: email } })
          .then(function (user) {
            if (!user) {
              // User does not exist
              return done(null, false);
            }

            if (!isValidPassword(password, user.password)) {
              // Incorrect password
              console.error('Bad password supplied!');
              return done(null, false);
            }

            // Success -- Return the user from the database
            return done(null, user.get());
          })
          .catch(function (err) {
            console.error('Error while trying to sign in: ', err);
            return done(null, false);
          });
      }
    )
  );

  // Passport needs the `serializeUser` and `deserializeUser` methods to be set
  // in oder to serialize and unserialize the data from the web form into the
  // database.
  passport.serializeUser(function (user, done) {
    done(null, user.id);
  });

  passport.deserializeUser(function (id, done) {
    // `done` is the callback, I think.
    // @see: https://stackoverflow.com/a/53252755/1171790
    User.findByPk(id).then((user) => {
      // If the user is found, we use the Passport method `user.get()` to return
      // the User object from the database instance.
      if (user) {
        done(null, user.get());
      } else {
        done(user.errors, null);
      }
    });
  });
};
