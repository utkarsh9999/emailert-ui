import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { smtpAPI } from '../../lib/api';
import { toast } from 'react-toastify';

const ManageSMTPRecords = () => {
    const router = useRouter();
    const [smtpRecords, setSmtpRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [testingConnection, setTestingConnection] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchSmtpRecords();
    }, []);

    const fetchSmtpRecords = async () => {
        try {
            setLoading(true);
            const data = await smtpAPI.getAll();
            setSmtpRecords(data);
            setError(null);
        } catch (err) {
            setError('Failed to fetch SMTP records');
            console.error('Error fetching SMTP records:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (smtpId) => {
        try {
            await smtpAPI.delete(smtpId);
            toast.success('SMTP record deleted successfully!', {
                position: 'bottom-right'
            });
            fetchSmtpRecords(); // Refresh the list
        } catch (err) {
            toast.error('Failed to delete SMTP record: ' + err.message, {
                position: 'bottom-right'
            });
        }
    };

    const handleTestConnection = async (smtpId) => {
        setTestingConnection({ id: smtpId, status: 'loading' });
        
        try {
            // Find the SMTP record from the current list
            const record = smtpRecords.find(r => r.id === smtpId);
            if (!record) {
                throw new Error('SMTP record not found');
            }

            const response = await fetch('/api/test-smtp', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    host: record.host,
                    port: record.port,
                    username: record.username,
                    password: record.password,
                    encryption_type: record.encryption_type
                })
            });

            const result = await response.json();

            if (result.success) {
                setTestingConnection({ id: smtpId, status: 'success' });
                // Reset after 3 seconds
                setTimeout(() => {
                    setTestingConnection(null);
                }, 3000);
            } else {
                setTestingConnection({ id: smtpId, status: 'failed' });
                setTimeout(() => {
                    setTestingConnection(null);
                }, 3000);
            }
        } catch (err) {
            setTestingConnection({ id: smtpId, status: 'failed' });
            setTimeout(() => {
                setTestingConnection(null);
            }, 3000);
        }
    };

    const handleToggleActive = async (smtpId, currentStatus) => {
        try {
            await smtpAPI.update(smtpId, { is_active: !currentStatus });
            fetchSmtpRecords(); // Refresh the list
        } catch (err) {
            toast.error('Failed to update SMTP record: ' + err.message);
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString() + ' ' + new Date(dateString).toLocaleTimeString();
    };

    return (
        <>
            <div id="content">
                <div className="container" style={{ marginTop: "20px" }}>
                    <div className="card panel-primary caro" style={{ height: "auto" }}>
                        <div className="card-header d-flex justify-content-between align-items-center" style={{ fontWeight: "bold", fontSize: "14px" }}>
                            Manage SMTP Records
                            <button className="btn btn-sm btn-outline-light" onClick={fetchSmtpRecords}>
                                <i className="bi bi-arrow-clockwise me-1"></i> Refresh
                            </button>
                        </div>
                        <div className="card-body bg-light" id="cardbod">
                            {loading ? (
                                <div className="text-center py-4">
                                    <div className="spinner-border" role="status">
                                        <span className="visually-hidden">Loading...</span>
                                    </div>
                                    <p className="mt-2">Loading SMTP records...</p>
                                </div>
                            ) : error ? (
                                <div className="alert alert-danger" role="alert">
                                    {error}
                                    <button className="btn btn-sm btn-outline-danger ms-2" onClick={fetchSmtpRecords}>
                                        Retry
                                    </button>
                                </div>
                            ) : smtpRecords.length === 0 ? (
                                <div className="text-center py-4">
                                    <p>No SMTP records found. Create your first SMTP configuration!</p>
                                    <button 
                                        className="btn btn-success btn-sm shd"
                                        onClick={() => router.push('/add-smtp-record')}
                                    >
                                        <i className="bi bi-plus-circle me-1"></i> Add SMTP Record
                                    </button>
                                </div>
                            ) : (
                                <div className="table-responsive">
                                    <table className="table table-striped table-hover">
                                        <thead className="table-dark">
                                            <tr>
                                                <th scope="col" style={{minWidth:'50px'}}>#</th>
                                                <th scope="col" style={{minWidth:'150px'}}>Name</th>
                                                <th scope="col" style={{minWidth:'200px'}}>Host</th>
                                                <th scope="col" style={{minWidth:'80px'}}>Port</th>
                                                <th scope="col" style={{minWidth:'150px'}}>Username</th>
                                                <th scope="col" style={{minWidth:'120px'}}>Encryption</th>
                                                <th scope="col" style={{minWidth:'150px'}}>Status</th>
                                                <th scope="col" style={{minWidth:'150px'}}>Created</th>
                                                <th scope="col" style={{minWidth:'250px'}}>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {smtpRecords.map((record, index) => (
                                                <tr key={record.id}>
                                                    <th scope="row">{index + 1}</th>
                                                    <td>
                                                        <strong>{record.name}</strong>
                                                    </td>
                                                    <td>
                                                        <code>{record.host}</code>
                                                    </td>
                                                    <td>
                                                        <span className="badge bg-info text-dark">{record.port}</span>
                                                    </td>
                                                    <td>
                                                        {record.username ? (
                                                            <small>{record.username}</small>
                                                        ) : (
                                                            <span className="text-muted">Not set</span>
                                                        )}
                                                    </td>
                                                    <td>
                                                        <span className={`badge bg-${record.encryption_type === 'ssl' ? 'primary' : record.encryption_type === 'tls' ? 'success' : 'secondary'}`}>
                                                            {record.encryption_type.toUpperCase()}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <div className="form-check form-switch">
                                                            <input
                                                                className="form-check-input"
                                                                type="checkbox"
                                                                id={`active-${record.id}`}
                                                                checked={record.is_active}
                                                                onChange={() => handleToggleActive(record.id, record.is_active)}
                                                            />
                                                            <label className="form-check-label" htmlFor={`active-${record.id}`}>
                                                                {record.is_active ? (
                                                                    <span className="badge bg-success">Active</span>
                                                                ) : (
                                                                    <span className="badge bg-secondary">Inactive</span>
                                                                )}
                                                            </label>
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <small className="text-muted">{formatDate(record.created_at)}</small>
                                                    </td>
                                                    <td>
                                                        <div className="btn-group" role="group">
                                                            {testingConnection?.id === record.id && testingConnection?.status === 'loading' ? (
                                                                <button
                                                                    className="btn btn-sm btn-primary rounded-0"
                                                                    style={{marginRight:"3px"}}
                                                                    disabled
                                                                >
                                                                    <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
                                                                    Testing...
                                                                </button>
                                                            ) : testingConnection?.id === record.id && testingConnection?.status === 'success' ? (
                                                                <button
                                                                    className="btn btn-sm btn-success rounded-0"
                                                                    style={{marginRight:"3px"}}
                                                                    disabled
                                                                >
                                                                    <i className="bi bi-check-lg text-white"></i> Success
                                                                </button>
                                                            ) : testingConnection?.id === record.id && testingConnection?.status === 'failed' ? (
                                                                <button
                                                                    className="btn btn-sm btn-danger rounded-0"
                                                                    style={{marginRight:"3px"}}
                                                                    disabled
                                                                >
                                                                    <i className="bi bi-x-lg text-white"></i> Failed
                                                                </button>
                                                            ) : (
                                                                <button
                                                                    className="btn btn-sm btn-primary  rounded-0"
                                                                    style={{marginRight:"3px"}}
                                                                    title="Test Connection"
                                                                    onClick={() => handleTestConnection(record.id)}
                                                                >
                                                                    Test Connection
                                                                </button>
                                                            )}
                                                            <button
                                                                className="btn btn-sm btn-success rounded-0"
                                                                title="Edit SMTP Record"
                                                                style={{marginRight:"3px"}}
                                                                onClick={() => router.push(`/edit-smtp-record/${record.id}`)}
                                                            >
                                                                <i className="bi bi-pencil"></i>
                                                            </button>
                                                            
                                                            <button
                                                                className="btn btn-sm btn-danger  rounded-0"
                                                                title="Delete SMTP Record"
                                                                onClick={() => handleDelete(record.id)}
                                                            >
                                                                <i className="bi bi-trash"></i>
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ManageSMTPRecords;
