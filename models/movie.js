import mongoose from 'mongoose';
 const movieSchema= new mongoose.Schema({
    MovieName:{
       type:String,
       required:true
    },
    Director:{
        type:String,
        required:true
    },
    Hero:{
        type:String,
        required:true
    },
    Heroine:{
        type:String,
        required:true
    },
    Genre:{
        type:String,
        required:true
    },
    ReleaseYear:{
        type:Number,
        required:true
    },
    Rating:{
        type:Number,
        required:true
    },
    Description:{
        type:String,
        required:true
    },
    MoviePoster:{
       type:String,
       required:true
    }

 })
  const Movie=mongoose.model("Movie",movieSchema);
export default Movie;