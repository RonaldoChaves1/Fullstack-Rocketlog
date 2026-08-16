import { Router } from "express"

import { usersRoutes } from "./users-routes"
import { sessionsRouters } from "./sessions-routes"

const routes = Router()
routes.use("/users", usersRoutes)
routes.use("/sessions", sessionsRouters)

export { routes }