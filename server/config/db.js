import mongoose from "mongoose";


//function to conect to mongodb database
const connectDB = async () => {

    mongoose.connection.on('connected',() => console.log('database conncted'))
    await mongoose.connect(`${process.env.MONGODB_URI}/job-portal`)
}
export default connectDB