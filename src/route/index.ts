import type { Express, Response } from "express";
import { Resend } from "resend";
import { pool } from "../config/client";
import AlertsController from "../controllers/alerts.controller";
import ResendController from "../controllers/resend.controller";
import { env } from "../models/env/env.schema";
import AlertService from "../services/alert.service";
import ResendService from "../services/resend.service";
import AlertRoute from "./alert.route";
import ResendRoute from "./resend.route";
export function registerRoutes(app: Express): void {
	app.get("/", (res: Response) => {
		res.send("Hello world");
	});
	const alertService = new AlertService(pool);
	const alertController = new AlertsController(alertService);
	const alertRoute = new AlertRoute(alertController);
	app.use("/alerts", alertRoute.getRoutes());

	const resendService = new ResendService(new Resend(env.RESEND_API_KEY));
	const resendController = new ResendController(resendService);
	const resendRoute = new ResendRoute(resendController);
	app.use("/resend", resendRoute.getRoutes());
}
