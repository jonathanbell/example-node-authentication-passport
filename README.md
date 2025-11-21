# A simple example of authentication done in Node with Passport.js

This is a simple example of authentication in Node done with [Passport.js](https://www.passportjs.org/).

## Dev installation

1. Clone or download this repo
1. `cd` into project folder
1. `touch data/database.sqlite`
1. `npm install`
1. `npm run dev` OR `npm run start`

## Routes

- `/` - the homepage
- `/login` - the login page and post login endpoint
- `/signup` - our signup page and post signup endpoint
- `/secret` - our protected page; you must be logged in to view this route
- `/logout` - our logout route

From:

- <https://medium.com/@prashantramnyc/node-js-with-passport-authentication-simplified-76ca65ee91e5>
- <https://embed.plnkr.co/plunk/u0qJBc>
