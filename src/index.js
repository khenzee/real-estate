import app from "./app.js"
import dotenv from "dotenv"


const PORT = process.env.PORT ||8001
dotenv.config({path: "./.env"})
console.log(PORT)

app.listen(PORT, ()=>{
        const running = `App running at http://localhost:${PORT}`
        console.log(running)
    })

const startServer = () => {
    
}
startServer()