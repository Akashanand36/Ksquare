const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    company: "K Square Ventures",
    tagline: "Innovative Global Solutions for a Sustainable Future",
    email: "contact@ksquareventures.co.in",
  });
});

module.exports = router;
