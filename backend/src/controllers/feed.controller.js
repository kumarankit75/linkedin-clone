const pool = require("../config/db");

const getFeed = async (req, res) => {
  try {
    const userId = req.user.userId;

    const feedQuery = `
      SELECT 
        posts.id,
        posts.content,
        posts.created_at,
        profiles.full_name,
        profiles.profile_photo_url
      FROM posts
      JOIN profiles ON profiles.user_id = posts.user_id
      WHERE 
        posts.user_id = $1
        OR posts.user_id IN (
          SELECT 
            CASE
              WHEN requester_id = $1 THEN receiver_id
              ELSE requester_id
            END
          FROM connections
          WHERE (requester_id = $1 OR receiver_id = $1)
          AND status = 'accepted'
        )
      ORDER BY posts.created_at DESC
      LIMIT 50
    `;

    const result = await pool.query(feedQuery, [userId]);

    return res.status(200).json({
      feed: result.rows,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Server error",
    });
  }
};

module.exports = {
  getFeed,
};
