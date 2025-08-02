const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const authRoutes = require('./routes/auth');
//const dashboardRoutes = require('./routes/dashboard');

const app = express();

app.use(cors());

app.use(bodyParser.json());

app.use('/api/auth', authRoutes);          
//app.use('/api/dashboard', dashboardRoutes);





const PORT = 5000;
app.listen(PORT , ()=>{
    console.log(`Server started at localhost:${PORT}`);
})