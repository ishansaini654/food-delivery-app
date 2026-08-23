import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("DB Connected");
    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
};



// to render i made this changes.

// import mongoose from "mongoose"

// export const connectDB=async ()=>{
//     await mongoose.connect('mongodb://localhost:27017')
//     .then(()=>{
//         console.log("DB Connnected");
//     });
// }

