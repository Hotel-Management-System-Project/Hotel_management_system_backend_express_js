const reviewService = require("../services/reviewService");



const axios = require("axios");


exports.getReviewsByHotel = async (req, res) => {
    try {
        const { hotelId } = req.params;

        const reviews =
            await reviewService.getReviewsByHotel(hotelId);

        res.status(200).json(reviews);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};






async function addReview(req, res) {
  try {
    const { hotelId } = req.body;

    // Verify hotel exists in Spring Boot
    const hotelResponse = await axios.get(
      `http://localhost:8081/api/hotels/${hotelId}`
    );

    if (!hotelResponse.data) {
      return res.status(404).json({
        message: "Hotel not found"
      });
    }

    const review = await reviewService.addReview(req.body);

    res.status(201).json(review);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
}


// Create Review
exports.createReview = async (req, res) => {
    try {
        console.log(req.body);

        const result = await reviewService.createReview(req.body);

        res.status(201).json({
            message: "Review created successfully",
            reviewId: result.insertId
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get All Reviews
exports.getAllReviews = async (req, res) => {
    try {
        const reviews = await reviewService.getAllReviews();

        res.status(200).json(reviews);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get Review By Id
exports.getReviewById = async (req, res) => {
    try {
        const review = await reviewService.getReviewById(req.params.id);

        res.status(200).json(review);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Update Review
exports.updateReview = async (req, res) => {
    try {
        await reviewService.updateReview(req.params.id, req.body);

        res.status(200).json({
            message: "Review updated successfully"
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete Review
exports.deleteReview = async (req, res) => {
    try {
        await reviewService.deleteReview(req.params.id);

        res.status(200).json({
            message: "Review deleted successfully"
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};