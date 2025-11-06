import { Request, Response } from "express";
import { ShortenUrl } from "../../../application/ShortenUrl";
import { ResolveUrl } from "../../../application/ResolveUrl";
import { shortenBody } from "../validators/urlSchemas";

type ResolveRequest = Request<{ id: string }>;

export class UrlController {
    constructor(
        private readonly shorten: ShortenUrl,
        private readonly resolve: ResolveUrl,
        private readonly baseUrl: string
    ) { }

    postShorten = async (req: Request, res: Response) => {
        const parsed = shortenBody.safeParse(req.body);
        if (!parsed.success) return res.status(400).json({ errors: parsed.error.flatten() });

        const { url, expiryDays } = parsed.data;
        const expiry = expiryDays ? new Date(Date.now() + expiryDays * 86400_000) : null;

        try {
            const result = await this.shorten.execute({ target: url, expiry });
            res.status(201).json({
                id: result.id,
                shortUrl: `${this.baseUrl}/${result.id}`,
                target: result.target,
                expiry: result.expiry
            });
        } catch {
            res.status(500).json({ message: "Unable to shorten" });
        }
    };

    getResolve = async (req: ResolveRequest, res: Response) => {
        try {
            const url = await this.resolve.execute(req.params.id);
            res.redirect(302, url);
        } catch (e: any) {
            if (e.message === "NotFound") return res.status(404).send("Not found");
            if (e.message === "Expired") return res.status(410).send("Expired link");
            res.status(500).send("Error");
        }
    };
}
