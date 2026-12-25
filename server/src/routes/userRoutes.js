const express = require("express");
const router = express.Router();

const verifyToken = require("../middlewares/authMiddleware");

router.get("/profile", verifyToken, (req, res) => {
  res.status(200).json({
    message: "Welcome to your profile",
    user: req.user,
  });
});

module.exports = router;