import dotenv from "dotenv";

dotenv.config();
import cors from "cors";

import express from "express";
import connection from "./db.js";

const app = express();
app.use(express.json());
app.use(cors({
  origin:'http://localhost:5173',
}));

// test route
app.get("/", (req, res) => {
  res.send("hello world");
});

// get users
app.get("/users", (req, res) => {
  const query = "SELECT * FROM users";

  connection.query(query, (err, result) => {
    if (err) {
      console.error("Error fetching users:", err);
      return res.status(500).json({ error: "Error fetching users" });
    }
    res.json(result);
  });
});

// insert user
app.post("/userInsert", (req, res) => {
  const { user_name, age, gender } = req.body;

  const query = "INSERT INTO users (user_name, age, gender) VALUES (?, ?, ?)";

  connection.query(query, [user_name, age, gender], (err, results) => {
    if (err) {
      console.error("Error inserting user:", err);
      return res.status(500).json({ error: "Error inserting user" });
    }

    res.status(201).json({
      message: "User inserted successfully",
      id: results.insertId,
    });
  });
});
app.put('/userUpdate/:id',(req,res)=>{
  const { id } = req.params;
  const{user_name,gender,age} = req.body;
  const query = "UPDATE users SET user_name = ?, gender = ?,age =? WHERE id = ?";
  connection.query(query, [id, user_name,gender,age],(err, results) => {
    if (err) {
      console.error("Error updating user:", err);
      return res.status(500).json({ error: "Database update failed" });
    }
    res.json({ message: "User updated successfully" });
  })
})
app.delete('/userDelete/:id',(req,res)=>{
  const { id } = req.params;
  const query = "DELETE FROM users WHERE id = ?";
  connection.query(query, [id],(err, results) => {
    if (err) {

      console.error("Error deleting user:", err);
      return res.status(500).json({ error: "Database delete failed" });
    }
    res.json({ message: "User deleted successfully" });
  })
})
// start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
