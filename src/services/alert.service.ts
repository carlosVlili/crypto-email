import type { pool } from "../config/client";
import type {
	AlertResponseType,
	AlertType,
	createAlertType,
	MultiAlertsResponseType,
} from "../models/alerts/alert.type";

/** Row shape returned by Postgres (snake_case columns) */
interface AlertRow {
	id: number;
	name: string;
	treshold: string | number;
	direction: string;
	email: string;
	triggered: boolean;
	created_at: Date | string;
}

export default class AlertService {
	private db: typeof pool;

	constructor(db: typeof pool) {
		this.db = db;
	}

	private mapRowToAlert(row: AlertRow): AlertType {
		return {
			id: row.id,
			name: row.name,
			treshold: Number(row.treshold),
			direction: row.direction as "above" | "below",
			email: row.email,
			triggered: row.triggered ?? false,
			createdAt:
				row.created_at instanceof Date
					? row.created_at
					: new Date(row.created_at),
		};
	}

	async createAlert(alert: createAlertType): Promise<AlertResponseType> {
		const { name, treshold, direction, email, triggered } = alert;

		const query = `
      INSERT INTO alerts (name, treshold, email, direction, triggered)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;

		const values = [name, treshold, email, direction, triggered];
		const result = await this.db.query(query, values);

		return {
			success: true,
			data: this.mapRowToAlert(result.rows[0]),
			message: "Alert created successfully",
		};
	}

	async getAlerts(): Promise<MultiAlertsResponseType> {
		const query = `SELECT * FROM alerts`;
		const result = await this.db.query(query);

		return {
			success: true,
			data: result.rows.map((row) => this.mapRowToAlert(row)),
			message: "Alerts retrieved successfully",
		};
	}
}
