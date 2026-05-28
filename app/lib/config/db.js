import mongoose from "mongoose";
export const ConnectDB= async()=>{
    await mongoose.connect("mongodb+srv://NgJeeChian:jeechian4444@cluster0.tnhxz.mongodb.net/?appName=Cluster0");
    console.log("DB connected")
}
