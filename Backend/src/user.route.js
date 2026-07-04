import { Router } from "express";
import { registerUser,loginUser } from "./user.controller.js";

const router=Router()

router.route("/register").post(registerUser)
router.route("/login").post(loginUser)

export {router};