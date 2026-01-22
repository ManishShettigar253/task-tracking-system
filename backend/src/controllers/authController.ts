import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import UserModel from '../models/users';

const SECRET_KEY = 'manish24';

const authController = {
    register: async (req: Request, res: Response): Promise<void> => {
        try {
            const { username, password } = req.body;
            const hashedPassword = await bcrypt.hash(password, 10);
            const newUser = await UserModel.createUser({ username, password: hashedPassword });
            const token = jwt.sign({ id: newUser.id }, SECRET_KEY);
            res.status(201).json({ "token" : token });
        } catch (error) {
            res.status(500).json({ error: 'User already exists' });
        }
    },

    login: async (req: Request, res: Response): Promise<void> => {
        try {
            const { username, password } = req.body;
            const user = await UserModel.findUserByUsername(username);
            
            if (!user || !(await bcrypt.compare(password, user.password))) {
                res.status(401).json({ message: 'Invalid credentials' });
                return;
            }
            
            const token = jwt.sign({ id: user.id }, SECRET_KEY);
            res.status(200).json({ token });
        } catch (error) {
            res.status(500).json({ error: 'Login failed' });
        }
    }
};

export default authController;
