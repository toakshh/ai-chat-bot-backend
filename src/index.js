import express from "express"
import cors from 'cors'
import bodyParser from "body-parser"
import morgan from "morgan"
import chatRoute from "./routes/chatRoute.js"
// import adminRoute from "./routes/adminRoute.js"

const app = express()

app.use(cors())
app.use(morgan("dev"))
app.use(bodyParser.json())

app.get("/", (req, res) => {
    res.send("AI chatbot API is running...")
})

app.use("/api/chat", chatRoute)
// app.use('/api/admin', adminRoute)

export default app