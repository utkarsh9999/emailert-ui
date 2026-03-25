import { executeQuery, insert, update, deleteRecord } from '../../lib/db';

export default async function handler(req, res) {
  try {
    switch (req.method) {
      case 'GET':
        const { id } = req.query;
        
        if (id) {
          // Get single SMTP record
          const records = await executeQuery(`
            SELECT id, name, host, port, username, password_encrypted as password, encryption_type, is_active, created_at, updated_at
            FROM smtp_records 
            WHERE id = ?
            ORDER BY created_at DESC
          `, [id]);
          
          if (records.length > 0) {
            res.status(200).json(records[0]);
          } else {
            res.status(404).json({ message: 'SMTP record not found' });
          }
        } else {
          // Get all SMTP records
          const smtpRecords = await executeQuery(`
            SELECT id, name, host, port, username, password_encrypted as password, encryption_type, is_active, created_at, updated_at
            FROM smtp_records 
            ORDER BY created_at DESC
          `);
          res.status(200).json(smtpRecords);
        }
        break;

      case 'POST':
        const { name, host, port, username, password, encryption_type } = req.body;
        
        if (!name || !host || !port || !encryption_type) {
          return res.status(400).json({ message: 'Name, host, port, and encryption type are required' });
        }

        const smtpId = await insert('smtp_records', {
          user_id: 1, // Default user for now - should come from authentication
          name,
          host,
          port,
          username: username || null,
          password_encrypted: password || null,
          encryption_type: encryption_type || 'none',
          is_active: true
        });

        res.status(201).json({ 
          message: 'SMTP record created successfully', 
          id: smtpId 
        });
        break;

      case 'PUT':
        const { id: updateId, ...updateData } = req.body;
        
        if (!updateId) {
          return res.status(400).json({ message: 'SMTP record ID is required' });
        }

        // Map frontend field names to database column names
        const dbUpdateData = {
          name: updateData.name,
          host: updateData.host,
          port: updateData.port,
          username: updateData.username,
          password_encrypted: updateData.password, // Map password to password_encrypted
          encryption_type: updateData.encryption_type,
          is_active: updateData.is_active !== undefined ? updateData.is_active : true
        };

        const affectedRows = await update('smtp_records', dbUpdateData, 'id = ?', [updateId]);
        
        if (affectedRows === 0) {
          return res.status(404).json({ message: 'SMTP record not found' });
        }

        res.status(200).json({ message: 'SMTP record updated successfully' });
        break;

      case 'DELETE':
        const { id: deleteId } = req.query;
        
        if (!deleteId) {
          return res.status(400).json({ message: 'SMTP record ID is required' });
        }

        const deletedRows = await deleteRecord('smtp_records', 'id = ?', [deleteId]);
        
        if (deletedRows === 0) {
          return res.status(404).json({ message: 'SMTP record not found' });
        }

        res.status(200).json({ message: 'SMTP record deleted successfully' });
        break;

      default:
        res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
        res.status(405).json({ message: `Method ${req.method} not allowed` });
    }
  } catch (error) {
    console.error('SMTP records API error:', error);
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
}
