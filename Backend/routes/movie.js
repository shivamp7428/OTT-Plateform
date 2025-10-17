import express from 'express'
import { BlockMovie, CurrentMovie, DramaShow, FresellyMovie, FullShow, GameMovie, Hindi, Hollywood, HorrorShow, index, KidsShow, LiveShow, LolMovie, Malyalam, MovieAction, MovieComedy, MovieKids, MoviePopular, MovieRomance, MovieThriller, NatShow, OriginalShow, RomancesShows, SparkShow, StarShow, Tamil, Telagu, TreandingMovie } from '../controllers/movie.js';

const router = express.Router();

router.get("/movie" , index)
router.get("/hindi" , Hindi)
router.get("/hollywood" , Hollywood)
router.get("/malyalam" , Malyalam)
router.get("/tamil" , Tamil)
router.get("/telagu" , Telagu)
router.get("/action" , MovieAction)
router.get("/kids" , MovieKids)
router.get("/comedy" , MovieComedy)
router.get("/popular" , MoviePopular)
router.get("/thriller" , MovieThriller)
router.get("/romance" , MovieRomance)
router.get("/drama" , DramaShow)
router.get("/horror" , HorrorShow)
router.get("/kidsShow" , KidsShow)
router.get("/live" , LiveShow)
router.get("/nat" , NatShow)
router.get("/romanceshow" , RomancesShows)
router.get("/original" , OriginalShow)
router.get("/show" , FullShow)
router.get("/spark" , SparkShow)
router.get("/star" , StarShow)
router.get("/block" , BlockMovie)
router.get("/current", CurrentMovie)
router.get("/freselly" , FresellyMovie)
router.get("/game" , GameMovie)
router.get("/lol" , LolMovie)
router.get("/treanding" , TreandingMovie)

export default router;
