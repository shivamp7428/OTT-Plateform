import mongoose from 'mongoose';
import dotenv from 'dotenv';
import data1 from './Bollywood/data.js';
import data2 from './Hollywood/data.js';
import data3 from './Kanada/data.js';
import data4 from './Malyalam/data.js';
import data5 from './Tamil/data.js';
import data6 from './Telagu/data.js';
import Movie from '../models/movie.js'; 
import Hindi from '../models/Hindi.js';
import Hollywood from './../models/Hollywood.js';
import Malyalam from '../models/Malyalam.js';
import Tamil from '../models/Tamil.js';
import Telagu from '../models/Telagu.js';
// Movie File
import Action from '../models/Movie/Action.js'
import action from '../init/movies/Action.js'
import Comedy from './../models/Movie/Comedy.js';
import comedy from '../init/movies/Comedy.js'
import Kids from './../models/Movie/Kids.js';
import kids from '../init/movies/Kids.js'
import Popular from './../models/Movie/Popular.js'
import popular from '../init/movies/Popular.js'
import Romance from './../models/Movie/Romance.js';
import romance from '../init/movies/Romance.js'
import Thriller from './../models/Movie/Thriller.js';
import thriller from '../init/movies/Thriller.js'

//TV File
import Drama from './../models/TV/Dramas.js';
import dramas from '../init/TV/Dramas.js'
import Horror from './../models/TV/HorrorShow.js';
import horror from '../init/TV/HorrorShow.js'
import KidShow from './../models/TV/KidsShow.js';
import kidshow from '../init/TV/KidsShow.js'
import Live from './../models/TV/Live.js';
import live from '../init/TV/Live.js'
import NatGeo from './../models/TV/NatGeo.js';
import natgeo from '../init/TV/NatGeo.js'
import Original from './../models/TV/Original.js';
import original from '../init/TV/NatGeo.js'
import RomanceShow from './../models/TV/Romance.js';
import romanceshow from '../init/TV/RomanceShow.js'
import Show from '../models/TV/Show.js'
import show from '../init/TV/Show.js'
import Spark from './../models/TV/Sparks.js';
import spark from '../init/TV/sparks.js'
import Star from '../models/TV/StarsShow.js'
import star from '../init/TV/StarShow.js'


dotenv.config();
const MONGO_URL = process.env.MONGO_URI || 'mongodb+srv://shivampatelpatel2005:Shivam123@cluster0.lok7w.mongodb.net/OTT';


async function main() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log(" Connected to MongoDB");
    await initDB();
    await HindiDB();
    await HollywoodDB();
    await MalyalamDB();
    await TamilDB();
    await TelaguDB();
    await MovieAction();
    await MovieComdey();
    await MovieKids();
    await MoviePopular();
    await MovieRomance();
    await MovieThriller();
    await DramaShow();
    await HorrorShow();
    await KidsShow();
    await LiveShow();
    await NatShow();
    await OriginalShow();
    await RomancesShows();
    await SparkShow();
    await StarShow();
    await FullSHow();
    
    process.exit();
  } catch (error) {
    console.error(" MongoDB connection error:", error);
    process.exit(1);
  }
}

//All Movies for Home , search
const initDB = async () => {
  try {
    await Movie.deleteMany({});

    const allMovies = [
      ...action,
      ...comedy,
      ...data1,
      ...data2,
      ...data3,
      ...data4,
      ...data5,
      ...data6,
      ...kids,
      ...thriller,
      ...romance,
      ...popular
    ];

    await Movie.insertMany(allMovies);
    console.log(" Movie data initialized successfully.");
  } catch (error) {
    console.error(" Error initializing movie data:", error);
  }
};
// Hindi 
const HindiDB = async () => {
  try {
    await Hindi.deleteMany({});

    const HindiMovies = [
     ...comedy,
     ...thriller,
     ...data1,
     ...action,
     ...romance,
     ...popular
    ];
    await Hindi.insertMany(HindiMovies);
    console.log(" Hindi  Movie data initialized successfully.");
  } catch (error) {
    console.error(" Error initializing Hindi movie data:", error);
  }
};
// Hollywood
const HollywoodDB = async () => {
  try {
    await Hollywood.deleteMany({});

    const HollywoodMovie = [
       ...data2,
       ...kids,
    ];

    await Hollywood.insertMany(HollywoodMovie);
    console.log("Hollywood Movie data initialized successfully.");
  } catch (error) {
    console.error(" Error initializing Hollywood movie data:", error);
  }
};
//Malyalam with Kanada
const MalyalamDB = async () => {
  try {
    await Malyalam.deleteMany({});

    const MalyalamMovie = [
       ...data3,
       ...data4,
    ];

    await Malyalam.insertMany(MalyalamMovie);
    console.log("Malyalam Movie data initialized successfully.");
  } catch (error) {
    console.error(" Error initializing Malyalam movie data:", error);
  }
};
//Tamil
const TamilDB = async () => {
  try {
    await Tamil.deleteMany({});

    const TamilMovie = [
       ...data5,
    ];

    await Tamil.insertMany(TamilMovie);
    console.log("Tamil Movie data initialized successfully.");
  } catch (error) {
    console.error(" Error initializing Tamil movie data:", error);
  }
};
//Telagu
const TelaguDB = async () => {
  try {
    await Telagu.deleteMany({});

    const TamilMovie = [
       ...data6,
    ];

    await Telagu.insertMany(TamilMovie);
    console.log("Telagu Movie data initialized successfully.");
  } catch (error) {
    console.error(" Error initializing Telagu movie data:", error);
  }
};
// Moviefile
const MovieAction = async () => {
  try {
    await Action.deleteMany({});

    const ActionMovie = [
       ...action,
    ];

    await Action.insertMany(ActionMovie);
    console.log(" MovieAction data initialized successfully.");
  } catch (error) {
    console.error(" Error initializing  movieAction data:", error);
  }
};

const MovieComdey = async () => {
  try {
    await Comedy.deleteMany({});

    const ComedyMovie = [
       ...comedy,
    ];

    await Comedy.insertMany(ComedyMovie);
    console.log(" MovieComedy data initialized successfully.");
  } catch (error) {
    console.error(" Error initializing  movieComedy data:", error);
  }
};

const MovieKids = async () => {
  try {
    await Kids.deleteMany({});

    const KidsMovie = [
       ...kids,
    ];

    await Kids.insertMany(KidsMovie);
    console.log(" MovieKids data initialized successfully.");
  } catch (error) {
    console.error(" Error initializing  movieKids data:", error);
  }
};

const MoviePopular = async () => {
  try {
    await Popular.deleteMany({});

    const PopularMovie = [
       ...popular,
    ];

    await Popular.insertMany(PopularMovie);
    console.log(" MoviePopular data initialized successfully.");
  } catch (error) {
    console.error(" Error initializing Movie Popular data:", error);
  }
};

const MovieRomance = async () => {
  try {
    await Romance.deleteMany({});

    const RomanceMovie = [
       ...romance,
    ];

    await Romance.insertMany(RomanceMovie);
    console.log(" MovieRomance data initialized successfully.");
  } catch (error) {
    console.error(" Error initializing  movieRomance data:", error);
  }
};

const MovieThriller = async () => {
  try {
    await Thriller.deleteMany({});

    const ThrillerMovie = [
       ...thriller,
    ];

    await Thriller.insertMany(ThrillerMovie);
    console.log(" MovieThriller data initialized successfully.");
  } catch (error) {
    console.error(" Error initializing  moviethriller data:", error);
  }
};
//TV
const DramaShow = async () => {
  try {
    await Drama.deleteMany({});

    const DramaMovie = [
       ...dramas,
    ];

    await Drama.insertMany(DramaMovie);
    console.log(" Movie Drama data initialized successfully.");
  } catch (error) {
    console.error(" Error initializing  movie drama data:", error);
  }
};

const HorrorShow = async () => {
  try {
    await Horror.deleteMany({});

    const HorrorMovie = [
       ...horror,
    ];

    await Horror.insertMany(HorrorMovie);
    console.log(" MovieHorror data initialized successfully.");
  } catch (error) {
    console.error(" Error initializing  Horror data:", error);
  }
};


const KidsShow = async () => {
  try {
    await KidShow.deleteMany({});

    const KidMovie = [
       ...kidshow,
    ];

    await KidShow.insertMany(KidMovie);
    console.log(" KidShow data initialized successfully.");
  } catch (error) {
    console.error(" Error initializing  KidShow data:", error);
  }
};

const LiveShow = async () => {
  try {
    await Live.deleteMany({});

    const LiveMovie = [
       ...live,
    ];

    await Live.insertMany(LiveMovie);
    console.log(" Live data initialized successfully.");
  } catch (error) {
    console.error(" Error initializing  Live data:", error);
  }
};

const NatShow = async () => {
  try {
    await NatGeo.deleteMany({});

    const NatMovie = [
       ...natgeo,
    ];

    await NatGeo.insertMany(NatMovie);
    console.log(" NatGeo data initialized successfully.");
  } catch (error) {
    console.error(" Error initializing  Natgeo data:", error);
  }
};

const OriginalShow = async () => {
  try {
    await Original.deleteMany({});

    const OriginalMovie = [
       ...original,
    ];

    await Original.insertMany(OriginalMovie);
    console.log(" Original data initialized successfully.");
  } catch (error) {
    console.error(" Error initializing  Original data:", error);
  }
};

const RomancesShows = async () => {
  try {
    await RomanceShow.deleteMany({});

    const RomanceMovie = [
       ...romanceshow,
    ];

    await RomanceShow.insertMany(RomanceMovie);
    console.log(" RomanceShow data initialized successfully.");
  } catch (error) {
    console.error(" Error initializing  RomanceShow data:", error);
  }
};

const FullSHow = async () => {
  try {
    await Show.deleteMany({});

    const ShowMovie = [
       ...show,
    ];

    await Show.insertMany(ShowMovie);
    console.log(" Show data initialized successfully.");
  } catch (error) {
    console.error(" Error initializing  Show data:", error);
  }
};

const SparkShow = async () => {
  try {
    await Spark.deleteMany({});

    const SparkMovie = [
       ...spark,
    ];

    await Spark.insertMany(SparkMovie);
    console.log(" SparkShow data initialized successfully.");
  } catch (error) {
    console.error(" Error initializing  SparkSHow data:", error);
  }
};

const StarShow = async () => {
  try {
    await Star.deleteMany({});

    const StarMovie = [
       ...star,
    ];

    await Star.insertMany(StarMovie);
    console.log(" StarShow data initialized successfully.");
  } catch (error) {
    console.error(" Error initializing  Starshow data:", error);
  }
};
main();

