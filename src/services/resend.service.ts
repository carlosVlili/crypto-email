import type { Resend } from "resend";
import { env } from "../models/env/env.schema";
import type { SendEmailType } from "../models/resend/resend.type";
export default class ResendService {
	private resend: Resend;
	constructor(resend: Resend) {
		this.resend = resend;
	}
	async sendEmail(email: SendEmailType) {
		try {
			const { html, subject } = email;
			const data = await this.resend.emails.send({
				from: env.FROM_EMAIL,
				to: env.TO_EMAIL,
				subject,
				html,
			});
			return data;
		} catch (err: unknown) {
			console.error("Error sending email", err);
			throw err;
		}
	}
}
