import express from "express";
const routerAdmin = express.Router();
import shopController from "./controllers/shopcontroller";
import productController from "./controllers/productcontroller";
import makeUploader from "./libs/utils/uploader";

/** Shop */
routerAdmin.get("/", shopController.goHome);
routerAdmin
.get("/login", shopController.getLogin)
.post("/login", shopController.processLogin);
routerAdmin
.get("/signup", shopController.getSignup)
.post("/signup",
    makeUploader("members").single("memberImage"),
    shopController.processSignup
);
routerAdmin.get("/logout", shopController.logout);
routerAdmin.get("/check-me", shopController.checkAuthSession);


/** Product*/
routerAdmin.post(
    "/product/create",
    shopController.verifyShop,
    makeUploader("products").array("productImages", 5),
    productController.createNewProduct
);



export default routerAdmin; 