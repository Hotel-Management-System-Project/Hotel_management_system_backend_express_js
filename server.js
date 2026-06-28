const express = require("express");
const app = express();

app.use(express.json()); // must be before routes
app.use(express.urlencoded({ extended: true }));

const reviewRouter = require("./routes/routes");
app.use("/review", reviewRouter);

app.listen(4000, () => {
    console.log("Server running on port 4000");
});
