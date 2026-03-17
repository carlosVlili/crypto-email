import type { z } from "zod";
import type {
	alertResponseSchema,
	alertSchema,
	createAlertSchema,
	manyAlertsResponseSchema,
} from "./alert.schema";
export type AlertType = z.infer<typeof alertSchema>;
export type createAlertType = z.infer<typeof createAlertSchema>;
export type AlertResponseType = z.infer<typeof alertResponseSchema>;
export type MultiAlertsResponseType = z.infer<typeof manyAlertsResponseSchema>;
