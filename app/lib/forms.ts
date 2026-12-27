import { z } from "zod";

const email = z
  .string()
  .trim()
  .toLowerCase()
  .email("Enter a valid email address.")
  .max(320);
const preference = z.enum(["research", "sovereign", "everything"]);

export const subscriptionSchema = z.object({ email, preference });

export const participationSchema = z.object({
  category: z.enum([
    "challenge",
    "variable",
    "compare",
    "discuss",
    "correction",
    "privacy",
  ]),
  name: z.string().trim().min(2, "Enter your name.").max(100),
  email,
  message: z
    .string()
    .trim()
    .min(20, "Add enough detail to make the contribution actionable.")
    .max(5000),
  context: z.string().trim().max(200),
});

export function parseSubscription(input: unknown) {
  return subscriptionSchema.safeParse(input);
}

export function parseParticipation(input: unknown) {
  return participationSchema.safeParse(input);
}

export function topicsForPreference(value: z.infer<typeof preference>) {
  if (value === "everything") return ["research", "sovereign"] as const;
  if (value === "research") return ["research"] as const;
  return ["sovereign"] as const;
}
