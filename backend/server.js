const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();


const connectDB = require('./db');
const apiRouter = require('./routes/api');


const app = express();
app.use(cors());
app.use(express.json());


app.use('/api', apiRouter);


const PORT = process.env.PORT || 5000;


if (process.env.MONGO_URI) {
    connectDB().then(() => {
        console.log('MongoDB connected');
        app.listen(PORT, () => console.log(`Server running on ${PORT}`));
    }).catch(err => {
        console.error('DB connect error, starting server without DB:', err.message);
        app.listen(PORT, () => console.log(`Server running on ${PORT}`));
    });
} else {
    app.listen(PORT, () => console.log(`Server running on ${PORT}`));
}