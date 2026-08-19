import express, { Express } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { studentController } from './Controller/studentController';
import   AuthController  from './Controller/authController';
dotenv.config();
 
const app: Express = express();
app.use(cors());
app.use(express.json());

studentController(app);
new AuthController(app);

 
const PORT = process.env.PORT || 3000;
 
app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});