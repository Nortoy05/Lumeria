import express from "express";
const routerAdmin = express.Router();
import shopController from "./controllers/shopcontroller";

/** Shop */
routerAdmin.get("/", shopController.goHome);
export default routerAdmin; 