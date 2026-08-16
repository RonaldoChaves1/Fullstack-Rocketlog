import { z } from "zod"

const envScheme = z.object({
    DATABASE_URL: z.string().url(),
    JWT_SECRET: z.string()
})

export const env = envScheme.parse(process.env)