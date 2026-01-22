import { Router, Request, Response } from 'express';
import { RequestHandler } from 'express';
import authController from '../controllers/authController';

const router = Router();

const registerHandler: RequestHandler = async (req, res) => {
    return await authController.register(req, res);
};

const loginHandler: RequestHandler = async (req, res) => {
    return await authController.login(req, res);
};

router.post('/register', registerHandler);
router.post('/login', loginHandler);

export default router;