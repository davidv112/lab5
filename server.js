// Import the Express module
const express = require('express');
// Create an Express application
const app = express();
// Define the port the server will run on
const port = 3000;
// Import the built-in path module
const path = require('path');
// Import body-parser to handle POST request data
const bodyParser = require('body-parser');

// Middleware to parse URL-encoded data from POST requests
app.use(bodyParser.urlencoded({ extended: true }));

// Root route - responds with a simple message
app.get('/', (req, res) => {
    res.send('Welcome to Data Respresentation & Querying');
})

// Route to serve the index.html file
app.get('/index', (req, res)=> {
    res.sendFile(__dirname + "/index.html");
})

// Simple route that responds with text
app.get('/whatever',(req, res)=>{
    res.send("Hello from whatever");
})

// API route returning a JSON object with a list of movies
app.get('/api/movies', (req, res) => {
    const movies = [
        {
            "Title": "Avengers: Infinity War",
            "Year": "2018",
            "imdbID": "tt4154756",
            "Type": "movie",
            "Poster": "https://example.com/poster1.jpg"
        },
        {
            "Title": "Captain America: Civil War",
            "Year": "2016",
            "imdbID": "tt3498820",
            "Type": "movie",
            "Poster": "https://example.com/poster2.jpg"
        },
        {
            "Title": "World War Z",
            "Year": "2013",
            "imdbID": "tt0816711",
            "Type": "movie",
            "Poster": "https://example.com/poster3.jpg"
        }
    ];
    // Send movies data as JSON with key 'mymovies'
    res.json({ mymovies: movies });
});

// Route that uses route parameters from the URL
app.get('/name/:myname/:mysname', (req, res)=>{
    const lname = req.params.myname; // Capture first route parameter
    console.log(lname); // Log it to the console
    // Send a personalized greeting
    res.send("Hello " + req.params.myname + " " + req.params.mysname);
})

// Route that handles query parameters (?firstname=...&lastname=...)
app.get('/myname',(req, res)=>{
    res.send("Hello " + req.query.firstname + " " + req.query.lastname);
})

// Route to handle POST requests and access form data
app.post('/myname', (req, res)=>{
    res.send("Hi " + req.body.firstname + " " + req.body.lastname);
})

// Start the server and log the running URL to the console
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
