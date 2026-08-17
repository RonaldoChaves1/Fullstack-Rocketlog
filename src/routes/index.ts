import { Router } from "express"

import { usersRoutes } from "./users-routes"
import { sessionsRouters } from "./sessions-routes"
import { deliveriesRoutes } from "./deliveries-routes"

const routes = Router()
routes.use("/users", usersRoutes)
routes.use("/sessions", sessionsRouters)
routes.use("/deliveries", deliveriesRoutes)

export { routes }