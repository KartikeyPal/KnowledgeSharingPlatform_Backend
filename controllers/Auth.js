import jwt  from "jsonwebtoken";
import bcrypt from 'bcrypt';
import pool from "../config/database.js";

export const signUp = async(req,res)=>{
    try {
        const {username, email, password, confirmPassword} = req.body;
        if(!username || !email || !password || !confirmPassword){
            return res.status(403).json({
                success: false,
                message: "All fields are required"
            })
        }

        if(password !== confirmPassword){
            return res.status(400).json({
                success: false,
                mesasge: "password and confirmPassword is not matching"
            })
        }

        const [existingUsers] = await pool.query(
            "SELECT id FROM users WHERE email = ?",
            [email]
          );
        
        if(existingUsers.length>0){
            return res.status(400).json({
                success: false,
                mesasge: "User is already registered"
            })
        }

        const hashedPassword = await bcrypt.hash(password,10);
        const [result] = await pool.query(
            "INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)",
            [username, email, hashedPassword]
          );
        console.log(result.insertId);
        return res.status(201).json({
            success: true,
            message: "User is creeated successfully",
            user: result.insertId
        })
    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "someThing went wrong in Auth.js in signup"
        })
    }
}

export const logIn = async(req,res)=>{
    try {
        const {email,password} = req.body;
        if(!email || !password){
            return res.status(403).json({
                success:false,
                message: "All fields are required"
            })
        }
        const [rows] = await pool.query(
            "SELECT * FROM users WHERE email = ?",
            [email]
          );
        if(rows.length==0){
            return res.status(400).json({
                success:false,
                mesasge: "user not found"
            })
        }
        const user = rows[0];

        if(!(await bcrypt.compare(password,user.password_hash))){
            return res.status(403).json({
                success: false,
                message: "Incorrect credentials",
            })
        }
        
        const payload = {
            id: user.id,
            username: user.username,
            email: email
        }

        const token = jwt.sign(payload,process.env.JWT_SECRET,{
            expiresIn: '4h'
        });
        user.token = token;
        user.password_hash = undefined;

        return res.status(200).json({
            success:true,
            message: "user login successfully",
            user: user,
            token: token
        });

    } catch (error) {
        return res.status(500).json({
            success:false,
            mesasge: " someThing went wrong in Auth.js in login"
        })
    }
}