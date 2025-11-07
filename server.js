// server.js
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();


const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(__dirname));


// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ DB Connection Error:", err));

// Define Schema

const surveySchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
  role: String,
  field: String,
  branch: String,
  improvements: [String],
  comments: String
}, { collection: "data" }); // <--- ensures it uses 'data' collection

// model
const Survey = mongoose.model("Survey", surveySchema);


// POST route to handle form data
app.post("/submit", async (req, res) => {
  try {
    const formData = new Survey({
      name: req.body.name,
      email: req.body.email,
      age: req.body.age,
      role: req.body.role,
      interest: req.body.interest,
      branch: req.body.branch,
      improvements: req.body.improvements,
      comments: req.body.comments
    });

    await formData.save(); // 💾 Save to MongoDB
    // res.send("✅ Form data saved successfully!");
    res.redirect('/thankyou.html');
  } catch (err) {
    console.error("❌ Error saving data:", err);
    res.status(500).send("Error saving data");
  }
});



app.listen(process.env.PORT || 5000, () =>
  console.log(`🚀 Server running on port ${process.env.PORT || 5000}`)
);
app.get("/", (req, res) => {
  res.send("Server is up and running!");

});

