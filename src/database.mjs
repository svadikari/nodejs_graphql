import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config();

let db;

export const connectDB = async () => {
    if (process.env.NODE_ENV !== 'test') {
        try {
            db = await mongoose.connect(process.env.DB_URI, {})
            mongoose.set('debug', true);
        } catch (error) {
            console.log("Failed to connect database!", error);
        }
    }
}

export default db;
