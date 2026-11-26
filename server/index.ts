import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/jamendo/*", async (req, res) => {
  const path = req.params[0];
  const url = `https://api.jamendo.com/v3.0/${path}?client_id=${process.env.JAMENDO_CLIENT_ID}${req.url.includes("?") ? "&" + req.url.split("?")[1] : ""}`;
  const r = await fetch(url);
  res.status(r.status).send(await r.text());
});

app.listen(3001, () => console.log("proxy on 3001"));
