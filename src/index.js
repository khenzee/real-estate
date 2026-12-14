import app from "./app.js"
import dotenv from "dotenv"
import connectDB from "./config/database.js"


const PORT = process.env.PORT ||8001
dotenv.config({path: "./.env"})
console.log(PORT)



const startServer = () => {
    app.listen(PORT, ()=>{
        const running = `App running at http://localhost:${PORT}`
        console.log(running)
    })
}

const server = async () =>{
    try {
       await connectDB()
    } catch (error) {
         console.log(
           "database connection error \n",
           error ? error.message : error,
         );
    } finally{
        startServer()
    }
}

server()