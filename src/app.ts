import express from "express";
import helmet from "helmet";
import cors from "cors";
import compression from "compression";
import morgan from "morgan";

import apiApp from "./presentation/api/app";
import { correlationId } from "./presentation/middlewares/CorrelationId";

const app = express();

app.use(helmet());
app.use(cors());
app.use(compression());
app.use(morgan("dev"));
app.use(express.json());

// Ensure correlationId header is available even for /health.
app.use(correlationId);

app.use(apiApp);

app.get("/health", (req, res) => {
  res.json({
    success: true,
    correlationId: (req as any).correlationId,
    data: { message: "KYC AML Service Running" },
  });
});

export default app;

