import { Request, Response } from "express"
import { AppError } from "@/utils/AppError"
import { prisma } from "@/database/prisma"
import { authConfig } from "@/configs/auth"
import { compare } from "bcrypt"
import { sign } from "jsonwebtoken"
import { z } from "zod"

class DeliveriesController {
    async create(request: Request, response: Response){
        return response.json({ message: "Ok" })
    }
}

export { DeliveriesController }