import { Url } from "../entities/Url";

export interface UrlRepo {
  save(url: Url): Promise<void>;
  findById(id: string): Promise<Url | null>;
  incrementClicks(id: string): Promise<void>;
  exists(id: string): Promise<boolean>;
}
