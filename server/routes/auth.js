import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();

router.post('/register', async (req, res) => {
    try {
        const {username, password} = req.body;
        const existingUser = await User.findOne({username});

        if (existingUser) {
            return res.status(400).json({message: 'Username already exists'});
        }
        const hash = await bcrypt.hash(password, 10);
        await User.create({username, password: hash});
        res.status(201).json({message: 'User registered successfully'});
    } catch (error) {
        res.status(500).json({message: 'Error registering user'});
    }
});

router.post('/login', async (req, res) => {
    try {
        const {username, password} = req.body;
        const user = await User.findOne({username});

        if (!user) {
            return res.status(400).json({message: 'Invalid username or password'});
        }
        const valid = await bcrypt.compare(password, user.password);

        if (!valid) {
            return res.status(400).json({message: 'Invalid username or password'});
        }
        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '1h'});
        res.json({token});
    } catch (error) {
        res.status(500).json({message: 'Error logging in'});
    }
});

export default router;