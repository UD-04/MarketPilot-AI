import { z } from 'zod';

/**
 * Reusable Zod primitives.
 *
 * Feature modules compose their schemas from these so that error copy and
 * constraints stay consistent product-wide.
 */

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email('Enter a valid email address'));

export const urlSchema = z.url('Enter a valid URL starting with http:// or https://');

export const slugSchema = z
  .string()
  .min(2, 'Must be at least 2 characters')
  .max(64, 'Must be 64 characters or fewer')
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers and hyphens only');

export const uuidSchema = z.uuid('Invalid identifier');

export const nonEmptyString = (label = 'This field') =>
  z.string().trim().min(1, `${label} is required`);

export const boundedString = (min: number, max: number, label = 'This field') =>
  z
    .string()
    .trim()
    .min(min, `${label} must be at least ${min} characters`)
    .max(max, `${label} must be ${max} characters or fewer`);

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export const sortSchema = z.object({
  sortBy: z.string().trim().min(1).optional(),
  sortDirection: z.enum(['asc', 'desc']).default('desc'),
});

/** Flattens a ZodError into a `field -> message` map for form binding. */
export function toFieldErrors(error: z.ZodError): Record<string, string> {
  const result: Record<string, string> = {};

  for (const issue of error.issues) {
    const path = issue.path.join('.') || '_root';
    result[path] ??= issue.message;
  }

  return result;
}

/** Parses without throwing, returning a discriminated result. */
export function safeParse<TSchema extends z.ZodType>(
  schema: TSchema,
  input: unknown,
): { ok: true; data: z.infer<TSchema> } | { ok: false; errors: Record<string, string> } {
  const parsed = schema.safeParse(input);

  return parsed.success
    ? { ok: true, data: parsed.data }
    : { ok: false, errors: toFieldErrors(parsed.error) };
}
