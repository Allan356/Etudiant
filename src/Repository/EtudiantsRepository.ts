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

pool.connect()
    .then(() => console.log("Connexion réussie"))
    .catch((error) => console.error("Erreur :", error));

class EtudiantsRepository {

    findAll() {
        return pool.query("SELECT * FROM etudiants")
            .then(result => result.rows);
    }

    findById(id: number) {
        return pool.query(
            "SELECT * FROM etudiants WHERE id = $1",
            [id]
        ).then(result => result.rows[0]);
    }

    create(first_name: string, last_name: string, age: number) {
        return pool.query(
            "INSERT INTO etudiants (first_name,last_name,age) VALUES ($1,$2,$3) RETURNING *",
            [first_name,last_name,age]
        ).then(result => result.rows[0]);
    }

    update(id:number,first_name:string,last_name:string,age:number){
		return pool.query(
			"UPDATE etudiants SET first_name=$1,last_name=$2,age=$3 WHERE id=$4 RETURNING *",
			[first_name,last_name,age,id]
		).then(result=>result.rows[0]);
	}

	patch(id:number,first_name:string,last_name:string,age:number){
		return pool.query(
			`UPDATE etudiants SET first_name=COALESCE($1,first_name), last_name=COALESCE($2,last_name),age=COALESCE($3,age) WHERE id=$4 RETURNING *`,
			[first_name,last_name,age,id]
		).then(result=>result.rows[0]);
	}

    delete(id: number) {
        return pool.query(
            "DELETE FROM etudiants WHERE id = $1 RETURNING *",
            [id]
        ).then(result => result.rows[0]);
    }
}

export default EtudiantsRepository;