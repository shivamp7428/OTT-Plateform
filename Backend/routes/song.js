import expresss from 'express'
import { popular, trending } from '../controllers/song.js';

const router = expresss.Router();
router.get("/trending" , trending)
router.get("/popular" , popular)
export default router;