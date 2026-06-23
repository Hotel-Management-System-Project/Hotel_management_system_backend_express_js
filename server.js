const express = require("express");

const app = express();

app.use(express.json());

const reviewRouter = require("./routes/reviewRoutes");

app.use("/review", reviewRouter);

app.listen(4000, () => {
    console.log("Server running on port 4000");
});