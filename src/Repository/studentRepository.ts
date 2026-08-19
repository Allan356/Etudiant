import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

export const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

export class studentRepository {
    async getAll() {
        const result = await pool.query('SELECT * FROM etudiants');
        return result.rows;
    }
 
    async getById(id: number) {
        const result = await pool.query(
            'SELECT * FROM etudiants WHERE id = $1',
            [id]
        );
        return result.rows[0];
    }
 
    async create(firstName: string, lastName: string, age: number) {
        const result = await pool.query(
            'INSERT INTO etudiants (first_name, last_name, age) VALUES ($1, $2, $3) RETURNING *',
            [firstName, lastName, age]
        );
        return result.rows[0];
    }
 
    async update(id: number, firstName: string, lastName: string, age: number) {
        const result = await pool.query(
            'UPDATE etudiants SET first_name = $1, last_name = $2, age = $3 WHERE id = $4 RETURNING *',
            [firstName, lastName, age, id]
        );
        return result.rows[0];
    }
 
    async patch(id: number, firstName?: string, lastName?: string, age?: number) {
        const result = await pool.query(
            `UPDATE etudiants
             SET first_name = COALESCE($1, first_name),
                 last_name = COALESCE($2, last_name),
                 age = COALESCE($3, age)
             WHERE id = $4
             RETURNING *`,
            [firstName ?? null, lastName ?? null, age ?? null, id]
        );
        return result.rows[0];
    }
 
    async delete(id: number) {
        const result = await pool.query(
            'DELETE FROM etudiants WHERE id = $1 RETURNING *',
            [id]
        );
        return result.rows[0];
    }
}

export default studentRepository;
