import dotenv from 'dotenv'
dotenv.config()
import express from 'express'
import cors from 'cors'
import userRouter from './userRouter.js'
import ngoRouter from './ngoRouter.js'

const app = express()
app.use(cors({
    origin: '*'
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static('./uploads'))

app.use('/api/user', userRouter)
app.use('/api/ngo', ngoRouter)

app.use((req, res) => {
    res.status(500).json({
        error: "No such route"
    })
})

app.use((err, req, res, next) => {
    if (err) {
        console.error(err)
        res.status(500).json({
            error: "Something went wrong"
        })
    } else {
        next()
    }
})

const port = process.env.PORT || 5000
app.listen(port, () => {
    console.log(`listening on port ${port}`)
})
