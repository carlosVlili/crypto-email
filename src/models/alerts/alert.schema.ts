import { z } from "zod";

export const alertSchema = z.object({
	id: z.number().int().positive(),
	name: z.string().min(1),
	treshold: z.coerce.number().positive(),
	direction: z.enum(["above", "below"]),
	email: z.string().email(),
	triggered: z.boolean().default(false),
	createdAt: z.date(),
});

export const createAlertSchema = z.object({
	name: z.string().min(1),
	treshold: z.coerce.number().positive(),
	direction: z.enum(["above", "below"]),
	email: z.string().email(),
	triggered: z.boolean().default(false),
});

export const alertResponseSchema = z.union([
	z.object({
		success: z.literal(true),
		data: alertSchema,
		message: z.string().optional(),
	}),
	z.object({
		success: z.literal(false),
		message: z.string(),
	}),
]);

export const manyAlertsResponseSchema = z.union([
	z.object({
		success: z.literal(true),
		data: z.array(alertSchema),
		message: z.string().optional(),
	}),
	z.object({
		success: z.literal(false),
		message: z.string(),
	}),
]);
