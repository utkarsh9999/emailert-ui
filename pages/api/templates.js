import { executeQuery, insert, update, deleteRecord } from '../../lib/db';

export default async function handler(req, res) {
  try {
    switch (req.method) {
      case 'GET':
        const templates = await executeQuery(`
          SELECT * FROM email_templates 
          ORDER BY created_at DESC
        `);
        res.status(200).json(templates);
        break;

      case 'POST':
        const { name, description, html_content, text_content } = req.body;
        
        if (!name || !html_content) {
          return res.status(400).json({ message: 'Template name and content are required' });
        }

        const templateId = await insert('email_templates', {
          user_id: 1, // Default user for now - should come from authentication
          name,
          description: description || null,
          html_content,
          text_content: text_content || null
        });

        res.status(201).json({ 
          message: 'Template created successfully', 
          id: templateId 
        });
        break;

      case 'PUT':
        const { id, ...updateData } = req.body;
        
        if (!id) {
          return res.status(400).json({ message: 'Template ID is required' });
        }

        // Map frontend field names to database column names
        const dbUpdateData = {
          name: updateData.name,
          description: updateData.description,
          html_content: updateData.html_content,
          text_content: updateData.text_content
        };

        const affectedRows = await update('email_templates', dbUpdateData, 'id = ?', [id]);
        
        if (affectedRows === 0) {
          return res.status(404).json({ message: 'Template not found' });
        }

        res.status(200).json({ message: 'Template updated successfully' });
        break;

      case 'DELETE':
        const { id: deleteId } = req.query;
        
        if (!deleteId) {
          return res.status(400).json({ message: 'Template ID is required' });
        }

        const deletedRows = await deleteRecord('email_templates', 'id = ?', [deleteId]);
        
        if (deletedRows === 0) {
          return res.status(404).json({ message: 'Template not found' });
        }

        res.status(200).json({ message: 'Template deleted successfully' });
        break;

      default:
        res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
        res.status(405).json({ message: `Method ${req.method} not allowed` });
    }
  } catch (error) {
    console.error('Template API error:', error);
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
}
