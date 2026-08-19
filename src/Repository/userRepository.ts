import { AuthenticatedUser } from '../Model/user';

export interface User extends AuthenticatedUser {
	passwordHash: string;
}

export class UserRepository {
	private users: User[] = [];

	async findByEmail(email: string): Promise<User | null> {
		const user = this.users.find(u => u.email === email);
		return user || null;
	}

	async create(userData: User): Promise<User> {
		this.users.push(userData);
		return userData;
	}
}