# Hotel management review backend

This service accepts and displays hotel reviews for the hotel-management system.

## Setup

1. Copy `.env.example` to `.env` and update the database values.
2. Run `npm install`.
3. Start the service with `npm start`.

The service starts on `PORT` (default: `4000`) and exposes:

- `POST /review` - submits one review from a completed hotel stay.
- `GET /review/hotel/:hotelId` - lists a hotel's reviews, newest first.

A review request accepts either snake_case or camelCase IDs:

```json
{
  "userId": 12,
  "bookingId": 58,
  "hotelId": 4,
  "rating": 5,
  "comment": "Clean room and friendly staff."
}
```

Before inserting a review, the service verifies that the booking belongs to the user, contains a room at the hotel, and is `COMPLETED`. Each user can review a hotel once. The service updates `hotels.rating` with the current average after every accepted review.
