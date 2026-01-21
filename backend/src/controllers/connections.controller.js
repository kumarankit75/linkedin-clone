const pool = require("../config/db");

const sendConnectionRequest = async (req, res) => {
  try {
    const requesterId = req.user.userId;
    const { receiver_id } = req.body;

    if (!receiver_id) {
      return res.status(400).json({ message: "Receiver ID required" });
    }

    if (requesterId === receiver_id) {
      return res.status(400).json({ message: "Cannot connect to yourself" });
    }

    const existing = await pool.query(
      `SELECT id FROM connections
       WHERE (requester_id = $1 AND receiver_id = $2)
          OR (requester_id = $2 AND receiver_id = $1)`,
      [requesterId, receiver_id]
    );

    if (existing.rows.length > 0) {
      return res.status(409).json({ message: "Connection already exists" });
    }

    await pool.query(
      `INSERT INTO connections (requester_id, receiver_id)
       VALUES ($1, $2)`,
      [requesterId, receiver_id]
    );

    return res.status(201).json({
      message: "Connection request sent",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  sendConnectionRequest,
};



const respondToConnection = async (req, res, status) => {
  try {
    const receiverId = req.user.userId;
    const { requester_id } = req.body;

    if (!requester_id) {
      return res.status(400).json({ message: "Requester ID required" });
    }

    const result = await pool.query(
      `UPDATE connections
       SET status = $1
       WHERE requester_id = $2
         AND receiver_id = $3
         AND status = 'pending'
       RETURNING id`,
      [status, requester_id, receiverId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Pending connection request not found",
      });
    }

    return res.status(200).json({
      message: `Connection ${status}`,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};


const listConnections = async (req, res) => {
  try {
    const userId = req.user.userId;

    const query = `
      SELECT
        profiles.user_id,
        profiles.full_name,
        profiles.profile_photo_url
      FROM connections
      JOIN profiles
        ON profiles.user_id = CASE
          WHEN connections.requester_id = $1 THEN connections.receiver_id
          ELSE connections.requester_id
        END
      WHERE (connections.requester_id = $1 OR connections.receiver_id = $1)
        AND connections.status = 'accepted'
    `;

    const result = await pool.query(query, [userId]);

    return res.status(200).json({
      connections: result.rows,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};



const listPendingRequests = async (req, res) => {
  try {
    const userId = req.user.userId;

    const result = await pool.query(
      `
      SELECT
        connections.requester_id,
        profiles.full_name
      FROM connections
      JOIN profiles ON profiles.user_id = connections.requester_id
      WHERE connections.receiver_id = $1
        AND connections.status = 'pending'
      `,
      [userId]
    );

    res.json({ requests: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};





const acceptConnection = (req, res) =>
  respondToConnection(req, res, "accepted");

const rejectConnection = (req, res) =>
  respondToConnection(req, res, "rejected");

// module.exports = {
//   sendConnectionRequest,
//   acceptConnection,
//   rejectConnection,
//   listConnections,
// };
module.exports = {
  sendConnectionRequest,
  acceptConnection,
  rejectConnection,
  listConnections,
  listPendingRequests,
};
