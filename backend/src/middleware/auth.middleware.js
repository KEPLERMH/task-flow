import jwt from "jsonwebtoken";
import pool from "../config/db.js";

export const protec = async (req, res, next) => {
    try {
        const token = req.cookies.token;
        if (!token) {
            return res.status(401).json({ message: "Unauthorized user, no token" })
        }
        const decode = jwt.verify(token, process.env.JWT_SECRET);//{id:6}

        const user = await pool.query("SELECT id,name,email FROM users WHERE id = $1", [decode.id])
        if (user.rows.length === 0) {
            return res.status(401).json({ message: "Unauthorized user, token failed" })
        }
        req.user = user.rows[0];//{id:1,name,email}
        next();
    } catch (error) {
        console.log(error);
        res.status(401).json({ message: "Unauthorized user, token failed" })
    }
}