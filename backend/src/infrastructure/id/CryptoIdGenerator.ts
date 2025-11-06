import { IdGenerator } from "../../domain/services/IdGenerator";
import { customAlphabet } from "nanoid";

const alphabet = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const nanoid = customAlphabet(alphabet, 8);

export class CryptoIdGenerator implements IdGenerator {
  async generate(): Promise<string> {
    return nanoid();
  }
}
