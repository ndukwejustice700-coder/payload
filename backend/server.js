const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const User = require("./models/User")

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// 🔥 TEST ROUTE (always check this first)
app.get("/", (req, res) => {
   res.send("Backend is working")
})

// 🔥 Show that file is running immediately
console.log("🔥 server.js is running...")

// 🔥 MongoDB connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
   console.log("✅ MongoDB Connected")

   // Start server ONLY after DB connects
   const PORT = process.env.PORT || 5000

   app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`)
   })

})
.catch((err) => {
   console.log("❌ MongoDB Connection Error:")
   console.log(err)
})

// 🔥 Signup route
app.post("/signup", async (req, res) => {
   try {
      const { name, email, password } = req.body

      const user = new User({
         name,
         email,
         password
      })

      await user.save()

      res.json({
         message: "Signup Successful"
      })

   } catch (error) {
      console.log("❌ Signup Error:", error)

      res.status(500).json({
         message: "Server Error"
      })
   }
})