import React, { useState } from "react";
import { useRouter } from "next/router";
import Select from 'react-select';
import { smtpAPI } from '../../lib/api';
import { toast, ToastContainer } from 'react-toastify';

const AddSMTPRecord = () => {
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: '',
        host: '',
        port: null,
        username: '',
        password: '',
        encryption_type: null
    });
    
    const [loading, setLoading] = useState(false);
    const [testingConnection, setTestingConnection] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [testResult, setTestResult] = useState(null);

    const portOptions = [
        { value: 465, label: '465 (SSL)' },
        { value: 587, label: '587 (TLS)' },
        { value: 25, label: '25 (None)' },
        { value: 2525, label: '2525 (None)' }
    ];

    const encryptionOptions = [
        { value: 'ssl', label: 'SSL (Port 465)' },
        { value: 'tls', label: 'TLS (Port 587)' },
        { value: 'none', label: 'None (Port 25/2525)' }
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleTestConnection = async () => {
        // Validate required fields
        if (!formData.host || !formData.port || !formData.encryption_type) {
            setTestResult({ status: 'error', message: 'Please fill in Host, Port, and Encryption fields first' });
            setTimeout(() => setTestResult(null), 3000);
            return;
        }

        setTestingConnection(true);
        setTestResult(null);

        try {
            const response = await fetch('/api/test-smtp', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    host: formData.host,
                    port: formData.port,
                    username: formData.username,
                    password: formData.password,
                    encryption_type: formData.encryption_type
                })
            });

            const result = await response.json();

            if (result.success) {
                setTestResult({ status: 'success', message: result.message });
            } else {
                setTestResult({ status: 'error', message: result.message });
            }
        } catch (err) {
            setTestResult({ status: 'error', message: 'Connection test failed: ' + err.message });
        } finally {
            setTestingConnection(false);
            // Reset result after 5 seconds
            setTimeout(() => setTestResult(null), 5000);
        }
    };

    const handlePortChange = (selectedOption) => {
        const port = selectedOption ? selectedOption.value : null;
        let autoEncryption = null;
        
        // Auto-select encryption based on port
        if (port === 465) {
            autoEncryption = 'ssl';
        } else if (port === 587) {
            autoEncryption = 'tls';
        } else if (port === 25 || port === 2525) {
            autoEncryption = 'none';
        }
        
        setFormData(prev => ({
            ...prev,
            port: port,
            encryption_type: autoEncryption
        }));
    };

    const handleEncryptionChange = (selectedOption) => {
        const encryptionType = selectedOption ? selectedOption.value : null;
        let autoPort = null;
        
        // Auto-select port based on encryption type
        if (encryptionType === 'ssl') {
            autoPort = 465;
        } else if (encryptionType === 'tls') {
            autoPort = 587;
        } else if (encryptionType === 'none') {
            autoPort = 25; // Default for no encryption
        }
        
        setFormData(prev => ({
            ...prev,
            encryption_type: encryptionType,
            port: autoPort
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await smtpAPI.create(formData);
            toast.success('SMTP record created successfully!', {
                position: 'top-center',
                autoClose: 2000,
                theme: 'colored',
                style: {
                    background: '#028c00',
                    color: 'white'
                }
            });
            setFormData({
                name: '',
                host: '',
                port: null,
                username: '',
                password: '',
                encryption_type: null
            });
        } catch (err) {
            toast.error('Failed to create SMTP record: ' + err.message);
        } finally {
            setLoading(false);
        }
    };
    return(
        <>
            <div id="content">
                <div className="container" style={{marginTop:"20px"}}>
                    
                    <div className="card panel-primary caro" style={{height:"auto"}}>
                        <div className="card-header" style={{fontWeight: "bold",fontSize:"14px"}}>Add SMTP Record</div>
                        <div className="card-body bg-light" id="cardbod">
                            <div className="d-flex justify-content-end mb-3">
                                <button 
                                    className="btn btn-outline-primary btn-sm shd"
                                    
                                    onClick={() => router.push('/manage-smtp-records')}
                                >
                                    <i className="bi bi-arrow-left me-1"></i> Back to Manage SMTP Records
                                </button>
                            </div>
                            <form className="container mt-4" onSubmit={handleSubmit}>
                                <div className="row mb-3">
                                    <div className="col-md-4 col-sm-6 mb-4">
                                        <label htmlFor="name" className="form-label">SMTP Record Name</label>
                                        <input 
                                            type="text" 
                                            className="form-control foctl" 
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            placeholder="Enter SMTP record name" 
                                            required
                                        />
                                    </div>
                                    <div className="col-md-4 col-sm-6 mb-4">
                                        <label htmlFor="host" className="form-label">SMTP Server / Host</label>
                                        <input 
                                            type="text" 
                                            className="form-control foctl" 
                                            id="host"
                                            name="host"
                                            value={formData.host}
                                            onChange={handleInputChange}
                                            placeholder="Enter SMTP host (e.g., smtp.server.com)" 
                                            required
                                        />
                                    </div>
                                    <div className="col-md-4 col-sm-6 mb-4">
                                        <label htmlFor="port" className="form-label">SMTP Port</label>
                                        <Select
                                            id="port"
                                            options={portOptions}
                                            value={portOptions.find(option => option.value === formData.port)}
                                            onChange={handlePortChange}
                                            placeholder="Select port"
                                            styles={{ 
                                                control: base => ({ ...base,
                                                    borderRadius: 0,
                                                    border: "1px solid royalblue",
                                                    fontWeight: "bold",
                                                    minWidth: "100%" 
                                                })
                                            }}
                                            required
                                        />
                                        <small className="text-muted">Port auto-selected based on encryption, but can be changed manually</small>
                                    </div>
                                
                                    <div className="col-md-4 col-sm-6 mb-4">
                                        <label htmlFor="username" className="form-label">Username</label>
                                        <input 
                                            type="text" 
                                            className="form-control foctl" 
                                            id="username"
                                            name="username"
                                            value={formData.username}
                                            onChange={handleInputChange}
                                            placeholder="Enter SMTP username" 
                                        />
                                    </div>
                                    <div className="col-md-4 col-sm-6 mb-4">
                                        <label htmlFor="password" className="form-label">Password</label>
                                        <div className="input-group">
                                            <input 
                                                type={showPassword ? "text" : "password"} 
                                                className="form-control foctl"
                                                style={{borderRight: 'none'}}
                                                id="password"
                                                name="password"
                                                value={formData.password}
                                                onChange={handleInputChange}
                                                placeholder="Enter SMTP password" 
                                            />
                                            <button 
                                                className="btn btn-primary"
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                            >
                                                <i className={`bi ${showPassword ?'bi-eye': 'bi-eye-slash'}`}></i>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="col-md-4 col-sm-6 mb-4">
                                        <label htmlFor="encryption" className="form-label">Encryption</label>
                                        <Select
                                            id="encryption"
                                            options={encryptionOptions}
                                            value={encryptionOptions.find(option => option.value === formData.encryption_type)}
                                            onChange={handleEncryptionChange}
                                            placeholder="Select encryption type"
                                            styles={{ 
                                                control: base => ({ ...base,
                                                    borderRadius: 0,
                                                    border: "1px solid royalblue",
                                                    fontWeight: "bold",
                                                    minWidth: "100%" 
                                                })
                                            }}
                                            required
                                        />
                                    </div>
                                </div>
                                
                                {testResult && (
                                    <div className="row mb-3">
                                        <div className="col-12">
                                            <div className={`alert ${testResult.status === 'success' ? 'alert-success' : 'alert-danger'} alert-dismissible fade show`} role="alert">
                                                {testResult.message}
                                                <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close" onClick={() => setTestResult(null)}></button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                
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
                                                    Creating...
                                                </>
                                            ) : (
                                                'Create Record'
                                            )}
                                        </button>
                                        <button 
                                            type="button"
                                            className="btn shd btn-sm"
                                            style={{backgroundColor: '#001f3f', color: 'white',float:"right",marginRight:"3px"}}
                                            onClick={handleTestConnection}
                                            disabled={testingConnection}
                                        >
                                            {testingConnection ? (
                                                <>
                                                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                                    Testing...
                                                </>
                                            ) : (
                                                'Test Connection'
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );

}
export default AddSMTPRecord;
