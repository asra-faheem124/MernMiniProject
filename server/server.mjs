import express from 'express'
import cors from 'cors'
import {main} from './Connection/connection.mjs'
import myRoutes from './Routes/userRoutes.mjs'
const app = express()
const port = 3000

app.use(express.json())
app.use(cors())

app.use('/project', myRoutes)

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
