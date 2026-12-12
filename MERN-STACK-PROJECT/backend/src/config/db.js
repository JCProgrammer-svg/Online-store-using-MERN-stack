import mongoose from "mongoose";

class DBconnection {
    async connect  () {
        try {
            await mongoose.connect(process.env.MONGO_URL);
            console.log(`DB CONNECTED SUCCESSFULLY`)
        } catch (error) {
            console.log(error.message);
            console.log(`DB Connection Failed`);
        }
    }
}

export default new DBconnection();