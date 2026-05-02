import express from 'express'
import { addFood,getFoodList,removeFood,addFoods } from '../controllers/foodController.js'
import multer from "multer" // create imgae store system


const foodRouter=express.Router();

//Image Storage Engine.
const storage = multer.diskStorage({
    destination:"uploads",
    filename:(req,file,cb)=> {
        // return cb(null,`${Date.now()}${file.originalname}`)
        return cb(null,`${file.originalname}`)
    }
})

//middleware
const upload=multer({storage:storage})
foodRouter.post("/add",upload.single("image"),addFood)

// bulk add foods
foodRouter.post("/add-bulk", addFoods)

//get all foodList route.
foodRouter.get("/list",getFoodList);

//delete food from food_list.
foodRouter.post("/delete",removeFood);

export default foodRouter;