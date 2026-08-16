import {Request,Response,NextFunction} from "express";
import jwt from "jsonwebtoken";

const EtudiantsAuth = (req: Request, res: Response,next:NextFunction) => {

	const authorization=req.headers.authorization;
	if(!authorization){
		return res.status(403).json({
			message:"Accès interdit"
		});
	}

	try{
		jwt.verify(authorization.split("")[1],"secret");
		next();
	}catch(error){
		res.status(403).json({
			message:"Token invalide"
		});
	}
};

export default EtudiantsAuth;