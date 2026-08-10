const express = require("express");
const router = express.Router();
const reviewController = require("../controllers/reviewController");
const authenticate = require("../config/authenticate");

router.post("/", authenticate, reviewController.createReview);
router.get("/hotel/:hotelId", reviewController.getReviewsByHotel);

module.exports = router;
