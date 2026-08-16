import {Request,Response,NextFunction} from "express";
import jwt from "jsonwebtoken";

const secret=process.env.JWT_SECRET||"secret";
const EtudiantsAuth = (req: Request, res: Response,next:NextFunction) => {

	const authorization=req.headers.authorization;
	if(!authorization){
		return res.status(403).json({
			message:"Accès interdit"
		});
	}

	const token=authorization.split(" ")[1];
	try{
		jwt.verify(token,secret);
		next();
	}catch(error){
		res.status(403).json({
			message:"Token invalide"
		});
	}
};

export default EtudiantsAuth;