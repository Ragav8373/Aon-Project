
const express = require("express");
const cors = require("cors");
const app = express();
const studentRoutes = require("./routes/student");

require("dotenv").config();

app.use(cors());
app.use(express.json());

app.use("/api", studentRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

