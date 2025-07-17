const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');


dotenv.config();
connectDB();

const app = express();


app.use(cors(corsOptions));


app.get('/', (req, res) => {
  res.send('CampusCrate API is running...');
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
