import express from 'express';
import {getfeeds ,createFeeds, deleterss,  getAllSortedFeeds} from '../controllers/RSS/rssController.js';

const router = express.Router();


router.get('/getalledaten',  getAllSortedFeeds)
router.post('/ausgeben', getfeeds);
router.post('/create', createFeeds);
router.delete('/delete/:id',deleterss)



export default router;