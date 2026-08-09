import { Router } from "express";
import { registerUser } from "../controllers/user.controller.js";
import { upload } from "../middlewares/multer.middlewares.js"

const router = Router()
router.route("/register").post(
    
    upload.fields([
        {
            name: "avatar",
            maxCount: 1
        },

        {
            name: "coverImage",
            maxCount: 1
        }
    ]),

    //  (req, res, next) => {
    //     console.log("========== AFTER MULTER ==========");
    //     console.log("BODY:", req.body);
    //     console.log("FILES:", req.files);
    //     next();
    // },
    registerUser
)



export default router