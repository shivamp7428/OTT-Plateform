import mongoose from "mongoose";
import dotenv from 'dotenv';
import Blockbuster from './../models/Sparks/Blockbuster.js';
import Block from './sparks/Blockbuster.js';
import Current from './../models/Sparks/Current.js';
import current from "./sparks/CurrentFaves.js";
import Freselly from './../models/Sparks/Freselly.js';
import freselly from './sparks/FresellyDroped.js'
import Game from './../models/Sparks/Game.js';
import game from './sparks/GameBegin.js';
import LoL from './../models/Sparks/LoL.js';
import lol from './sparks/LOLTime.js';
import Treanding from './../models/Sparks/Trending.js';
import treanding from './sparks/Trending.js';


dotenv.config();
const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://shivampatelpatel2005:Shivam123@cluster0.lok7w.mongodb.net/OTT"

 async function  main() {
    try {
         await mongoose.connect(MONGO_URI);
         console.log("Connect to DB");

         await BlockMovie();
         await CurrentMovie();
         await FresellyMovie();
         await GameMovie();
         await LolMovie();
         await TreandingMovie();

             process.exit();
    } catch (error) {
        console.log("Mongo DB connection error : " , error)
        process.exit(1);
    }
 }


 const BlockMovie = async(req ,res)=>{
        try {
             await Blockbuster.deleteMany({});
             const sparkMovie = [
                ...Block
             ]

            await  Blockbuster.insertMany(sparkMovie);
            console.log("Data initialize")
        } catch (error) {
            console.log("Error initializing movie data:" , error)

        }
 }

  const CurrentMovie = async(req ,res)=>{
        try {
             await Current.deleteMany({});
             const sparkMovie = [
                ...current
             ]

            await  Current.insertMany(sparkMovie);
            console.log("Data initialize")
        } catch (error) {
            console.log("Error initializing movie data:" , error)

        }
 }

  const FresellyMovie = async(req ,res)=>{
        try {
             await Freselly.deleteMany({});
             const sparkMovie = [
                ...freselly
             ]

            await  Freselly.insertMany(sparkMovie);
            console.log("Data initialize")
        } catch (error) {
            console.log("Error initializing movie data:" , error)

        }
 }

  const GameMovie = async(req ,res)=>{
        try {
             await Game.deleteMany({});
             const sparkMovie = [
                ...game
             ]

            await  Game.insertMany(sparkMovie);
            console.log("Data initialize")
        } catch (error) {
            console.log("Error initializing movie data:" , error)

        }
 }

  const LolMovie = async(req ,res)=>{
        try {
             await LoL.deleteMany({});
             const sparkMovie = [
                ...lol
             ]

            await  LoL.insertMany(sparkMovie);
            console.log("Data initialize")
        } catch (error) {
            console.log("Error initializing movie data:" , error)

        }
 }

  const TreandingMovie = async(req ,res)=>{
        try {
             await Treanding.deleteMany({});
             const sparkMovie = [
                ...treanding
             ]

            await  Treanding.insertMany(sparkMovie);
            console.log("Data initialize")
        } catch (error) {
            console.log("Error initializing movie data:" , error)

        }
 }

 main();