import express from 'express';
import User from '../models/User.js';
import auth from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/profile', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).select('-password');
        res.json(user);
    } catch (error) {
        res.status(500).json({message: 'Error fetching user profile'});
    }
});

router.post('/layout', auth, async (req, res) => {
    try {
        const { layout } = req.body;
        await User.findByIdAndUpdate(req.user.userId, { layout });
        res.json({ message: 'Layout updated successfully' });
    } catch (error) {
        res.status(500).json({message: 'Error updating layout'});
    }
});

export default router;