const passport = require('passport');

exports.login = function (req, res) {
  res.render('login');
};

exports.loginSubmission = (req, res, next) => {
  passport.authenticate('local-signin', (err, user) => {
    if (err) {
      return next(err);
    }
    if (!user) {
      req.flash('error', 'Invalid email or password.');
      return res.redirect('/login');
    }
    req.logIn(user, (err) => {
      if (err) {
        return next(err);
      }
      req.flash('success', 'You are now signed in!');
      return res.redirect('/secret');
    });
  })(req, res, next);
};

exports.signup = function (req, res) {
  res.render('signup');
};

exports.signupSubmission = (req, res, next) => {
  passport.authenticate('local-signup', (err, user) => {
    if (err) {
      return next(err);
    }
    if (!user) {
      req.flash('error', 'That email is already in use. Did you forget your password?');
      return res.redirect('/signup');
    }
    req.logIn(user, (err) => {
      if (err) {
        return next(err);
      }
      req.flash('success', 'You have signed up and are now logged in!');
      return res.redirect('/secret');
    });
  })(req, res, next);
};

exports.secret = (req, res) => {
  res.render('secret', {
    username: req.user.email,
  });
};

exports.isLoggedIn = (req, res, next) => {
  if (req.isAuthenticated()) return next();

  console.error(
    'Someone tried to perform an action with bad or pre-existing credentials!'
  );
  req.flash('error', 'You must be logged in to do that. Please login now.');
  res.redirect('/login');
};

exports.logout = (req, res, next) => {
  // `req.logout` is provided by Passport
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.flash('info', 'You have been logged out.');
    res.redirect('/');
  });
};
