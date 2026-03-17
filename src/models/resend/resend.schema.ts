import { z } from "zod";

export const sendEmailSchema = z.object({
	subject: z.string().min(1),
	html: z.string().min(1),
});

export const sendEmailResponseSchema = z.object({
	success: z.boolean(),
	message: z.string().optional(),
	data: sendEmailSchema,
});
