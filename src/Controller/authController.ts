import { Request, Response, Express } from 'express';
import { AuthService } from '../Service/authService';
 
class AuthController {
    private authService: AuthService;
 
    constructor(app: Express) {
        this.authService = new AuthService();
        this.setupRoutes(app);
    }
 
    private setupRoutes(app: Express): void {
        app.post('/register', (req, res) => this.register(req, res));
        app.post('/login', (req, res) => this.login(req, res));
    }
 
    private async register(req: Request, res: Response) {
        try {
            const { email, password, role } = req.body;
            const user = await this.authService.register(email, password, role);
            res.status(201).json(user);
        } catch (error) {
            this.handleError(error, res);
        }
    }
 
    private async login(req: Request, res: Response) {
        try {
            const { email, password } = req.body;
            const result = await this.authService.login(email, password);
            res.status(200).json(result);
        } catch (error) {
            this.handleError(error, res);
        }
    }
 
    private handleError(error: unknown, res: Response): void {
        const message = error instanceof Error ? error.message : 'Erreur serveur';
        console.error(error);
 
        if (message.includes('not found')) {
            res.status(404).json({ message });
        } else if (
            message.includes('already exists') ||
            message.includes('required') ||
            message.includes('Invalid')
        ) {
            res.status(400).json({ message });
        } else {
            res.status(500).json({ message: 'Erreur serveur' });
        }
    }
}

export default AuthController;