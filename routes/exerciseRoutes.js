const express = require("express");
const router = express.Router();
const { findUserById, createAndSaveExercise, findLogsByUserId } = require("../controllers");

router.route("/:_id/exercises").post((req, res) => {
  findUserById(req.params._id, (err, user) => {
    if (err) return res.status(500).send({ error: "error" });
    createAndSaveExercise(
      {
        userId: user._id,
        ...req.body,
        date: req.body.date || new Date().toISOString().split("T")[0],
      },
      (err, exercise) => {
        if (err) return res.status(500).send({ error: "error" });
        const resData = {
          username: user.username,
          description: exercise.description,
          duration: exercise.duration,
          date: new Date(exercise.date).toDateString(),
          _id: user._id,
        };
        res.send(resData);
      }
    );
  });
});

router.route("/:_id/logs").get((req, res) => {
  findUserById(req.params._id, (err, user) => {
    if (err) return res.status(500).send({ error: "error" });
    findLogsByUserId({ userId: req.params._id, ...req.query }, (err, logs) => {
      if (err) return res.status(500).send({ error: "error" });

      res.send({
        ...user,
        count: logs.length,
        log: logs.map((item) => ({
          ...item,
          date: new Date(item.date).toDateString(),
        })),
      });
    });
  });
});

module.exports = router; 