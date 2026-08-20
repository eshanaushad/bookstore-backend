const dns = require("dns");
dns.setServers(["1.1.1.1"]);
// 1 import express
const express = require('express');

// 6 import db connection
const db = require('./config/db')

// 7 import cors
const cors = require('cors')

// 8 import routes
const router = require('./router/route')
const appMiddleware = require('./middlewares/appMiddleware')

// 2 app creation
const bookstoreServer = express();

// 9 use cors
bookstoreServer.use(cors());

// 10 use json middleware
bookstoreServer.use(express.json());

// 11 use routes
bookstoreServer.use(router)

bookstoreServer.use('/uploads',express.static('./uploads'))

// 3 port define
const PORT = 3000;

// 4 server start;
bookstoreServer.listen(PORT,()=>{
    console.log(`Bookstore server started on port ${PORT}`);
})


