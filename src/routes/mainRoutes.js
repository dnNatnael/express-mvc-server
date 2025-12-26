const express = require("express");
const router = express.Router();

const {
  home,
  about,
  contact,
  getTime,
  echoData
} = require("../controllers/mainController");

// GET routes
router.get("/", home);
router.get("/about", about);
router.get("/contact", contact);
router.get("/time", getTime);

// POST route
router.post("/echo", echoData);

module.exports = router;
