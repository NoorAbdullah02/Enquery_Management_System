import express from 'express';
import DeleteUser from '../controller/deleteQuery.js';
import EditUser from '../controller/editQuery.js';
const router = express.Router();


router.delete('/delete/:id', DeleteUser);

router.put('/edit/:id',EditUser);


export default router;