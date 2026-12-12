import 'dotenv/config';
import app from "./app.js";

const port = process.env.PORT;

function startServer () {
    app.listen(port,function(){
        console.log(`server is running at http://localhost:${port}`);
    })
}

startServer();