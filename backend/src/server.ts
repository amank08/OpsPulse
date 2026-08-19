import express, { type Express, type Request, type Response } from "express";

const app: Express = express();

app.get("/incidents", (req: Request, res: Response) => {
  res.send("incidents");
});

app.listen(3001);
