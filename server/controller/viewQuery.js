import { getAllUsers } from "../drizzle/queries.js";


const viewQuery = async (req, res) => {

    try {
        const response = await getAllUsers();
        res.json({ lists: response });
    } catch (error) {
        console.error('Error in viewQuery:', error);
        return [];
    }

}

export default viewQuery;