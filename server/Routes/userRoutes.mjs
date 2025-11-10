import express from 'express'
import { signup } from '../Controllers/userController.mjs'

const myRoutes = express.Router()

myRoutes.post('/signup', signup)

export default myRoutes