import express from "express";
const routerAdmin = express.Router();
import shopController from "./controllers/shopcontroller";
import makeUploader from "./libs/utils/uploader";

/** Shop */
routerAdmin.get("/", shopController.goHome);
routerAdmin
.get("/signup", shopController.getSignup)
.post("/signup",
    makeUploader("members").single("memberImage"),
    shopController.processSignup
);
export default routerAdmin; 