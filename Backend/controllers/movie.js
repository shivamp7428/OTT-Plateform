import movieModel from '../models/movie.js'
import HindiModel from '../models/Hindi.js'
import HollywoodModel from './../models/Hollywood.js';
import MalyalamModel from './../models/Malyalam.js';
import TamilModel from './../models/Tamil.js';
import TelaguModel from './../models/Telagu.js';
import Action from './../models/Movie/Action.js';
import Comedy from '../models/Movie/Comedy.js';
import Kids from '../models/Movie/Kids.js';
import Popular from '../models/Movie/Popular.js';
import Thriller from '../models/Movie/Thriller.js';
import Romance from '../models/Movie/Romance.js';
import Drama from './../models/TV/Dramas.js';
import Horror from './../models/TV/HorrorShow.js';
import KidShow from './../models/TV/KidsShow.js';
import Live from './../models/TV/Live.js';
import NatGeo from './../models/TV/NatGeo.js';
import Original from './../models/TV/Original.js';
import RomanceShow from './../models/TV/Romance.js';
import Show from './../models/TV/Show.js';9
import Spark from './../models/TV/Sparks.js';
import Star from './../models/TV/StarsShow.js';
import Blockbuster from '../models/Sparks/Blockbuster.js';
import Current from '../models/Sparks/Current.js';
import Freselly from '../models/Sparks/Freselly.js';
import Game from '../models/Sparks/Game.js';
import LoL from '../models/Sparks/LoL.js';
import Treanding from '../models/Sparks/Trending.js';

export const index = async(req ,res)=>{
    try {
        const AllMovie = await movieModel.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: error.message });
    }
}

export const  Hindi = async(req ,res)=>{
    try {
        const AllMovie = await HindiModel.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
         console.log(error)
        return res.status(500).json({ message: error.message });
    }
}

export const  Hollywood = async(req ,res)=>{
    try {
        const AllMovie = await HollywoodModel.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
         console.log(error)
        return res.status(500).json({ message: error.message });
    }
}

export const  Malyalam = async(req ,res)=>{
    try {
        const AllMovie = await MalyalamModel.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
         console.log(error)
        return res.status(500).json({ message: error.message });
    }
}

export const  Tamil = async(req ,res)=>{
    try {
        const AllMovie = await TamilModel.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
         console.log(error)
        return res.status(500).json({ message: error.message });
    }
}

export const  Telagu = async(req ,res)=>{
    try {
        const AllMovie = await TelaguModel.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
         console.log(error)
        return res.status(500).json({ message: error.message });
    }
}

export const  MovieAction = async(req ,res)=>{
    try {
        const AllMovie = await Action.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
         console.log(error)
        return res.status(500).json({ message: error.message });
    }
}

export const  MovieComedy = async(req ,res)=>{
    try {
        const AllMovie = await Comedy.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
         console.log(error)
        return res.status(500).json({ message: error.message });
    }
}

export const  MovieKids = async(req ,res)=>{
    try {
        const AllMovie = await Kids.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
         console.log(error)
        return res.status(500).json({ message: error.message });
    }
}

export const  MovieRomance = async(req ,res)=>{
    try {
        const AllMovie = await Romance.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
         console.log(error)
        return res.status(500).json({ message: error.message });
    }
}

export const  MovieThriller = async(req ,res)=>{
    try {
        const AllMovie = await Thriller.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
         console.log(error)
        return res.status(500).json({ message: error.message });
    }
}

export const  MoviePopular = async(req ,res)=>{
    try {
        const AllMovie = await Popular.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
         console.log(error)
        return res.status(500).json({ message: error.message });
    }
}

export const  DramaShow = async(req ,res)=>{
    try {
        const AllMovie = await Drama.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
         console.log(error)
        return res.status(500).json({ message: error.message });
    }
}

export const  HorrorShow = async(req ,res)=>{
    try {
        const AllMovie = await Horror.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
         console.log(error)
        return res.status(500).json({ message: error.message });
    }
}

export const  KidsShow = async(req ,res)=>{
    try {
        const AllMovie = await KidShow.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
         console.log(error)
        return res.status(500).json({ message: error.message });
    }
}

export const  LiveShow = async(req ,res)=>{
    try {
        const AllMovie = await Live.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
         console.log(error)
        return res.status(500).json({ message: error.message });
    }
}

export const  NatShow = async(req ,res)=>{
    try {
        const AllMovie = await NatGeo.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
         console.log(error)
        return res.status(500).json({ message: error.message });
    }
}

export const  OriginalShow = async(req ,res)=>{
    try {
        const AllMovie = await Original.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
         console.log(error)
        return res.status(500).json({ message: error.message });
    }
}

export const  RomancesShows = async(req ,res)=>{
    try {
        const AllMovie = await RomanceShow.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
         console.log(error)
        return res.status(500).json({ message: error.message });
    }
}

export const  FullShow = async(req ,res)=>{
    try {
        const AllMovie = await Show.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
         console.log(error)
        return res.status(500).json({ message: error.message });
    }
}

export const  SparkShow = async(req ,res)=>{
    try {
        const AllMovie = await Spark.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
         console.log(error)
        return res.status(500).json({ message: error.message });
    }
}

export const  StarShow = async(req ,res)=>{
    try {
        const AllMovie = await Star.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
         console.log(error)
        return res.status(500).json({ message: error.message });
    }
}

export const BlockMovie  = async(req ,res)=>{
    try {
        const AllMovie = await Blockbuster.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:error.message});
    }
}

export const CurrentMovie  = async(req ,res)=>{
    try {
        const AllMovie = await Current.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:error.message});
    }
}

export const FresellyMovie  = async(req ,res)=>{
    try {
        const AllMovie = await Freselly.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:error.message});
    }
}

export const GameMovie  = async(req ,res)=>{
    try {
        const AllMovie = await Game.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:error.message});
    }
}

export const LolMovie  = async(req ,res)=>{
    try {
        const AllMovie = await LoL.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:error.message});
    }
}

export const TreandingMovie  = async(req ,res)=>{
    try {
        const AllMovie = await Treanding.find()
        return res.status(200).json(AllMovie);
    } catch (error) {
        console.log(error)
        return res.status(500).json({message:error.message});
    }
}