import { db } from '../db/index.js';
import userSchema from './schema.js';
import { eq } from 'drizzle-orm';

export const createUser = async (data) => {
    try {
        const [user] = await db.insert(userSchema)
            .values(data)
            .returning();

        return user;
    } catch (error) {
        console.error('Error creating user:', error);
        throw error;
    }

}

export const getUserByEmail = async (email) => {
    try {
        const data = await db.select()
            .from(userSchema)
            .where(eq(userSchema.email, email));
        return data[0] || null;
    } catch (error) {
        console.error('Error fetching user by email:', error);
        throw error;
    }
}

export const getUserByName = async (name) => {
    const data = await db.select()
        .from(userSchema)
        .where(eq(userSchema.name, name));
    return data[0] || null;
}

export const getAllUsers = async () => {
    const data = await db.select().from(userSchema);
    return data;
}

export const deleteUserById = async (id) => {

    const existingUser = await db.select()
        .from(userSchema)
        .where(eq(userSchema.id, id));
    if (!existingUser) {
        return ('User does not exist');
    }

    const deleteUser = await
        db.delete(userSchema)
            .where(eq(userSchema.id, id));

    return deleteUser;

}


export const EditUserById = async (id, data) => {
    const existingUser = await db.select()
        .from(userSchema)
        .where(eq(userSchema.id, id));
    if (!existingUser) {
        return ('User does not exist');
    }

    const editUser = await
        db.update(userSchema)
            .set(data)
            .where(eq(userSchema.id, id));
    return editUser;

}



