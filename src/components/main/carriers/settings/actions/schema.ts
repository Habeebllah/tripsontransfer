import { z } from "zod/v3";

export const InviteUserSchema = z.object({
  email: z.string().email("Invalid email address"),
  roles: z.array(z.string()),
});

export type InviteUserSchemaType = z.infer<typeof InviteUserSchema>;
