import express, { Router } from "express";
import {
  create,
  home,
  read,
  readOne,
  userDelete,
  userUpdate,
} from "../controllers/user.Controller.js";

const userRouter = express(Router());

userRouter.get("/", home);
userRouter.post("/create", create);

userRouter.get("/read", read);

userRouter.get("/read/:username", readOne);

userRouter.put("/update/:id", userUpdate);
userRouter.delete("/delete/:id", userDelete);

export default userRouter;
