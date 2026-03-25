import { executeQuery, insert, update, deleteRecord } from '../../lib/db';

export default async function handler(req, res) {
  try {
    switch (req.method) {
      case 'GET':
        const campaigns = await executeQuery(`
          SELECT c.*, s.name as smtp_name, t.name as template_name, cl.name as contact_list_name
          FROM campaigns c
          LEFT JOIN smtp_records s ON c.smtp_record_id = s.id
          LEFT JOIN email_templates t ON c.template_id = t.id
          LEFT JOIN contact_lists cl ON c.contact_list_id = cl.id
          ORDER BY c.created_at DESC
        `);
        res.status(200).json(campaigns);
        break;

      case 'POST':
        const { name, smtp_record_id, template_id, contact_list_id } = req.body;
        
        if (!name || !smtp_record_id || !template_id || !contact_list_id) {
          return res.status(400).json({ message: 'Missing required fields' });
        }

        const campaignId = await insert('campaigns', {
          name,
          smtp_record_id,
          template_id,
          contact_list_id,
          status: 'draft'
        });

        res.status(201).json({ 
          message: 'Campaign created successfully', 
          id: campaignId 
        });
        break;

      case 'PUT':
        const { id, ...updateData } = req.body;
        
        if (!id) {
          return res.status(400).json({ message: 'Campaign ID is required' });
        }

        const affectedRows = await update('campaigns', updateData, 'id = ?', [id]);
        
        if (affectedRows === 0) {
          return res.status(404).json({ message: 'Campaign not found' });
        }

        res.status(200).json({ message: 'Campaign updated successfully' });
        break;

      case 'DELETE':
        const { id: deleteId } = req.query;
        
        if (!deleteId) {
          return res.status(400).json({ message: 'Campaign ID is required' });
        }

        const deletedRows = await deleteRecord('campaigns', 'id = ?', [deleteId]);
        
        if (deletedRows === 0) {
          return res.status(404).json({ message: 'Campaign not found' });
        }

        res.status(200).json({ message: 'Campaign deleted successfully' });
        break;

      default:
        res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
        res.status(405).json({ message: `Method ${req.method} not allowed` });
    }
  } catch (error) {
    console.error('Campaign API error:', error);
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
}
