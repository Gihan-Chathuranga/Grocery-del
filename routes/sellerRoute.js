import express from 'express';
import { isSellerAuth, sellerLogin, sellerLogout } from '../controllers/sellerController.js';
import authSeller from '../middleware/authSeller.js';

const sellerRouter = express.Router();

// login seller
sellerRouter.post('/login', sellerLogin);

// check seller auth
sellerRouter.get('/is-auth', authSeller, isSellerAuth);

// logout seller
sellerRouter.get('/logout', sellerLogout);

export default sellerRouter;
