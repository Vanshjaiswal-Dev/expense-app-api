const express = require('express')
const connectDB = require('./config/dbConfig')
require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 5000


// DB CONNECTION
connectDB()


// Body-Parser
app.use(express.json())
app.use(express.urlencoded())


app.get("/", (req, res) => {
    res.status(200).json({
        msg: "WELCOME TO EXPENSE API 1.0 "
    })
})


app.use("/api/transaction", require("./routes/transactionRoute"))


app.listen(PORT, () => {
    console.log(`SERVER IS RUNNING AT PORT : ${PORT}`)
})