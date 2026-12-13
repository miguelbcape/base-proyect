import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),
  API_PORT: z.coerce.number().int().positive().max(65535).default(3000),
  ALLOWED_ORIGINS: z
    .string()
    .min(1, 'ALLOWED_ORIGINS is required.')
    .transform((val) => val.split(',').map((o) => o.trim()).filter(Boolean))
    .pipe(z.array(z.url()).min(1)),
  // DATABASE_URL: z.url({
  //   protocol: /^postgres(ql)?$/,
  //   error: 'DATABASE_URL must be a valid PostgreSQL URL.',
  // }),
  // REDIS_URL: z.url({
  //   protocol: /^rediss?$/,
  //   error: 'REDIS_URL must be a valid Redis URL.',
  // }),
});

export type Env = z.infer<typeof envSchema>;