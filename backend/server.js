const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./db");

dotenv.config({ path: '.env.local' });
connectDB();

const app = express();
app.use(express.json());

const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("HR Management System Backend Running");
});

const PORT = process.env.PORT || 5050;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
