const mysql = require('mysql2/promise');

// Database connection configuration
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'emailert',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// Create connection pool
const pool = mysql.createPool(dbConfig);

// Test database connection
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('Database connected successfully');
    connection.release();
    return true;
  } catch (error) {
    console.error('Database connection failed:', error.message);
    return false;
  }
}

// Execute query with error handling
async function executeQuery(query, params = []) {
  try {
    const [rows] = await pool.execute(query, params);
    return rows;
  } catch (error) {
    console.error('Query execution error:', error.message);
    throw error;
  }
}

// Get single record
async function getOne(query, params = []) {
  try {
    const rows = await executeQuery(query, params);
    return rows.length > 0 ? rows[0] : null;
  } catch (error) {
    console.error('Get one error:', error.message);
    throw error;
  }
}

// Insert record and return ID
async function insert(table, data) {
  try {
    const fields = Object.keys(data).join(', ');
    const placeholders = Object.keys(data).map(() => '?').join(', ');
    const values = Object.values(data);
    
    const query = `INSERT INTO ${table} (${fields}) VALUES (${placeholders})`;
    const [result] = await pool.execute(query, values);
    
    return result.insertId;
  } catch (error) {
    console.error('Insert error:', error.message);
    throw error;
  }
}

// Update record
async function update(table, data, where, whereParams = []) {
  try {
    const setClause = Object.keys(data).map(key => `${key} = ?`).join(', ');
    const values = [...Object.values(data), ...whereParams];
    
    const query = `UPDATE ${table} SET ${setClause} WHERE ${where}`;
    const [result] = await pool.execute(query, values);
    
    return result.affectedRows;
  } catch (error) {
    console.error('Update error:', error.message);
    throw error;
  }
}

// Delete record
async function deleteRecord(table, where, params = []) {
  try {
    const query = `DELETE FROM ${table} WHERE ${where}`;
    const [result] = await pool.execute(query, params);
    
    return result.affectedRows;
  } catch (error) {
    console.error('Delete error:', error.message);
    throw error;
  }
}

module.exports = {
  pool,
  testConnection,
  executeQuery,
  getOne,
  insert,
  update,
  deleteRecord
};
