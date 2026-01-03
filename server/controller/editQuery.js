
import {EditUserById} from '../drizzle/queries.js';

const EditUser = async (req, res) => {

    const { id } = req.params;

    const { name, email, phone, text } = req.body;

    if (!name || !email || !phone || !text) {
        return res.status(400).json({ message: 'All fields are required' });
    }
    try {
        const update = await EditUserById(
            id,
            {
                name, email, phone, text
            }
        );
        return res.status(200).json({ message: 'User updated successfully', update });
    } catch (error) {
        return res.status(500).json({ message: 'Server Error' });
    }
}

export default EditUser;