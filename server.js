const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const reviewController = require("./controllers/reviewController");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const reviewRouter = require("./routes/routes");
app.use("/review", reviewRouter);

reviewController.initialize().catch((error) => {
    console.error("Unable to initialise the reviews table:", error.message);
});

const port = Number(process.env.PORT || 4000);
app.listen(port, () => {
    console.log(`Review server running on port ${port}`);
});
