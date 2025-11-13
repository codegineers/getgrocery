const models = require('../../../models/index');
const passport = require('passport');
import bcrypt from 'bcrypt';
const LocalStrategy = require('passport-local').Strategy;

passport.serializeUser(function(user, done) {
  if(user) {
    done(null, user);
  }

  return
});

passport.deserializeUser(function(user, done) {
  done(null, user);
});

passport.use(new LocalStrategy({ usernameField: 'email' }, (email, password, done) => {
  console.log("passporting");
  models.User.findOne({where: {email:email}})
  .then(user=>{
    if(user && bcrypt.compareSync(password, user.password)) {
      return done(null, user)
    }

    return done(null, false, 'invalid credentials')
  })
}));

class UserAuthentication {
  createUser(input, req) {
    const {email, password, mobile} = input;
    const saltRounds = 7;
    return new Promise((resolve, reject) => {
      models.User.findOrCreate({
        where: {
          email: email,
        },
        defaults: {email:email,password: bcrypt.hashSync(password,saltRounds),mobile:mobile}
      })
      .spread((oldUser, newUser)=>{
        const user = oldUser.get({plain:true});
        if(newUser) {
            req.logIn(user, (err) => {
              console.log("User has logged in");
              resolve(user);
            })
          } else {
            reject("User exists")
          }
      })
    })
  }

  login(input, req) {
    const {email, password} = input;
    return new Promise((resolve, reject) => {
      passport.authenticate('local', (err, user) => {
        if (!user) { reject({message: 'Invalid User'}) }
        req.login(user.dataValues, (err) => {
          if(err) {console.log(err)}
          resolve(user)
        });

      })({ body: { email, password } });
     });
  }

}

module.exports = UserAuthentication;
