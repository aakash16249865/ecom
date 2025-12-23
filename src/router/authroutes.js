import express from 'express';
import { signup } from '../controllers/authentication/signupcontroller.js';
import { adminLogin } from '../controllers/authentication/logincontroller.js';




const apiRouter =express.Router();
apiRouter.post('/apiRegister',signup);
apiRouter.post('/apiadmin',adminLogin);
export default apiRouter;