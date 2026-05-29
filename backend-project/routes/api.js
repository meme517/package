const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const carController = require('../controllers/carContoller');
const packageController = require('../controllers/packageContoller');
const serviceController = require('../controllers/serviceContoller');
const paymentController = require('../controllers/payment');
const authMiddleware = require('../middleware/authMiddleware');
//auth routes
router.post('/login',authMiddleware ,authController.login);
router.post('/register',authMiddleware ,authController.register);
 //car routes
router.post('/cars',authMiddleware,packageController.createPackage);
router.get('/cars',authMiddleware,carController.getAllCars);
//service routes
router.post('/services',authMiddleware,serviceController.createservice);
router.get('/services',authMiddleware,serviceController.getAllServices);
router.put('/services/:id',authMiddleware,serviceController.updateServices);
router.delete('/services/:id',authMiddleware,serviceController.deleteServices);
//payment rutes
router.post('/payments',authMiddleware,paymentController.createPayment);
router.get('/payments',authMiddleware,paymentController.getAllPayments);    
//route.get('/repoerts/daily');
module.exports = router;