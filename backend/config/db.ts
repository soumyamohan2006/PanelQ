import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || "mongodb+srv://soumyamohan12106_db_user:mNtuOJ63ykLLSeJW@cluster0.v1vijqd.mongodb.net/panelQ?retryWrites=true&w=majority";
  
  if (!uri) {
    console.error('❌ MONGODB_URI is not defined in environment variables.');
    return;
  }

  try {
    console.log('⏳ Connecting to MongoDB Atlas...');
    const conn = await mongoose.connect(uri);
    console.log(`✅ MongoDB Connected Successfully: ${conn.connection.host}`);
  } catch (error: any) {
    console.error(`❌ MongoDB Connection Failed: ${error.message}`);
    console.log('💡 Tip: Ensure your IP address is whitelisted in MongoDB Atlas Network Access.');
  }
};

export default connectDB;
