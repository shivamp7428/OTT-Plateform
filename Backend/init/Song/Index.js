import mongoose, { mongo } from "mongoose";
import dotenv from 'dotenv'
import Trending from "../../models/Song/Trending.js";
import trending from "./Trending.js";
import Popular from "../../models/Song/Popular1.js";
import popular from "./Popular.js";
dotenv.config();
const MONGO_URI = process.env.MONGO_URI || 'mongodb+srv://shivampatelpatel2005:Shivam123@cluster0.lok7w.mongodb.net/OTT';

async function main() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("Connect to DB");
        await TrendingHome();
        await PopularHome();
        process.exit();
    } catch (error) {
        console.log("Mongo DB error connection : " , error)
        process.exit(1);
    }
}

const TrendingHome = async()=>{
    try {
        await Trending.deleteMany({});

        const allsong = [
            ...trending,
        ];

        await Trending.insertMany(allsong);
        console.log("Song Initilize");
    } catch (error) {
        console.log("error in trending home")
    }
}

const PopularHome = async()=>{
    try {
        await Popular.deleteMany({});

        const allsong = [
            ...popular,
        ];

        await Popular.insertMany(allsong);
        console.log("Song Initilize");
    } catch (error) {
        console.log("error in trending home")
    }
}

main();


