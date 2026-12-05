import mongoose from 'mongoose'

const connectDB = async ()=>{
  try{
    //console.log(process.env.MONGODB_URI);
    const connection = await mongoose.connect(
      process.env.MONGODB_URI
    );
    
    console.log(`MongoDB connected: ${connection.connection.host}`);
    
  }catch(error){
    console.log(`MongoDB connection failed!:`, error.message);
    // stops the entire application if the database connection fails.
    process.exit(1)
  }
}

export default connectDB