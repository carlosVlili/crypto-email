import { Pool } from "pg";
import { DATABASE_URL } from "../models/env/env.schema";

export const pool = new Pool({
	connectionString: DATABASE_URL,
	max: 3,
});
/**
 * Verifies that the app can establish a connection to the db
 *
 * @returns {Promise<void>} Resolves if the connection is successfuly
 * @throws {undefined} will throw an error if connection fails and exit the process
 */
export async function checkDbConnection(): Promise<undefined> {
	try {
		const client = await pool.connect();
		console.log("Connected to the db");
		client.release();
	} catch (err: unknown) {
		console.error("Error connecting to the db", err);
		throw err;
	}
}
