import { Router } from "express";
import userRoutes from '../../features/users/api/UserRoutes';


const router = Router();

router.use('/users', userRoutes);


export default router;