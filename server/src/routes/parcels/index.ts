import { Router } from "express";
import { getParcels, getParcelById } from "../../controllers/parcelController";

const router = Router();

router.get('/', getParcels);
router.get('/:id', getParcelById);

export default router;