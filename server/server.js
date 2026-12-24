require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const productRoutes = require("./routes/productRoutes");

const app = express();

app.use(express.json());

const cors = require("cors");
app.use(cors());


app.use("/api/products", productRoutes);
app.use("/api/upload", require("./routes/uploadRoutes"));


app.get("/", (req, res) => {
  res.send("E-commerce Backend is Running!");
});

const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

const startServer = async () => {
  await connectDB();

  app.listen(process.env.PORT || 5000, () => {
    console.log(
      `Server is running on port ${process.env.PORT || 5000}`
    );
  });
};




startServer();