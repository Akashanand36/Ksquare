const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// import route
const infoRoute = require("./routes/info");

// use route
app.use("/api/info", infoRoute);

const PORT = 5000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);

