import React, { useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from 'next/router';
import { templateAPI } from '../../lib/api';
import { toast, ToastContainer } from 'react-toastify';

const WysiwigEditor = dynamic(() => import("./subcomponents/WysiwigEditor"), {
    ssr: false
});

const AddTemplate = () => {
    const router = useRouter();
    const [templateName, setTemplateName] = useState('');
    const [templateDescription, setTemplateDescription] = useState('');
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const templateData = {
                name: templateName,
                description: templateDescription,
                html_content: content,
                text_content: content.replace(/<[^>]*>/g, '') // Strip HTML for text content
            };

            await templateAPI.create(templateData);
            toast.success('Template created successfully!', {
                position: 'top-center',
                autoClose: 2000,
                theme: 'colored',
                style: {
                    background: '#028c00',
                    color: 'white'
                }
            });
            
            // Reset form
            setTemplateName('');
            setTemplateDescription('');
            setContent('');
            
        } catch (err) {
            toast.error('Failed to create template: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div id="content">
                <div className="container" style={{ marginTop: "30px" }}>
                    <div className="card panel-primary caro" style={{ height: "auto", marginBottom: "40px" }}>
                        <div className="card-header" style={{ fontWeight: "bold", fontSize: "14px" }}>
                            <div className="d-flex justify-content-between align-items-center">
                                <span>Add Template</span>
                                <button 
                                    className="btn btn-outline-primary btn-sm shd"
                                    onClick={() => router.push('/manage-templates')}
                                >
                                    <i className="bi bi-arrow-left me-1"></i> Back to Manage Templates
                                </button>
                            </div>
                        </div>
                        <div className="card-body bg-light" id="cardbod">
                            <div className="row">
                                <form className="container mt-4" onSubmit={handleSubmit}>
                                    <div className="row mb-3">
                                        <div className="col-md-6 mb-4">
                                            <label className="form-label">Template Name</label>
                                            <input
                                                type="text"
                                                className="form-control foctl"
                                                value={templateName}
                                                onChange={(e) => setTemplateName(e.target.value)}
                                                placeholder="Enter Template name"
                                                required
                                            />
                                        </div>
                                        <div className="col-md-6 mb-4">
                                            <label className="form-label">Template Description</label>
                                            <input
                                                type="text"
                                                className="form-control foctl"
                                                value={templateDescription}
                                                onChange={(e) => setTemplateDescription(e.target.value)}
                                                placeholder="Enter Template Description"
                                                required
                                            />
                                        </div>
                                        <div className="col-md-12 mb-4">
                                            <label className="form-label">Content</label>
                                            <WysiwigEditor
                                                placeholder="Build a Template"
                                                value={content}
                                                onChange={setContent}
                                            />
                                        </div>
                                        <div className="col-md-12 mb-2">
                                            <button
                                                type="submit"
                                                style={{ float: "right" }}
                                                className="btn btn-primary shd"
                                                disabled={loading}
                                            >
                                                {loading ? (
                                                    <>
                                                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                        Creating...
                                                    </>
                                                ) : (
                                                    'Create Template'
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer />
        </>
    );
};

export default AddTemplate;
