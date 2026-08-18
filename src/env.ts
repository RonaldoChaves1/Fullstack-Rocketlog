import { z } from "zod"

const envScheme = z.object({
    DATABASE_URL: z.string().url(),
    JWT_SECRET: z.string(),
    PORT: z.coerce.number().default(3333)
})

export const env = envScheme.parse(process.env)