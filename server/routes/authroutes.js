import express from 'express';
import { register, login, logout, sendVerifyOtp, verifyAccount, isAuthenticated, sendResetOtp, resetPassword } from '../controllers/authcontroller.js';
import userAuth from '../middlewire/userauth.js';






const authRouter = express.Router();



authRouter.post('/register', register);
authRouter.post('/login', login);
authRouter.post('/logout', logout);
authRouter.post('/send-verify-otp', userAuth, sendVerifyOtp);

authRouter.post('/verify-account', userAuth, verifyAccount);
authRouter.post('/is-auth', userAuth, isAuthenticated);
authRouter.post('/send-reset-otp', sendResetOtp);
authRouter.post('/reset-password', resetPassword);


export default authRouter;