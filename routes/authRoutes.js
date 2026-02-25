import express  from 'express';
const router = express.Router();
import {
    signUp,
    logIn,
} from '../controllers/Auth.js';
import { verifyToken } from '../middleware/AuthMiddleware.js';

router.post('/signup',signUp);
router.post('/login',logIn);

export default router;