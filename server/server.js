//cors used to connect frontend and backend
import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import cookieParser from 'cookie-parser';
import connectDB from './config/mongondb.js';

import authRouter from './routes/authroutes.js';
import userRouter from './routes/userRoutes.js';


// Connect to MongoDB
connectDB();



const app = express();
const port = process.env.PORT || 5000;

const allowedOrigins = ['http://localhost:5173', 'http://localhost:5174']

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
    cors({
        origin: allowedOrigins,
        credentials: true, // allow cookies from frontend
    })
);
app.use(cookieParser());


app.use('/api/auth',authRouter);
app.use('/api/user',userRouter);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});