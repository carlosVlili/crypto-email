import type { NextFunction, Response } from "express";
import { ZodError } from "zod";

export default class ErrorMiddleware {
	static handleClientError(
		err: unknown,
		res: Response,
		next: NextFunction,
	): void {
		if (err instanceof ZodError) {
			res.status(400).json({
				success: false,
				message: "Invalid request body",
				errors: err.flatten().fieldErrors,
			});
			return;
		}

		next(err);
	}

	static handleServerError(
		err: unknown,
		res: Response,
		next: NextFunction,
	): void {
		console.error("Unhandled error:", err);

		if (res.headersSent) {
			next(err);
			return;
		}

		res.status(500).json({
			success: false,
			message: "Internal server error",
		});
	}
}
