// routes/users.js
import express from "express";
import {
  login,
  register,
  myProfile,
  logout
} from "../controllers/user.js";
import { isAuthenticated } from "../middlewares/auth.js";

const router = express.Router();


router.post("/login",login)
router.get("/logout",logout)
router.post("/new", register);
router.get("/myprofile",isAuthenticated, myProfile);
// router.route("/userID/:id").get(myProfile);


export default router;
