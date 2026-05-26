import express from 'express'
import {handleError} from "./middleware/error.middleware.js"
import authRoutes from "./routes/auth.routes.js"
import chatRouter from './routes/chat.routes.js'
import cookieParser from "cookie-parser"
import cors from "cors"
import morgan from "morgan"
const app = express()

app.use(morgan("dev"))
app.use(express.json())
app.use(cookieParser())
app.use(cors({
  origin: "http://localhost:5174",
  credentials: true
}))
app.use("/api/auth",authRoutes)
app.use("/api/chat",chatRouter)

import path from 'path'
import { fileURLToPath } from "url";



// ✅ __dirname create for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Static folder serve
app.use(express.static(path.join(__dirname, "..", "public")));

// ✅ React routing fix
app.get("/{*path}", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "index.html"));
});


app.use(handleError)

export default app;