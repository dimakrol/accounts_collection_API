import { z } from "zod";

// Base Model Schema: Contains createdAt and updatedAt for reuse across models
export const baseModelSchema = z.object({
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type BaseModel = z.infer<typeof baseModelSchema>;
