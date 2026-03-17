import { createAlertsTable } from "../models/alerts/alert.table";
import { pool } from "./client";

async function initDb(): Promise<undefined> {
    try {
        await pool.query(createAlertsTable);
        console.log("Tables initialized");
        process.exit(0);
    } catch (err: unknown) {
        console.error("Error initializing db", err);
        process.exit(1);
    }
}
initDb();
