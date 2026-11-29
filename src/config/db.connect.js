import mongoose from "mongoose";
import { Env } from "./env.config.js";

async function connectDb() {

    mongoose.connection.on("disconnected", () => {
        console.log("MangoDB disconnected!!");
    });

    mongoose.connection.on("connected", () => {
        console.log("MangoDB connected!!");
    })

    await mongoose.connect(Env.dbConnectionString);
    console.log("Database connected successfully!!");

}

export default connectDb;