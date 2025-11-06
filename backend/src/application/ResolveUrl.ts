import { UrlRepo } from "../domain/ports/UrlRepo";

export class ResolveUrl {
  constructor(private repo: UrlRepo) {}

  async execute(id: string): Promise<string> {
    const url = await this.repo.findById(id);
    if (!url) throw new Error("NotFound");
    if (url.expiry && url.expiry < new Date()) throw new Error("Expired");
    await this.repo.incrementClicks(id);
    return url.target;
  }
}
