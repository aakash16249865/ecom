import express from 'express'

import router from './router/index.js'

import cors from 'cors';



const app = express()
app.use(express.json());

const port = 5000;
app.use(cors({origin: '*'}));


app.use('/', router)

app.get('/',(req, res)=>{
    res.send("Backend is connected and working")
}) 

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
export default app
