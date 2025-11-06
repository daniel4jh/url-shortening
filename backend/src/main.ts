import express from "express";
import cors from "cors";
import helmet from "helmet";
import pinoHttp from "pino-http";
import { InMemoryUrlRepo } from "./infrastructure/persistence/InMemoryUrlRepo";
import { CryptoIdGenerator } from "./infrastructure/id/CryptoIdGenerator";
import { ShortenUrl } from "./application/ShortenUrl";
import { ResolveUrl } from "./application/ResolveUrl";
import { UrlController } from "./infrastructure/web/controllers/UrlController";
import { env } from "./config/env";

const app = express();
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" }));
app.use(helmet());
app.use(pinoHttp());

const repo = new InMemoryUrlRepo();
const idGen = new CryptoIdGenerator();
const shorten = new ShortenUrl(repo, idGen);
const resolve = new ResolveUrl(repo);
const controller = new UrlController(shorten, resolve, env.BASE_URL);

app.post("/api/shorten", controller.postShorten);
app.get("/:id", controller.getResolve);

app.listen(env.PORT, () => console.log(`Backend running at ${env.BASE_URL}`));
