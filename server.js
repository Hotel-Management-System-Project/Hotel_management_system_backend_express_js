const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const reviewController = require("./controllers/reviewController");

const allowedOrigins = (process.env.FRONTEND_ORIGIN || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

app.use(cors({
    origin(origin, callback) {
        // Requests without an Origin header are health checks or API clients.
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error("Origin is not allowed by CORS"));
    }
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
});

const reviewRouter = require("./routes/routes");
app.use("/review", reviewRouter);

reviewController.initialize().catch((error) => {
    console.error("Unable to initialise the reviews table:", error.message);
});

const port = Number(process.env.PORT || 4000);
app.listen(port, () => {
    console.log(`Review server running on port ${port}`);
});
