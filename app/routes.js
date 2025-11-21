const authController = require('./controllers/authController');

module.exports = function (app) {
  // Homepage
  app.get('/', (req, res) => {
    res.render('index');
  });

  // Login page
  app.get('/login', authController.login);
  app.post('/login', authController.loginSubmission, function (req, res) {
    // If this middleware function gets called, authentication was successful.
    // `req.user` contains the authenticated user.
    console.log('SESSION:',res.session, 'USER:', req.user);
    res.redirect('/secret');
  });

  // Signup page
  app.get('/signup', authController.signup);
  app.post('/signup', authController.signupSubmission);

  // Secret page -  (protect this page! 🤫)
  app.get('/secret', authController.isLoggedIn, authController.secret);

  // Logout route
  app.get('/logout', authController.logout);
};
