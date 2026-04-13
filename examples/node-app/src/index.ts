import express, { type Express } from "express";

export function createApp(): Express {
  const app = express();

  app.get("/", (_request, response) => {
    response.json({ message: "Hello from Express" });
  });

  return app;
}

if (process.env.NODE_ENV !== "test") {
  const app = createApp();
  const port = Number(process.env.PORT ?? 3000);

  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

