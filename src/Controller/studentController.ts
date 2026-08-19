import { Express, Request, Response } from 'express';
import  studentService  from '../Service/studentService';
import { authenticateToken, authorizeRole } from '../Security/authMiddleware'; 

const service = new studentService();

export const studentController = (app: Express) => {

  app.get('/Students', async (req: Request, res: Response) => {
    const list = await service.getAll();
    res.status(200).json(list);
  });

   app.get('/Students/:id',authenticateToken, async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const student = await service.getById(id);
    res.status(200).json(student);
  });

  app.post('/Students',authenticateToken,authorizeRole('ADMIN'), async (req: Request, res: Response) => {
    const firstName = req.body.firtName;
    const lastName = req.body.lastName;
    const age = req.body.age;

    const newStudent = await service.create(firstName,lastName, age);
    res.status(201).json(newStudent);
  });

  app.put('/Students/:id',authenticateToken,authorizeRole('ADMIN'), async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const firstName = req.body.firtName;
    const lastName = req.body.lastName;
    const age = req.body.age;

    const updateStudent = await service.update(id, firstName,lastName, age);
    res.status(200).json(updateStudent);
  });

  app.patch('/Students/:id',authenticateToken,authorizeRole('ADMIN'), async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const firstName = req.body.firtName;
    const lastName = req.body.lastName
    const age = req.body.age;

    const updatedStudent = await service.update(id, firstName,lastName, age);
    res.status(200).json(updatedStudent);
  });

  app.delete('/Students/:id', authenticateToken,authorizeRole('ADMIN'),async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    await service.delete(id);

    res.status(200).json({ message: "student deleted" });
  });
}