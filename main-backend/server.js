import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import userAuthRoutes from './routes/authRoutes.js'
dotenv.config();
const app = express();
const PORT = process.env.PORT;

app.use(express.json())

connectDB();

app.get('/', (req, res) => {
    res.send('Hello, World!');
});

//user routes
app.use('/api/v1/auth' , userAuthRoutes)

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});