import { z } from "zod";

export const envSchema = z.object({
	PORT: z.coerce.number().default(3000),
	DB_HOST: z.string().default("localhost"),
	DB_PORT: z.coerce.number().default(5432),
	DB_USER: z.string().default("postgres"),
	DB_PASSWORD: z.string().default("postgres-pw"),
	DB_NAME: z.string().default("crypto_email_db"),
	RESEND_API_KEY: z.string().optional(),
	NODE_ENV: z.enum(["development", "production"]).default("development"),
	FROM_EMAIL: z.string().email(),
	TO_EMAIL: z.string().email(),
});

export type envType = z.infer<typeof envSchema>;
export const validateEnv = (env: unknown) => {
	const result = envSchema.safeParse(env);
	if (!result.success) {
		console.error("Invalid envs variables", result.error.flatten().fieldErrors);
		process.exit(1);
	}
	return result.data;
};
export const env = validateEnv(process.env);

export const DATABASE_URL = `postgresql://${env.DB_USER}:${env.DB_PASSWORD}@${env.DB_HOST}:${env.DB_PORT}/${env.DB_NAME}`;
