import { z } from "zod";

export const shortenBody = z.object({
  url: z.string().url("Must be a valid URL"),
  expiryDays: z.number().int().positive().max(365).optional()
});
export type ShortenBody = z.infer<typeof shortenBody>;
