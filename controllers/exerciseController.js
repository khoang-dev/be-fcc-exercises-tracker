const { Exercise } = require("../models");

const createAndSaveExercise = (exercise, done) => {
  new Exercise(exercise).save((err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

<<<<<<< HEAD
// Test 

=======
>>>>>>> main_test
const findLogsByUserId = ({ userId, from, to, limit }, done) => {
  let query = Exercise.find({
    userId,
    ...(from &&
      to && {
        date: {
          $gte: from,
          $lte: to,
        },
      }),
  });
  if (limit) query = query.limit(Number(limit));

  query.select("-_id -userId").lean().exec((err, data) => {
    if (err) return done(err);
    done(null, data);
  });
};

module.exports = {
  createAndSaveExercise,
  findLogsByUserId,
}; 