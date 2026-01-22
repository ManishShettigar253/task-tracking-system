import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const SECRET_KEY = 'manish24';

const authenticateToken = (req: Request, res: Response, next: NextFunction): void => {
    const token = req.headers['authorization']?.split(' ')[1];
    if (!token) {
        res.sendStatus(401);
        return;
    }
    
    jwt.verify(token, SECRET_KEY, (err) => {
        if (err) {
            res.sendStatus(403);
            return;
        }
        next();
    });
};

export default authenticateToken;
