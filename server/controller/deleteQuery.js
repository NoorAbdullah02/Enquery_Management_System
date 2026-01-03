
import { deleteUserById } from "../drizzle/queries.js";


const DeleteUser = async (req, res) => {
    const { id } = req.params;

    try {
        const deleteUser = await deleteUserById(id);
        return res.status(200).json({ message: 'User deleted successfully', deleteUser });
    } catch (error) {
        return res.status(500).json({ message: 'Server Error' });
    }

}
export default DeleteUser;