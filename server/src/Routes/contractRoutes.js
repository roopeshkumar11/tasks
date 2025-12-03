import { Router } from "express";
import generateContractController from "../controller/contractController.js";


const router = Router();

router.post("/generate-contract", generateContractController);

export default router;
