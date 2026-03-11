import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
  // Using the URI you provided as the default to get you connected immediately
  const uri = process.env.MONGODB_URI || "mongodb+srv://soumyamohan12106_db_user:mNtuOJ63ykLLSeJW@cluster0.v1vijqd.mongodb.net/panelQ?retryWrites=true&w=majority";
  
  if (!uri) {
    console.warn('⚠️ MONGODB_URI is not defined. Backend features will not work.');
    return;
  }

  try {
    console.log('⏳ Attempting to connect to MongoDB...');
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error: any) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.error('👉 Troubleshooting Checklist:');
    console.error('   1. Is 0.0.0.0/0 added to Network Access in Atlas?');
    console.error('   2. Is the password in your connection string correct?');
    
    if (process.env.NODE_ENV === 'production') {
      process.exit(1);
    }
  }
};

export default connectDB;
