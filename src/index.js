import express from 'express';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import '@dotenvx/dotenvx/config';
import connectDB from './dbConnect/dbConnection.js';
import { app } from './app.js';

connectDB().then(() => {
    app.listen(process.env.PORT || 8000 , () =>{
        console.log(`Server is running at port ${process.env.PORT}`);
    })
}).catch((err) => {
    console.log("mongoDB connection failed or something went wrong!!!",err);
})




// const port = 3000

// const app = express()

// app.post("/api/v1/signup", () => {})
// app.post("/api/v1/signin", () => {})
// app.post("/api/v1/content", () => {})
// app.get("/api/v1/content", () => {})
// app.delete("/api/v1/signup", () => {})
// app.post("/api/v1/brain/share", () => {})
// app.post(" /api/v1/brain/:shareLink", () => {})

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })
