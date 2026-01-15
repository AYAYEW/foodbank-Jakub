const express = require("express");
const path = require("path");
const cors = require("cors");
require("dotenv").config();

const routes = require("./src/routes");
const errorMiddleware = require("./src/middleware/error.middleware");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.use("/api", routes);

app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Food Bank backend running on port ${PORT}`);
});
