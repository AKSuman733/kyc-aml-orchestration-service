import express from "express";

import { correlationId } from "../middlewares/CorrelationId";
import { verificationRouter } from "../routes/verification.routes";
import { documentRouter } from "../routes/document.routes";
import { workflowRouter } from "../routes/workflow.routes";
import { amlRouter } from "../routes/aml.routes";
import { riskRouter } from "../routes/risk.routes";
import { complianceRouter } from "../routes/compliance.routes";
import { requestLogger } from "./middleware/requestLogger";
import { errorHandler } from "./middleware/errorHandler";


const apiApp = express();

apiApp.use(express.json());
apiApp.use(correlationId);
apiApp.use(requestLogger);

apiApp.use("/api/v1/verifications", verificationRouter);
apiApp.use("/api/v1/documents", documentRouter);
apiApp.use("/api/v1/workflows", workflowRouter);
apiApp.use("/api/v1/aml", amlRouter);
apiApp.use("/api/v1/risk", riskRouter);
apiApp.use("/api/v1/compliance", complianceRouter);

apiApp.use(errorHandler);


export default apiApp;
