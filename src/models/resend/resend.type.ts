import type { z } from "zod";
import type { sendEmailResponseSchema, sendEmailSchema } from "./resend.schema";

export type SendEmailType = z.infer<typeof sendEmailSchema>;
export type SendEmailResponseType = z.infer<typeof sendEmailResponseSchema>;
