export class Logger {
  info(message: string, metadata?: object) {
    console.log(
      JSON.stringify({
        level: "INFO",
        message,
        timestamp: new Date().toISOString(),
        ...(metadata ?? {}),
      })
    );
  }

  error(message: string, metadata?: object) {
    console.error(
      JSON.stringify({
        level: "ERROR",
        message,
        timestamp: new Date().toISOString(),
        ...(metadata ?? {}),
      })
    );
  }
}


