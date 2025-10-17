
import mongoose from "mongoose";

const songSchema = new mongoose.Schema({
    img:{
     type:String,
    },
    title:{
        type:String,
    },
    singer:{
        type:String,
    }
},{
    timestamps:true,
})

export default mongoose.model("Trending" , songSchema);