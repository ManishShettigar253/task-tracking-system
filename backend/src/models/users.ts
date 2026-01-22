import pool from '../db';

export interface User {
    id?: number;
    username: string;
    password: string;
}

const UserModel = {
    createUser: async (user: User): Promise<User> => {
        const { username, password } = user;
        const result = await pool.query(
            'INSERT INTO users (username, password) VALUES ($1, $2) RETURNING *',
            [username, password]
        );
        return result.rows[0];
    },

    findUserByUsername: async (username: string): Promise<User | null> => {
        const result = await pool.query('SELECT * FROM users WHERE username = $1', [username]);
        return result.rows[0] || null;
    },
};

export default UserModel;
