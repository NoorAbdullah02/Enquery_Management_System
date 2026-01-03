
import { getUserByEmail, createUser } from '../drizzle/queries.js';

const insertQuery = async (req, res) => {

    const { name, email, phone, text } = req.body;

    if (!name || !email || !phone || !text) {
        return res.status(400).json({ message: 'All fields are required' });
    }
    try {

        const exixtingUser = await getUserByEmail(email);
        if (exixtingUser) {
            return res.status(409).json({ message: 'User with this email already exists' });
        }

        const newUser = await createUser({
            name, email, phone, text
        })
        return res.status(201).json({
            message: 'User created successfully', newUser
        });

    } catch (error) {
        return res.status(500).json({ message: 'Server Error' });
    }
}

 

export default insertQuery;
