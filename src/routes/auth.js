import express from 'express';
import { signup, signOut, signIn } from './../controller/auth.js';

const router = express.Router();

router.post('/sign-up', signup);
router.post('/sign-in', signIn);
router.post('/sign-out', signOut);

export default router;
