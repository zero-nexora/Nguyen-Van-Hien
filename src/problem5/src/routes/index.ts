import { Router } from "express";
import resourceRoutes from "./resource.routes";

const router = Router();

router.use("/api/resources", resourceRoutes);

export default router;