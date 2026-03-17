import type { NextFunction, Request, Response } from "express";
import { createAlertSchema } from "../models/alerts/alert.schema";
import type AlertService from "../services/alert.service";
export default class AlertsController {
    private alertService: AlertService;

    constructor(alertService: AlertService) {
        this.alertService = alertService;
        this.createAlert = this.createAlert.bind(this);
        this.getAlerts = this.getAlerts.bind(this);
    }

    async createAlert(
        req: Request,
        res: Response,
        next: NextFunction,
    ): Promise<void> {
        try {
            const parsedBody = createAlertSchema.parse(req.body);
            const alert = await this.alertService.createAlert(parsedBody);
            res.status(201).json(alert);
        } catch (err: unknown) {
            next(err);
        }
    }

    async getAlerts(
        req: Request,
        res: Response,
        next: NextFunction,
    ): Promise<void> {
        try {
            const alerts = await this.alertService.getAlerts();
            res.status(200).json(alerts);
        } catch (err: unknown) {
            next(err);
        }
    }
}
