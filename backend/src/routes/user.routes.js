import { Router } from "express";
import pool from "../config/db.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import dotenv from 'dotenv'
import { protec } from "../middleware/auth.middleware.js";

dotenv.config();
const router = Router();

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "strict", //usas none solo si tu frontend y backend estan en dominios diferentes y ambos con https, y usas strict si estan en el mismo dominio o en desarrollo, el none necesita secure true, y el strict puede ser secure false
  maxAge: 30 * 24 * 60 * 60 * 1000,
};

const tokenGenerate = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" })
}

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(401).json({ message: "Please provide all the fields" });
    }

    const userExist = await pool.query("SELECT*FROM users WHERE email = $1", [email])

    if (userExist.rows.length > 0) {
      return res.status(400).json({ message: "User already existe" })
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = await pool.query("INSERT INTO users (name, email, password) values ($1, $2, $3) RETURNING id, name, email", [name, email, hashPassword])
    const idNewUser = newUser.rows[0].id;
    const token = tokenGenerate(idNewUser);
    res.cookie("token", token, cookieOptions);
    res.status(201).json({ user: newUser.rows[0] })

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error querying database" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(401).json({ message: "Please provide all the fields" });
    }

    const user = await pool.query("SELECT * FROM users WHERE email = $1", [email])

    if (user.rows.length === 0) {
      return res.status(400).json({ message: "Invalid Credentials" })
    }

    const userData = user.rows[0];//{}
    const isMatch = await bcrypt.compare(password, userData.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid Credentials' })
    }
    const token = tokenGenerate(userData.id);
    res.cookie("token", token, cookieOptions);
    res.status(201).json({ user: { name: userData.name, email: userData.email } })

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error querying database" });
  }
});

router.post('/logout', (req, res) => {
  res.cookie("token", "", { ...cookieOptions, maxAge: 1 })
  res.json({ message: "Logget succesfully" })
});

router.get('/me', protec, (req, res) => {
  res.json(req.user);
})



export default router;
