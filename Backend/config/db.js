import mongoose from "mongoose";

const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGODB_URL, {
            tls: true,
            tlsAllowInvalidCertificates: true // 👈 Allows connection even if your router interferes with the SSL certificate
        });
        console.log("db connected");
    }catch(err){
        console.log("db Error", err);
    }
}

export default connectDB;