CREATE TABLE connections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  requester_id UUID NOT NULL,
  receiver_id UUID NOT NULL,
  status VARCHAR(20) CHECK (status IN ('pending', 'accepted', 'rejected')) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_requester
    FOREIGN KEY(requester_id)
      REFERENCES users(id)
      ON DELETE CASCADE,
  CONSTRAINT fk_receiver
    FOREIGN KEY(receiver_id)
      REFERENCES users(id)
      ON DELETE CASCADE,
  CONSTRAINT unique_connection UNIQUE (requester_id, receiver_id)
);
