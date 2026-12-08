import express from 'express';
import {addMovies,getMovies,getSingleMovies, updateMovie,deleteMovie} from '../controller/moviecontroller.js';
 const router=express.Router();

 router.post('/addMovies',addMovies);
 router.get('/getMovies',getMovies);
router.get('/getMovies:id',getSingleMovies);
router.put('/updateMovie:id',updateMovie);
router.delete('/deleteMovies:id',deleteMovie);

export default router;
