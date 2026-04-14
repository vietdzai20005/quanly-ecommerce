import { query } from './database.js';

// Get all users
export const getAllUsers = async (limit = 30, offset = 0) => {
  try {
    const result = await query(
      'SELECT * FROM users LIMIT $1 OFFSET $2',
      [limit, offset]
    );
    const countResult = await query('SELECT COUNT(*) FROM users');
    return {
      users: result.rows,
      total: parseInt(countResult.rows[0].count),
      limit,
      offset,
    };
  } catch (error) {
    throw new Error(`Failed to fetch users: ${error.message}`);
  }
};

// Get user by ID
export const getUserById = async (id) => {
  try {
    const result = await query('SELECT * FROM users WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      throw new Error('User not found');
    }
    return result.rows[0];
  } catch (error) {
    throw new Error(`Failed to fetch user: ${error.message}`);
  }
};

// Create user
export const createUser = async (userData) => {
  const { name, email, password, role = 'user' } = userData;
  try {
    const result = await query(
      'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, email, password, role]
    );
    return result.rows[0];
  } catch (error) {
    throw new Error(`Failed to create user: ${error.message}`);
  }
};

// Update user
export const updateUser = async (id, userData) => {
  const { name, email, role } = userData;
  try {
    const result = await query(
      'UPDATE users SET name = COALESCE($1, name), email = COALESCE($2, email), role = COALESCE($3, role) WHERE id = $4 RETURNING *',
      [name, email, role, id]
    );
    return result.rows[0];
  } catch (error) {
    throw new Error(`Failed to update user: ${error.message}`);
  }
};

// Delete user
export const deleteUser = async (id) => {
  try {
    await query('DELETE FROM users WHERE id = $1', [id]);
    return { success: true, message: 'User deleted' };
  } catch (error) {
    throw new Error(`Failed to delete user: ${error.message}`);
  }
};
