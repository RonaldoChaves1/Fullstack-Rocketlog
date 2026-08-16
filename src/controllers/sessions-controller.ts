import { Request, Response } from "express"
import { AppError } from "@/utils/AppError"
import { prisma } from "@/database/prisma"
import { authConfig } from "@/configs/auth"
import { compare } from "bcrypt"
import { sign } from "jsonwebtoken"
import { z } from "zod"

class SessionsController{
    async create(request: Request, response: Response){
        const bodyScheme = z.object({
            email: z.string().email(),
            password: z.string().min(6)
        })

        const { email, password } = bodyScheme.parse(request.body)

        const user = await prisma.user.findFirst({
            where: { email}
        })

        if (!user){
            throw new AppError("invalid email or password", 401)
        }

        const passwordMatched = await compare(password, user.password)

        if (!passwordMatched){
            throw new AppError("invalid email or password", 401)
        }

        const { secret, expiresIn } = authConfig.jwt

        const token = sign({ role: user.role ?? "costumer" }, secret, {
            subject: user.id,
            expiresIn
        })

        const { password: hashedPassword, ...userWithoutPassword } = user

        return response.json({ token, user: userWithoutPassword })
    }
}

export { SessionsController }