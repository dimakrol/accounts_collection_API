import { z } from "zod";
import { ObjectId } from "mongodb";
import { baseModelSchema } from "./baseSchema";

// Scope enum values
export const scopeValues = ["account", "prospect", "child"] as const;

// Payload Schema: Contains name and scope (for create/update operations)
export const accountPayloadSchema = z.object({
  name: z.string().min(1, "Name is required"),
  scope: z.enum(scopeValues, {
    message: `Scope must be one of: ${scopeValues.join(", ")}`,
  }),
});

// Full Account Schema: Composition of Base + Payload
export const accountSchema = accountPayloadSchema.merge(baseModelSchema).extend({
  _id: z.instanceof(ObjectId).optional(),
});

// Create payload validation - ensures updatedAt is NOT present
export const createAccountPayloadSchema = accountPayloadSchema.strict().refine(
  (data) => !("updatedAt" in data),
  { message: "updatedAt should not be present in create payload" }
);

// Update payload validation - ensures createdAt is NOT present
export const updateAccountPayloadSchema = accountPayloadSchema.partial().strict().refine(
  (data) => !("createdAt" in data),
  { message: "createdAt should not be present in update payload" }
);

// Types inferred from Zod schemas
export type AccountPayload = z.infer<typeof accountPayloadSchema>;
export type Account = z.infer<typeof accountSchema>;
export type CreateAccountPayload = z.infer<typeof createAccountPayloadSchema>;
export type UpdateAccountPayload = z.infer<typeof updateAccountPayloadSchema>;
