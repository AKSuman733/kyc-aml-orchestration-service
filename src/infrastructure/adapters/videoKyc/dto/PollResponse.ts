export interface PollResponse {
  status: "CREATED" | "STARTED" | "PROCESSING" | "COMPLETED" | "FAILED";
}
