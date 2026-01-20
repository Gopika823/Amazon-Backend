require("dotenv").config();

const express = require("express");
const route = require("./routes.js");
const cors = require("cors");

const amazonServer = express();

amazonServer.use(cors());
amazonServer.use(express.json());

// Database connection
require("./databaseConnection");

amazonServer.use("/api", route);


const PORT = process.env.PORT || 4000;

amazonServer.listen(PORT, () => {
  console.log(`Server running successfully at port ${PORT}`);
});
