import { Router } from "express";

const router = Router();

router.get('/', (req, res) => {
    res.json({ message: "Health check endpoint working!" });
});

export default router;