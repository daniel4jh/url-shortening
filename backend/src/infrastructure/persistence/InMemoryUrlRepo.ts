import { UrlRepo } from "../../domain/ports/UrlRepo";
import { Url } from "../../domain/entities/Url";

export class InMemoryUrlRepo implements UrlRepo {
  private store = new Map<string, Url>();
  async save(url: Url) { this.store.set(url.id, url); }
  async findById(id: string) { return this.store.get(id) ?? null; }
  async incrementClicks(id: string) {
    const u = this.store.get(id);
    if (u) { u.clicks++; this.store.set(id, u); }
  }
  async exists(id: string) { return this.store.has(id); }
}
