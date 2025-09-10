import React, { useState } from "react";
import { Navbar } from "./subcomponents/Navbar";
import { Sidebar } from "./subcomponents/Sidebar";
import WysiwigEditor from "./subcomponents/WysiwigEditor";

const AddTemplate = () => {
    const [templateName, setTemplateName] = useState('');
    const [templateDescription, setTemplateDescription] = useState('');
    const [content, setContent] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        const templateData = {
            name: templateName,
            description: templateDescription,
            content: content
        };

        console.log("Submitted Template:", templateData);

        // You can replace this with an actual API call
        // fetch("/api/templates", { method: "POST", body: JSON.stringify(templateData) })
    };

    return (
        <>
            <Navbar />
            <Sidebar />
            <div id="content">
                <div className="container" style={{ marginTop: "30px" }}>
                    <div className="card panel-primary caro" style={{ height: "auto", marginBottom: "40px" }}>
                        <div className="card-header" style={{ fontWeight: "bold", fontSize: "14px" }}>Add Template</div>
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
                                            >
                                                Create Template
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AddTemplate;
