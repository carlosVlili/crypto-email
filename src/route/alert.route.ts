import { Router } from "express";
import type AlertsController from "../controllers/alerts.controller";

export default class AlertRoute {
	private router: Router;
	private alertController: AlertsController;

	constructor(alertController: AlertsController) {
		this.router = Router();
		this.alertController = alertController;
	}

	getRoutes(): Router {
		this.router.post("/", this.alertController.createAlert);
		this.router.get("/", this.alertController.getAlerts);
		return this.router;
	}
}
