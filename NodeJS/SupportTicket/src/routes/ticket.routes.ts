import { Router } from "express";
import { authenticate } from "../middleware/auth.js";
import * as controller from "../repository/ticket.repository.js";
export const ticketRouter = Router({ mergeParams: true });
ticketRouter.use(authenticate);
ticketRouter.get("/", controller.getTicketsHandler);
ticketRouter.get("/:id", controller.getTicketsHandler);
ticketRouter.post("/", controller.postTicketHandler);
ticketRouter.patch("/status/:id", controller.updateTicketStatusHandler);
ticketRouter.patch("/assign/:id", controller.updateAssigneeHandler);
ticketRouter.delete("/:id", controller.deleteTicketHandler);
// ticketRouter.delete("/:id", (req, res) => {
//     console.log("🔥 DELETE ROUTE HIT");
//     console.log("ID:", req.params.id);

//     res.json({
//         message: "delete route works",
//         id: req.params.id,
//     });
// });
