const express = require("express");

const router = express.Router();

const Email = require("../models/Email");

const {
  processEmail,
  getEmails,
  getStats
} = require("../controllers/emailController");

const {
  findMatches
} = require("../utils/matchingEngine");


// Process Email
router.post("/process", processEmail);


// Get All Emails
router.get("/all", getEmails);


// Get Matches
router.get("/matches", async (req, res) => {

  try {

    const vessels = await Email.find({
      category: "TONNAGE"
    });

    const cargos = await Email.find({
      $or: [
        { category: "CARGO_VC" },
        { category: "CARGO VC" }
      ]
    });

    const matches = findMatches(
      vessels,
      cargos
    );

    res.json(matches);

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

});

module.exports = router;
router.get("/stats", getStats);