import db from "../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
  try {
    const { name, email, password} = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const checkSql = "SELECT * FROM users WHERE email = ?";
    db.query(checkSql, [email], async (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Database error"
        });
      }

      if (result.length > 0) {
        return res.status(400).json({
          message: "User already exists"
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const insertSql =
        "INSERT INTO users(name, email, password,pin) VALUES (?, ?, ?, ?)";

      db.query(insertSql,
        [name, email, hashedPassword,pin],
        (err, result) => {
          if (err) {
            console.log(err);

            return res.status(500).json({
              message:err.sqlMessage || "Registration failed"
            });
          }

          return res.status(201).json({
            message: "User registered"
          });
          
          });
        }
      );

   
  } catch (error) {

    console.log(error);

    return res.status(500).json({
      message: "Server error"
    });
  }
};

export const loginUser = (req, res) => {
  const { name,email, password,pin } = req.body;
  console.log("LOGIN EMAIL:", email);

  const sql = "SELECT * FROM users WHERE email = ?";
  db.query(sql, [email], async (err, result) => {

    if (err) {
      console.log(err);
      return res.status(500).json({
        message: "Database error"
      });
    }
    console.log("DB RESULT:", result);

    if (result.length === 0) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const user = result[0];

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials"
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    );


  });

};