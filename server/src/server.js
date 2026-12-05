require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const path = require("path")

const userRoute = require("./routes/userRoute");
const categoryRoute = require("./routes/categoryRoute");
const interviewRoute = require("./routes/interviewRoute");
const aiRoute = require("./routes/aiRoute");
const attemptRoute = require("./routes/attemptRoute")

const app = express();
app.use(cors({
    origin: [
        "http://localhost:5173",
        process.env.FRONTEND_URL
    ]
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/users", userRoute);
app.use("/categories", categoryRoute);
app.use("/interview", interviewRoute);
app.use("/ai", aiRoute);
app.use("/attempts", attemptRoute);

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// app.use("/", (req,res) => {
//     res.json({msg: "Hello from Interview Prep App"})
// });


const PORT = process.env.PORT || 5000;
connectDB()
    .then(() => {
        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Failed to start server:", error.message);
        process.exit(1);
    });