import express from "express";
import helmet from "helmet";
import cors from "cors";
import compression from "compression";
import morgan from "morgan";

const app = express();

app.use(helmet());

app.use(cors());

app.use(compression());

app.use(morgan("dev"));

app.use(express.json());

app.get("/health", (_, res) => {
  res.json({
    success: true,
    message: "KYC AML Service Running",
  });
});

export default app;
