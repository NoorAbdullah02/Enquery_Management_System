import express from 'express';
import insertQuery from '../controller/insertQuery.js';
import viewQuery from '../controller/viewQuery.js';
const router = express.Router();


router.post('/insert', insertQuery)
router.get('/view',viewQuery)



export default router;