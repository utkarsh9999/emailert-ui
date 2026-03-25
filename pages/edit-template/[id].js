import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import dynamic from 'next/dynamic';
import { templateAPI } from '../../lib/api';
import { toast, ToastContainer } from 'react-toastify';

const EditTemplate = () => {
    const router = useRouter();
    const { id } = router.query;
    const [loading, setLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(true);
    const [templateName, setTemplateName] = useState('');
    const [templateDescription, setTemplateDescription] = useState('');
    const [content, setContent] = useState('');

    const WysiwigEditor = dynamic(() => import("../../src/components/subcomponents/WysiwigEditor"), {
        ssr: false
    });

    useEffect(() => {
        if (id) {
            fetchTemplate();
        }
    }, [id]);

    const fetchTemplate = async () => {
        try {
            const record = await templateAPI.getById(id);
            if (record) {
                setTemplateName(record.name || '');
                setTemplateDescription(record.description || '');
                setContent(record.html_content || '');
            }
        } catch (err) {
            toast.error('Failed to fetch template: ' + err.message);
        } finally {
            setFetchLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        if (name === 'name') {
            setTemplateName(value);
        } else if (name === 'description') {
            setTemplateDescription(value);
        } else if (name === 'content') {
            setContent(value);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const templateData = {
                name: templateName,
                description: templateDescription,
                html_content: content,
                text_content: content.replace(/<[^>]*>/g, '')
            };

            await templateAPI.update(id, templateData);
            toast.success('Template updated successfully!', {
                position: 'top-center',
                autoClose: 2000,
                theme: 'colored',
                style: {
                    background: '#028c00',
                    color: 'white'
                }
            });
            router.push('/manage-templates');
        } catch (err) {
            toast.error('Failed to update template: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    if (fetchLoading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{height: '100vh'}}>
                <div className="spinner-border text-primary" style={{width: '3rem', height: '3rem'}}></div>
            </div>
        );
    }

    return(
        <>
            <div id="content">
                <div className="container" style={{marginTop:"20px"}}>
                    
                    <div className="card panel-primary caro" style={{height:"auto"}}>
                        <div className="card-header" style={{fontWeight: "bold",fontSize:"14px"}}>
                            <div className="d-flex justify-content-between align-items-center">
                                <span>Edit Template</span>
                                <button 
                                    className="btn btn-outline-primary btn-sm shd"
                                    
                                    onClick={() => router.push('/manage-templates')}
                                >
                                    <i className="bi bi-arrow-left me-1"></i> Back to Manage Templates
                                </button>
                            </div>
                        </div>
                        <div className="card-body bg-light" id="cardbod">
                            <form className="container mt-4" onSubmit={handleSubmit}>
                                <div className="row mb-3">
                                    <div className="col-md-6 mb-4">
                                        <label className="form-label">Template Name</label>
                                        <input 
                                            type="text" 
                                            className="form-control foctl" 
                                            name="name"
                                            value={templateName}
                                            onChange={handleInputChange}
                                            placeholder="Enter template name" 
                                            required
                                        />
                                    </div>
                                    <div className="col-md-6 mb-4">
                                        <label className="form-label">Template Description</label>
                                        <input 
                                            type="text" 
                                            className="form-control foctl" 
                                            name="description"
                                            value={templateDescription}
                                            onChange={handleInputChange}
                                            placeholder="Enter template description" 
                                        />
                                    </div>
                                </div>
                                
                                <div className="row mb-3">
                                    <div className="col-12">
                                        <label className="form-label">Content</label>
                                        <WysiwigEditor
                                            placeholder="Edit template content"
                                            value={content}
                                            onChange={setContent}
                                        />
                                    </div>
                                </div>
                                
                                <div className="row">
                                    <div className="col-md-6 mb-2">
                                        
                                    </div>
                                    <div className="col-md-6 mb-2">
                                        <button 
                                            type="submit"
                                            style={{float:"right"}}
                                            className="btn btn-primary shd btn-sm"
                                            disabled={loading}
                                        >
                                            {loading ? (
                                                <>
                                                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                    Updating...
                                                </>
                                            ) : (
                                                'Update Template'
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer />
        </>
    );
};

export default EditTemplate;
