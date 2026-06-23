const express = require("express");
const dotenv = require("dotenv");
const cookieParser = require('cookie-parser');
dotenv.config();
const connectDb = require("./src/utils/db");
const cors = require('cors');


const app = express();
app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE' , 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
const PORT = process.env.PORT || 3007;

app.use(express.json());

const userRouter = require('./src/routes.js/userRouter.js');
app.use('/api/users', userRouter); 

(async () => {
    try {
        await connectDb();
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        })
    } catch (error) {
        console.log("Error: ", error);
    }
})(); // called immediately to connect to the database and start the server