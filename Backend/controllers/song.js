import Trending from "../models/Song/Trending.js";
import Popular from "../models/Song/Popular1.js";



export const trending = async(req ,res)=>{
    try {
        const AllSong  = await Trending.find();
        return res.status(200).json(AllSong);
        
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:error.message});
    }
}

export const popular = async(req ,res)=>{
    try {
        const AllSong  = await Popular.find();
        return res.status(200).json(AllSong);
        
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:error.message});
    }
}