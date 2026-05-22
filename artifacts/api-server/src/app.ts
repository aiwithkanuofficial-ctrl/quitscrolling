import compression from "compression";
import cors from "cors";
import express, { type Express } from "express";
import helmet from "helmet";
import pinoHttp from "pino-http";

import { logger } from "./lib/logger";
import { errorHandler } from "./middlewares/errorHandler";
import { defaultLimiter } from "./middlewares/rateLimit";
import { requestTimeout } from "./middlewares/timeout";
import router from "./routes";

const app: Express = express();

app.set("trust proxy", 1);

app.use(helmet({ contentSecurityPolicy: false }));
app.use(compression());
app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(requestTimeout(8_000));
app.use(defaultLimiter);

app.use("/api", router);

app.use(errorHandler);

export default app;
