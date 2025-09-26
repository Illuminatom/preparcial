// src/modules/providers/validation/serviceSchema.ts
import { z } from "zod";

export const authorSchema = z.object({
  name: z
    .string()
    .min(3, { message: "Name must be at least 3 characters long." }),
  description: z
    .string()
    .min(10, { message: "Description must be at least 10 characters long." }),
  birthDate: z
    .string()
    .regex(
      /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/,
      { message: "Birth date must be in DD/MM/YYYY format." }
    ),
  image: z
    .string()
    .url({ message: "Image must be a valid URL." }),
});

// We create a TypeScript type from the schema to use in our components.
export type AuthorFormData = z.infer<typeof authorSchema>;