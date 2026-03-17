import type { NextFunction, Request, Response } from "express";
import { sendEmailSchema } from "../models/resend/resend.schema";
import type ResendService from "../services/resend.service";

export default class ResendController {
	private resendService: ResendService;
	constructor(resendService: ResendService) {
		this.resendService = resendService;
		this.sendEmail = this.sendEmail.bind(this);
	}

	async sendEmail(
		req: Request,
		res: Response,
		next: NextFunction,
	): Promise<void> {
		try {
			const parsedBody = sendEmailSchema.parse(req.body);
			const email = await this.resendService.sendEmail(parsedBody);
			res.status(201).json(email);
		} catch (err: unknown) {
			next(err);
		}
	}
}
