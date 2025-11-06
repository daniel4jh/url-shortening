import { UrlRepo } from "../domain/ports/UrlRepo";
import { IdGenerator } from "../domain/services/IdGenerator";
import { Url } from "../domain/entities/Url";

type Input = { target: string; expiry?: Date | null };

export class ShortenUrl {
  constructor(private repo: UrlRepo, private idGen: IdGenerator) {}

  async execute({ target, expiry = null }: Input): Promise<Url> {
    for (let i = 0; i < 5; i++) {
      const id = await this.idGen.generate();
      if (!(await this.repo.exists(id))) {
        const url: Url = { id, target, createdAt: new Date(), expiry, clicks: 0 };
        await this.repo.save(url);
        return url;
      }
    }
    throw new Error("Failed to generate unique id");
  }
}
