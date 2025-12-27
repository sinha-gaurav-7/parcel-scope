import { Router } from "express";
import healthRoutes from './health';
import parcelRoutes from './parcels';
import favoriteRoutes from './favorites';

const router = Router();

router.use('/health', healthRoutes);
router.use('/parcels', parcelRoutes);
router.use('/favorites', favoriteRoutes);

export default router;