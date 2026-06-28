const db = require("../config/db");

// Create Review
exports.createReview = (data) => {
    if (!data) {
        throw new Error("Request body is missing");
    }

    const { user_id, booking_id, hotel_id, rating, comment } = data;

    return new Promise((resolve, reject) => {
        const sql = `
        INSERT INTO reviews
        (user_id, booking_id, hotel_id, rating, comment)
        VALUES (?, ?, ?, ?, ?)`;

        db.query(
            sql,
            [user_id, booking_id, hotel_id, rating, comment],
            (err, result) => {
                if (err) reject(err);
                else resolve(result);
            }
        );
    });
};



exports.getReviewsByHotel = (hotelId) => {
    return new Promise((resolve, reject) => {
        db.query(
            "SELECT * FROM reviews WHERE hotel_id = ?",
            [hotelId],
            (err, result) => {
                if (err) reject(err);
                else resolve(result);
            }
        );
    });
};



// Get All Reviews
exports.getAllReviews = () => {
    return new Promise((resolve, reject) => {
        db.query(
            "SELECT * FROM reviews",
            (err, result) => {
                if (err) reject(err);
                else resolve(result);
            }
        );
    });
};

















// Get Review By Id
exports.getReviewById = (id) => {
    return new Promise((resolve, reject) => {
        db.query(
            "SELECT * FROM reviews WHERE review_id=?",
            [id],
            (err, result) => {
                if (err) reject(err);
                else resolve(result[0]);
            }
        );
    });
};

// Update Review
exports.updateReview = (id, data) => {
    const { rating, comment } = data;

    return new Promise((resolve, reject) => {
        db.query(
            "UPDATE reviews SET rating=?, comment=? WHERE review_id=?",
            [rating, comment, id],
            (err, result) => {
                if (err) reject(err);
                else resolve(result);
            }
        );
    });
};

// Delete Review
exports.deleteReview = (id) => {
    return new Promise((resolve, reject) => {
        db.query(
            "DELETE FROM reviews WHERE review_id=?",
            [id],
            (err, result) => {
                if (err) reject(err);
                else resolve(result);
            }
        );
    });
};





async function getReviewsByHotel(req, res) {

  const { hotelId } = req.params;

  const reviews =
      await reviewService.getReviewsByHotel(hotelId);

  res.json(reviews);
}