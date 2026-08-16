import { Router } from "express";

import { SessionsController } from "@/controllers/sessions-controller"

const sessionsRouters = Router()
const sessionController = new SessionsController()

sessionsRouters.post("/", sessionController.create)

export { sessionsRouters }