import { Router } from "express";
import type ResendController from "../controllers/resend.controller";

export default class ResendRoute {
	private router: Router;
	private resendController: ResendController;

	constructor(resendController: ResendController) {
		this.router = Router();
		this.resendController = resendController;
	}

	getRoutes(): Router {
		this.router.post("/", this.resendController.sendEmail);
		return this.router;
	}
}
