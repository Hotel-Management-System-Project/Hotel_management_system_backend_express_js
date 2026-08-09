const reviewService = require("../services/reviewService");

function positiveInteger(value) {
    const parsed = Number(value);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : null;
}

function ratingFrom(value) {
    const parsed = Number(value);
    return Number.isInteger(parsed) && parsed >= 1 && parsed <= 5 ? parsed : null;
}

exports.initialize = () => reviewService.initialize();

exports.createReview = async (req, res) => {
    const userId = positiveInteger(req.body?.user_id ?? req.body?.userId);
    const bookingId = positiveInteger(req.body?.booking_id ?? req.body?.bookingId);
    const hotelId = positiveInteger(req.body?.hotel_id ?? req.body?.hotelId);
    const rating = ratingFrom(req.body?.rating);
    const comment = String(req.body?.comment ?? "").trim();

    if (!userId || !bookingId || !hotelId || !rating || comment.length < 3) {
        return res.status(400).json({
            message: "A valid user, completed booking, hotel, 1-5 rating, and comment are required."
        });
    }

    if (comment.length > 1000) {
        return res.status(400).json({
            message: "A review comment must be 1000 characters or fewer."
        });
    }

    try {
        const result = await reviewService.createVerifiedReview({
            userId,
            bookingId,
            hotelId,
            rating,
            comment
        });

        return res.status(201).json({
            message: "Review submitted successfully.",
            reviewId: result.reviewId,
            averageRating: result.averageRating,
            ratingCount: result.ratingCount
        });
    } catch (error) {
        if (error.code === "BOOKING_NOT_ELIGIBLE") {
            return res.status(400).json({
                message: "Reviews can only be added for your completed stay at this hotel."
            });
        }

        if (error.code === "DUPLICATE_REVIEW" || error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "You have already reviewed this hotel."
            });
        }

        console.error("Unable to create review:", error);
        return res.status(500).json({ message: "Unable to submit the review." });
    }
};

exports.getReviewsByHotel = async (req, res) => {
    const hotelId = positiveInteger(req.params.hotelId);
    if (!hotelId) {
        return res.status(400).json({ message: "A valid hotel ID is required." });
    }

    try {
        return res.json(await reviewService.getReviewsByHotel(hotelId));
    } catch (error) {
        console.error("Unable to load hotel reviews:", error);
        return res.status(500).json({ message: "Unable to load hotel reviews." });
    }
};
