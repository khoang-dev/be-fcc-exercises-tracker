const express = require("express");
const router = express.Router();
const { createAndSaveUser, getListUser } = require("../controllers");

router
  .route("/")
  .post((req, res) => {
    createAndSaveUser(req.body.username, (err, data) => {
      if (err) return res.status(500).send({ error: "error" });
      res.send(data);
    });
  })
  .get((req, res) => {
    getListUser((err, data) => {
      if (err) return res.status(500).send({ error: "error" });
      res.send(data);
    });
  });

module.exports = router; 