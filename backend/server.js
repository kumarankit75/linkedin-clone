
const express = require("express");
const cors = require("cors");
const testRoutes = require("./src/routes/test.routes");
const postsRoutes = require("./src/routes/posts.routes");
const feedRoutes = require("./src/routes/feed.routes");
const connectionsRoutes = require("./src/routes/connections.routes");

const profileRoutes = require("./src/routes/profile.routes");


require("dotenv").config();

const authRoutes = require("./src/routes/auth.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/test", testRoutes);
app.use("/api/posts", postsRoutes);
app.use("/api/feed", feedRoutes);
app.use("/api/connections", connectionsRoutes);
app.use("/api/profile", profileRoutes);

const pool = require("./src/config/db");

app.get("/", (req, res) => {
    res.send("LinkedIn backend running 🚀");


});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
