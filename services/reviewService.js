const db = require("../config/db");

const reviewTableSql = `
    CREATE TABLE IF NOT EXISTS reviews (
        review_id INT NOT NULL AUTO_INCREMENT,
        user_id INT NOT NULL,
        booking_id INT NOT NULL,
        hotel_id INT NOT NULL,
        rating TINYINT NOT NULL,
        comment VARCHAR(1000) NOT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (review_id),
        UNIQUE KEY uq_reviews_user_hotel (user_id, hotel_id),
        KEY idx_reviews_hotel_id (hotel_id)
    )
`;

function query(sql, values = []) {
    return db.promise().query(sql, values);
}

exports.initialize = async () => {
    await query(reviewTableSql);
};

exports.createVerifiedReview = async ({ userId, bookingId, hotelId, rating, comment }) => {
    const [eligibleBookings] = await query(
        `SELECT b.booking_id
           FROM bookings b
           INNER JOIN booking_room br ON br.booking_id = b.booking_id
           INNER JOIN rooms r ON r.room_id = br.room_id
          WHERE b.booking_id = ?
            AND b.user_id = ?
            AND r.hotel_id = ?
            AND b.status = 'COMPLETED'
          LIMIT 1`,
        [bookingId, userId, hotelId]
    );

    if (eligibleBookings.length === 0) {
        const error = new Error("Booking is not eligible for a review.");
        error.code = "BOOKING_NOT_ELIGIBLE";
        throw error;
    }

    const [existingReviews] = await query(
        "SELECT review_id FROM reviews WHERE user_id = ? AND hotel_id = ? LIMIT 1",
        [userId, hotelId]
    );

    if (existingReviews.length > 0) {
        const error = new Error("Customer has already reviewed this hotel.");
        error.code = "DUPLICATE_REVIEW";
        throw error;
    }

    const [result] = await query(
        `INSERT INTO reviews (user_id, booking_id, hotel_id, rating, comment)
         VALUES (?, ?, ?, ?, ?)`,
        [userId, bookingId, hotelId, rating, comment]
    );

    const [summaryRows] = await query(
        `SELECT ROUND(AVG(rating), 1) AS average_rating, COUNT(*) AS rating_count
           FROM reviews
          WHERE hotel_id = ?`,
        [hotelId]
    );
    const summary = summaryRows[0];

    // The Spring hotel API exposes this value to the mobile clients as hotel.rating.
    await query(
        "UPDATE hotels SET rating = ? WHERE hotel_id = ?",
        [Number(summary.average_rating), hotelId]
    );

    return {
        reviewId: result.insertId,
        averageRating: Number(summary.average_rating),
        ratingCount: Number(summary.rating_count)
    };
};

exports.getReviewsByHotel = async (hotelId) => {
    const [reviews] = await query(
        `SELECT r.review_id, r.user_id, r.booking_id, r.hotel_id, r.rating,
                r.comment, r.created_at, u.full_name AS customer_name
           FROM reviews r
           LEFT JOIN users u ON u.user_id = r.user_id
          WHERE r.hotel_id = ?
          ORDER BY r.created_at DESC, r.review_id DESC`,
        [hotelId]
    );

    return reviews;
};
