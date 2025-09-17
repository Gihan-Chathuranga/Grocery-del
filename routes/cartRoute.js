import express from "express";
import authUser from "../middleware/authUser.js";  // ✅ use user middleware
import { updateCart } from "../controllers/cartController.js";

const cartRouter = express.Router();

// User updates their own cart
cartRouter.post('/update', authUser, updateCart);

export default cartRouter;
