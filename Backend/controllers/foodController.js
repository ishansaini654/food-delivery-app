import foodModel from "../models/foodmodel.js";
import fs from 'fs' //this is file system pre-built in node.js.

// add food-item.

const addFood= async (req,res) => {
let image_filename = `${req.file.filename}`
console.log(image_filename)

const food = new foodModel({
    name:req.body.name,
    description:req.body.description,
    price:req.body.price,
    category:req.body.category,
    image:image_filename
})

try{
    await food.save();
    // console.log(food)
    res.json({success:true,message:"Food added"})
}
catch(error){
    console.log("error caught");
    res.json({sucess:false,message:"Food not saved"})
}
}

// all food list shown that are present in database.
const getFoodList = async (req,res) => {
    try{
        const foods = await foodModel.find({});
        // console.log(foods);
        res.json({
            success: true,
            data:foods,
            message:"Food fetched",
        });
    } catch (error) {
        console.log(error);
        res.json({
            success:false,
            message:"Error fetching food list"
        });
    }
};

//deleting img with id. This is writeen by me.

// const foodDelete =async(req,res) => {
//     try{
//         const id =req.params.id;

//         await foodModel.findById(id);
//         res.json({
//             success:true,
//             data:id,
//             message:"Successfully completed"
//         });
//     }
//     catch(error){
//         console.log(error);
//         res.json({
//             success:false,
//             message:"Error deleted food"
//         });
//     }
// };

// according to video.

const removeFood =async (req,res)=>{
    try{
        const food = await foodModel.findById(req.body.id);
        fs.unlink(`uploads/${food.image}`,()=>{})

        await foodModel.findByIdAndDelete(req.body.id);
        res.json({success:true,message:"Food removed"})
    }catch(error){
        console.log(error);
        res.json({success:false,message:"Error"})
    }
}

// bulk add foods from JSON array
const addFoods = async (req, res) => {
    const foods = req.body; // array of food objects
    if (!Array.isArray(foods)) {
        return res.json({ success: false, message: "Foods should be an array" });
    }

    try {
        const insertedFoods = await foodModel.insertMany(foods);
        res.json({ success: true, message: "Foods added successfully", data: insertedFoods });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error adding foods" });
    }
}

export {addFood,getFoodList,removeFood,addFoods}