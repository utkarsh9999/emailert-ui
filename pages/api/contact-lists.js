import { executeQuery, insert, update, deleteRecord, getOne } from '../../lib/db';

export default async function handler(req, res) {
  try {
    switch (req.method) {
      case 'GET':
        const { id } = req.query;
        
        if (id) {
          // Get specific contact list with contacts
          const contactList = await getOne(`
            SELECT * FROM contact_lists WHERE id = ?
          `, [id]);
          
          if (!contactList) {
            return res.status(404).json({ message: 'Contact list not found' });
          }
          
          const contacts = await executeQuery(`
            SELECT * FROM contacts WHERE contact_list_id = ? ORDER BY name
          `, [id]);
          
          res.status(200).json({ ...contactList, contacts });
        } else {
          // Get all contact lists
          const contactLists = await executeQuery(`
            SELECT cl.*, COUNT(c.id) as contact_count
            FROM contact_lists cl
            LEFT JOIN contacts c ON cl.id = c.contact_list_id
            GROUP BY cl.id
            ORDER BY cl.created_at DESC
          `);
          res.status(200).json(contactLists);
        }
        break;

      case 'POST':
        const { name, description, contacts } = req.body;
        
        if (!name) {
          return res.status(400).json({ message: 'Contact list name is required' });
        }

        const contactListId = await insert('contact_lists', {
          name,
          description: description || null
        });

        // Insert contacts if provided
        if (contacts && contacts.length > 0) {
          for (const contact of contacts) {
            await insert('contacts', {
              contact_list_id: contactListId,
              name: contact.name,
              email: contact.email,
              phone: contact.phone || null
            });
          }
        }

        res.status(201).json({ 
          message: 'Contact list created successfully', 
          id: contactListId 
        });
        break;

      case 'PUT':
        const { id: updateId, ...updateData } = req.body;
        
        if (!updateId) {
          return res.status(400).json({ message: 'Contact list ID is required' });
        }

        const affectedRows = await update('contact_lists', updateData, 'id = ?', [updateId]);
        
        if (affectedRows === 0) {
          return res.status(404).json({ message: 'Contact list not found' });
        }

        res.status(200).json({ message: 'Contact list updated successfully' });
        break;

      case 'DELETE':
        const { id: deleteId } = req.query;
        
        if (!deleteId) {
          return res.status(400).json({ message: 'Contact list ID is required' });
        }

        const deletedRows = await deleteRecord('contact_lists', 'id = ?', [deleteId]);
        
        if (deletedRows === 0) {
          return res.status(404).json({ message: 'Contact list not found' });
        }

        res.status(200).json({ message: 'Contact list deleted successfully' });
        break;

      default:
        res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
        res.status(405).json({ message: `Method ${req.method} not allowed` });
    }
  } catch (error) {
    console.error('Contact list API error:', error);
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
}
