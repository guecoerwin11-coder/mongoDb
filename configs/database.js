const mongoose = require("mongoose");

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            tls: true,
            tlsAllowInvalidCertificates: true,
            serverSelectionTimeoutMS: 10000

        });
        console.log("MongoDB connected");
    } catch (err) {
        console.error('connection failde', err);
        process.exit(1);
    }
}

module.exports = connectDB;
