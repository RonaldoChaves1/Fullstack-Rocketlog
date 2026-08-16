import { Router } from "express"

import { UsersController } from "@/controllers/users-controller"
import { usersRoutes } from "./users-routes"

const routes = Router()
routes.use("/users", usersRoutes)

export { routes }