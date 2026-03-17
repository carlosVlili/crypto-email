import "dotenv/config";
import express from "express";
import { checkDbConnection } from "./config/client";
import ErrorMiddleware from "./middleware/error.middleware";
import { env } from "./models/env/env.schema";
import { registerRoutes } from "./route";

const app = express();
app.use(express.json());
checkDbConnection();

//calling routes
registerRoutes(app);

app.use(ErrorMiddleware.handleClientError);
app.use(ErrorMiddleware.handleServerError);
app.listen(env.PORT, () => {
	console.log(`Server is running on port ${env.PORT}`);
});
