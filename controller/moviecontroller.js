import Movie from '../models/movie.js';
//post movie
const addMovies= async (req, res) => {
    try {
        const { MovieName, Director, Hero, Heroine, Genre, ReleaseYear, Rating, Description,MoviePoster } = req.body;
        if (!MovieName || !Director || !Hero || !Heroine || !Genre || !ReleaseYear || !Rating || !Description || !MoviePoster ) {
            return res.status(400).json({
                message: "All Fields are required..."
            })
        }
        const movie = new Movie(req.body);
        await movie.save();
        res.status(200).json({
            message: "Movie Added successfully."
        })
    } catch (error) {
        res.status(401).json({
            message: error.message
        })
    }
};

//get a movie
const getMovies= async (req, res) => {
    try {
        const movie = await Movie.find();
        res.status(200).json({
            message: "All Movies fetched successfully",
            movies: movie
        })
    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    }
};

//to view a single selected movie
const getSingleMovies= async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (!movie) {
            return res.status(404).json({
                message: "Movie not found"
            });
        }
        res.status(400).json({
            message: "movie fetched successfully",
            movie: movie
        })

    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    }
}

//to update a selected movie
const updateMovie= async (req, res) => {
    try {
        const movie = await Movie.findByIdAndUpdate(
            req.params.id,
            req.body
        )
        if (!movie) {
            return res.status(400).json({
                message: "Movie not found"
            });
        }
        res.status(200).json({
            message:"Movie added successfully",
            Movie:movie
        })

    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    }
};

//delete a movie

const deleteMovie= async(req,res)=>{
    try{
     const movie=await Movie.findByIdAndDelete(req.params.id);
     if(!movie){
        return res.status(400).json({
            message:"Movie with this id is not found"
        })
     }
     res.status(200).json({
        message:"Movie deleted successfully",
        Movie:movie
     })
    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}

export  {addMovies,getMovies,getSingleMovies,updateMovie,deleteMovie};

