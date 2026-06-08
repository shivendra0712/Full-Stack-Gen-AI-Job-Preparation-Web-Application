const express = require('express');
const cors = require('cors');
const authRouter = require('./routes/user.route');
const interviewRouter = require('./routes/interview.route');
const cookieParser = require('cookie-parser');


const app = express();

// Middleware
app.use(cors({ origin: "http://localhost:5173",
    credentials: true,
}));

app.use(cookieParser());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.use('/api/auth', authRouter);
app.use('/api/interview', interviewRouter);

module.exports = app;

