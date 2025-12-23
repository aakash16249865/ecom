import express from 'express'
import apiRouter from './authroutes.js';

const router = express.Router()

router.use('/api',apiRouter)

export default router;