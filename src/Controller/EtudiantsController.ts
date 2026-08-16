import express, { type Request,type Response,type Express, } from 'express';
import dotenv from 'dotenv';
import EtudiantService from '../Service/EtudiantService';
import jwt from "jsonwebtoken";
import EtudiantAuth from "../Auth/EtudiantAuth";



dotenv.config();

const app :Express = express();
app.use(express.json());
const PORT = process.env.PORT || 3000 ;

const service = new EtudiantService();

app.get("/etudiants",EtudiantAuth, (req: Request, res: Response) => {
    service.findAll()
        .then(result => {
            res.status(200).json(result);
        })
        .catch(error => {
            console.error(error);
            res.status(500).json({
                message: "Erreur serveur"
            });
        });
});

app.get("/etudiants/:id",EtudiantAuth,  (req: Request, res: Response) => {
    const id = Number(req.params.id);

    service.findById(id)
        .then(result => {
            res.status(200).json(result);
        })
        .catch(error => {
            console.error(error);
            res.status(500).json({
                message: "Erreur serveur"
            });
        });

});

app.post("/etudiants",EtudiantAuth, (req: Request, res: Response) => {
    const { first_name, last_name, age } = req.body;

    service.create(first_name,last_name,age)
        .then(result => {
            res.status(200).json(result);
        })
        .catch(error => {
            console.error(error);
            res.status(500).json({
                message: "Erreur serveur"
            });
        });
});

app.put("/etudiants/:id", EtudiantAuth, (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const { first_name, last_name, age } = req.body;

    service.update(id,first_name,last_name,age)
        .then(result => {
            res.status(200).json(result);
        })
        .catch(error => {
            console.error(error);
            res.status(500).json({
                message:"Erreur serveur"
            });
        });;

});

app.patch("/etudiants/:id",EtudiantAuth, (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const { first_name, last_name, age } = req.body;

    service.patch(id,first_name,last_name,age)
        .then(result => {
            res.status(200).json(result);
        })
        .catch(error => {
            console.error(error);
            res.status(500).json({
                message:"Erreur serveur"
            });
        })
    });

app.delete("/etudiants/:id",EtudiantAuth, (req: Request, res: Response) => {
    const id = Number(req.params.id);

    service.delete(id)
        .then(result => {
            res.status(200).json({
                message: "Étudiant supprimé",
                etudiant: result
            });
        })
        .catch(error => {
            console.error(error);
            res.status(500).json({
                message: "Erreur serveur"
            });
        });
})

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
})

app.post ("/login",(req:Request,res:Response) => {
	const username=req.body.username;
	const password=req.body.password;
	if (username === "Jean" && password === "1234"){
		const token = jwt.sign({username},"secret");
		res.json({token:token});
	} else {
		res.status(403).json({message: "Accès interdit"});
	}
});
