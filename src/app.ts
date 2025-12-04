import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import "express-async-errors";
import setupSwagger from "./swagger";
import { router } from "./routes/routes";
import { errorHandler } from "./middlewares/errorHandler";
import cookieParser from "cookie-parser";

export function createApp() {
  const app = express();
  app.use(helmet());
  app.use(cors());
  app.use(morgan("dev"));
  app.use(express.json());
  app.use(cookieParser());
  setupSwagger(app);

  app.use(router);

  app.use(errorHandler);

  return app;
}
