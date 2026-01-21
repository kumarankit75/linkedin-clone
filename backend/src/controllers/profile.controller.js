const pool = require("../config/db");

const getMyProfile = async (req, res) => {
  const userId = req.user.userId;

  const result = await pool.query(
    "SELECT full_name, headline, about FROM profiles WHERE user_id = $1",
    [userId]
  );

  res.json(result.rows[0]);
};

const updateMyProfile = async (req, res) => {
  const userId = req.user.userId;
  const { headline, about } = req.body;

  await pool.query(
    "UPDATE profiles SET headline = $1, about = $2 WHERE user_id = $3",
    [headline, about, userId]
  );

  res.json({ message: "Profile updated" });
};

const getMyPosts = async (req, res) => {
  const userId = req.user.userId;

  const result = await pool.query(
    "SELECT id, content, created_at FROM posts WHERE user_id = $1 ORDER BY created_at DESC",
    [userId]
  );

  res.json({ posts: result.rows });
};

module.exports = {
  getMyProfile,
  updateMyProfile,
  getMyPosts,
};
