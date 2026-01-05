const { User } = require("../models");

const createAndSaveUser = (username, done) => {
  new User({ username }).save((err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

const findUserById = (id, done) => {
  User.findById(id).lean().exec((err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

const getListUser = (done) => {
  User.find().exec("find", (err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

module.exports = {
  createAndSaveUser,
  findUserById,
  getListUser,
}; 