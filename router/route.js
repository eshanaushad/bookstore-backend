// 1  import express
const express = require('express');

// 4 import controller
const userController = require('../controllers/userController');
const bookController = require('../controllers/bookcontroller');
const jwtMiddleware = require('../middlewares/jwtMiddleware');
const multerMiddleware = require('../middlewares/multerMiddleware')
const adminJwtMiddleware = require('../middlewares/adminJwtMiddleware')
const jobController = require('../controllers/jobController')

// 2 create router
const router = express.Router();

// 3 defines routes
router.post('/api/addBook',jwtMiddleware,multerMiddleware.array('uploadImage',3),bookController.addBook)
router.post('/api/register',userController.registerUser)
router.post('/api/login',userController.loginUser)
router.post('/api/google-login',userController.googleAuth)
router.get('/api/allBooks',jwtMiddleware,bookController.getAllBooks)
router.get('/api/homeBooks',bookController.getHomeBooks)
router.get('/api/viewBooks/:id',jwtMiddleware,bookController.viewABooks)
router.get('/api/admin/Books',adminJwtMiddleware,bookController.getAllBooksByAdmin)
router.get('/api/admin/users',adminJwtMiddleware,userController.getAllUsersByAdmin)
router.post('/api/admin/addjob',adminJwtMiddleware,jobController.addJob)
router.get('/api/admin/alljobs',adminJwtMiddleware,jobController.getJobs)
router.get('/api/alljobs',jobController.getJobs)
router.delete('/api/admin/deletejob/:id',adminJwtMiddleware,jobController.deleteJob)
router.put('/api/admin/updateAdmin',adminJwtMiddleware,multerMiddleware.single('profile'),userController.updateAdmin)
router.put('/api/makePayment',jwtMiddleware,bookController.makePayment)

// 5 export router
module.exports = router;
