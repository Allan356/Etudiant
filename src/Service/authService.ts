import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { AuthenticatedUser, Role } from '../Model/user';
import { UserRepository } from '../Repository/userRepository';
import dotenv from 'dotenv';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

export class AuthService {
	private userRepository = new UserRepository();

	async register(email: string, pass: string, role: Role | string): Promise<AuthenticatedUser> {
		if (!email || !pass || !role) throw new Error('Tous les champs sont requis');
		if (await this.userRepository.findByEmail(email)) throw new Error('L\'email existe déjà');

		const passwordHash = await this.hashPassword(pass);
		const { passwordHash: _, ...user } = await this.userRepository.create({
			id: crypto.randomUUID(),
			email,
			passwordHash,
			role: role as Role
		});

		return user;
	}

	async login(email: string, pass: string): Promise<{ token: string; user: AuthenticatedUser }> {
		const user = await this.userRepository.findByEmail(email);
		if (!user || !(await this.comparePassword(pass, user.passwordHash))) {
			throw new Error('Identifiants invalides');
		}

		const { passwordHash, ...userData } = user;
		return { token: this.generateToken(userData), user: userData };
	}

	generateToken(user: AuthenticatedUser): string {
		return jwt.sign(
			{ id: user.id, email: user.email, role: user.role },
			JWT_SECRET!,
			{ expiresIn: '2h' }
		);
	}

	async hashPassword(password: string): Promise<string> {
		return await bcrypt.hash(password, 10);
	}

	async comparePassword(password: string, hash: string): Promise<boolean> {
		return await bcrypt.compare(password, hash);
	}
}