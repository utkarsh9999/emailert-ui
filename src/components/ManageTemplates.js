import React, { useState, useEffect } from "react";
import { templateAPI } from '../../lib/api';

const ManageTemplates = () => {
    const [templates, setTemplates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchTemplates();
    }, []);

    const fetchTemplates = async () => {
        try {
            setLoading(true);
            const data = await templateAPI.getAll();
            setTemplates(data);
            setError(null);
        } catch (err) {
            setError('Failed to fetch templates');
            console.error('Error fetching templates:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (templateId) => {
        try {
                await templateAPI.delete(templateId);
                fetchTemplates(); // Refresh the list
            } catch (err) {
                alert('Failed to delete template: ' + err.message);
            }
        
    };

    const handleEdit = (templateId) => {
        // Navigate to edit template page using Next.js router
        router.push(`/edit-template/${templateId}`);
    };
    return(
        <>
            <div id="content">
                <div className="container" style={{marginTop:"20px"}}>
                    <div className="card panel-primary caro" style={{height:"auto"}}>
                        <div className="card-header" style={{fontWeight: "bold",fontSize:"14px"}}>Manage Templates</div>
                        <div className="card-body bg-light" id="cardbod">
                            <div className="row">
                                {loading ? (
                                    <div className="col-12 text-center py-4">
                                        <div className="spinner-border" role="status">
                                            <span className="visually-hidden">Loading...</span>
                                        </div>
                                        <p className="mt-2">Loading templates...</p>
                                    </div>
                                ) : error ? (
                                    <div className="col-12">
                                        <div className="alert alert-danger" role="alert">
                                            {error}
                                            <button className="btn btn-sm btn-outline-danger ms-2" onClick={fetchTemplates}>
                                                Retry
                                            </button>
                                        </div>
                                    </div>
                                ) : templates.length === 0 ? (
                                    <div className="col-12 text-center py-4">
                                        <p>No templates found. Create your first template!</p>
                                    </div>
                                ) : (
                                    templates.map((template) => (
                                        <div className="col-lg-4 col-md-6 col-sm-12" key={template.id}>
                                            <div className="card" style={{width:"100%",marginBottom:"20px"}}>
                                                <div className="card-body">
                                                    <div className="btn-group dropstart" style={{float:"right",marginBottom:"20px"}}>
                                                        <button type="button"
                                                                className="btn btn-outline-danger btn-sm shd rounded-4"
                                                                data-bs-toggle="dropdown" aria-expanded="false">
                                                            <i className="bi bi-three-dots-vertical"></i>
                                                        </button>
                                                        <ul className="dropdown-menu shd" style={{fontSize:"12px"}}>
                                                            <li>
                                                                <a className="dropdown-item dpn" href="#" onClick={() => handleEdit(template.id)}>
                                                                    <i className="bi bi-pencil-fill" id="edit"></i>&nbsp;
                                                                    Edit
                                                                </a>
                                                            </li>
                                                            <li>
                                                                <a className="dropdown-item dpn" href="#" onClick={() => handleDelete(template.id)}>
                                                                    <i className="bi bi-trash-fill" id="delete"></i>&nbsp;
                                                                    Delete
                                                                </a>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                    <h5 className="card-title">{template.name}</h5>
                                                    <p className="card-text" style={{fontSize:"13.5px",width:"auto",marginTop:"20px",marginBottom:"20px"}}>
                                                        {template.description || 'No description available'}
                                                    </p>
                                                    {template.subject && (
                                                        <p className="card-text" style={{fontSize:"12px",color:"#666"}}>
                                                            <strong>Subject:</strong> {template.subject}
                                                        </p>
                                                    )}
                                                    <p className="card-text" style={{fontSize:"11px",color:"#999"}}>
                                                        Created: {new Date(template.created_at).toLocaleDateString()}
                                                    </p>
                                                    <button 
                                                        className="btn btn-primary btn-sm shd"
                                                        onClick={() => handleEdit(template.id)}
                                                    >
                                                        Edit Template
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
export default ManageTemplates;


