import React, { useState,useEffect } from "react";
import { Navbar } from "./subcomponents/Navbar";
import { Sidebar } from "./subcomponents/Sidebar";
import 'rsuite/Table/styles/index.css';
import { Table, Input, IconButton, Button, InputNumber, DatePicker } from 'rsuite';
import { VscEdit, VscSave, VscRemove } from 'react-icons/vsc';

const { Column, HeaderCell, Cell } = Table;

const styles = `
    .table-cell-editing .rs-table-cell-content {
      padding: 4px;
    }
    .table-cell-editing .rs-input {
      width: 100%;
    }
    .editable-table{
        font-size:13px !important;
        font-weight:bold;
    }
`;

function mockUsers(count) {
    return Array.from({ length: count }, (_, index) => ({
        id: index + 1,
        name: `User ${index + 1}`,
        email: `user${index + 1}@example.com`,
        phone: `555-${Math.floor(1000 + Math.random() * 9000)}`,
        status: null
    }));
}

const AddContactList = () => {
    useEffect(() => {
        import('rsuite/dist/rsuite.min.css');
    }, []);
    const [data, setData] = useState(mockUsers(3));

    const handleChange = (id, key, value) => {
        const nextData = [...data];
        nextData.find(item => item.id === id)[key] = value;
        setData(nextData);
    };

    const handleEdit = (id) => {
        const nextData = [...data];
        const item = nextData.find(item => item.id === id);
        item.status = item.status ? null : "EDIT";
        setData(nextData);
    };

    const handleRemove = (id) => {
        setData(data.filter(item => item.id !== id));
    };

    const handleAddRow = () => {
        setData([
            {
                id: data.length + 1,
                name: "",
                email: "",
                phone: "",
                status: "EDIT"
            },
            ...data
        ]);
    };

    return (
        <>
            <style>{styles}</style>
            <Navbar />
            <Sidebar />
            <div id="content">
                <div className="container" style={{ marginTop: "30px" }}>
                    <div className="card panel-primary caro" style={{ height: "auto", marginBottom: "40px" }}>
                        <div className="card-header" style={{ fontWeight: "bold", fontSize: "14px" }}>
                            Add Contact List
                        </div>
                        <div className="card-body bg-light" id="cardbod">
                            <div className="row">
                                <form className="container mt-4">
                                    <div className="row mb-3">
                                        <div className="col-md-6 mb-4">
                                            <label htmlFor="ContactList" className="form-label">Contact List Name</label>
                                            <input type="text" className="form-control foctl" id="ContactList"
                                                   placeholder="Enter contact list name" required />
                                        </div>
                                        <div className="col-md-6 mb-4">
                                            <label htmlFor="ContactListdesc" className="form-label">Contact List Description</label>
                                            <input type="text" className="form-control foctl" id="ContactListdesc"
                                                   placeholder="Enter contact list description" required />
                                        </div>
                                        <div className="col-md-12 mb-4">
                                            <div className="underline-tabs mb-2">
                                                <ul className="nav nav-tabs" id="underlineTabs" role="tablist">
                                                    <li className="nav-item" role="presentation">
                                                        <button className="nav-link active" id="home-tab2"
                                                                data-bs-toggle="tab" data-bs-target="#csvfile"
                                                                type="button" role="tab">
                                                            Upload CSV File
                                                        </button>
                                                    </li>
                                                    <li className="nav-item" role="presentation">
                                                        <button className="nav-link" id="profile-tab2"
                                                                data-bs-toggle="tab" data-bs-target="#url"
                                                                type="button" role="tab">
                                                            Add Data
                                                        </button>
                                                    </li>
                                                </ul>
                                                <div className="tab-content" id="underlineTabsContent">
                                                    <div className="tab-pane fade show active" id="csvfile"
                                                         role="tabpanel">
                                                        <label htmlFor="csvFile" className="form-label mt-4">Contact List (.csv file)</label>
                                                        <input
                                                            type="file"
                                                            className="form-control foctl"
                                                            id="csvFile"
                                                            accept=".csv"
                                                            required
                                                        />
                                                    </div>
                                                    <div className="tab-pane fade" id="url" role="tabpanel">
                                                        <div className="card" style={{ width: "100%", marginTop: "10px" }}>
                                                            <div className="card-body">
                                                                <label className="form-label mt-1">Add Contacts</label>

                                                                <Button className="mb-2" onClick={handleAddRow}>
                                                                    + Add New Row
                                                                </Button>

                                                                <Table

                                                                    height={300}
                                                                    data={data}
                                                                    bordered
                                                                    cellBordered
                                                                    className="editable-table"
                                                                >
                                                                    <Column flexGrow={1}>
                                                                        <HeaderCell>Name</HeaderCell>
                                                                        <EditableCell
                                                                            dataKey="name"
                                                                            dataType="string"
                                                                            onChange={handleChange}
                                                                            onEdit={handleEdit}
                                                                        />
                                                                    </Column>

                                                                    <Column flexGrow={1}>
                                                                        <HeaderCell>Email</HeaderCell>
                                                                        <EditableCell
                                                                            dataKey="email"
                                                                            dataType="string"
                                                                            onChange={handleChange}
                                                                            onEdit={handleEdit}
                                                                        />
                                                                    </Column>

                                                                    <Column flexGrow={1}>
                                                                        <HeaderCell>Phone</HeaderCell>
                                                                        <EditableCell
                                                                            dataKey="phone"
                                                                            dataType="string"
                                                                            onChange={handleChange}
                                                                            onEdit={handleEdit}
                                                                        />
                                                                    </Column>

                                                                    <Column width={100}>
                                                                        <HeaderCell>Action</HeaderCell>
                                                                        <ActionCell
                                                                            dataKey="id"
                                                                            onEdit={handleEdit}
                                                                            onRemove={handleRemove}
                                                                        />
                                                                    </Column>
                                                                </Table>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-12 mb-1">
                                            <button
                                                type="submit"
                                                style={{ float: "right" }}
                                                className="btn btn-primary shd"
                                            >
                                                Create Contact List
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

function toValueString(value, dataType) {
    return dataType === 'date' ? value?.toLocaleDateString() : value;
}

const fieldMap = {
    string: Input,
    number: InputNumber,
    date: DatePicker
};

const EditableCell = ({ rowData, dataType, dataKey, onChange, onEdit, ...props }) => {
    const editing = rowData.status === 'EDIT';
    const Field = fieldMap[dataType];
    const value = rowData[dataKey];
    const text = toValueString(value, dataType);

    return (
        <Cell
            {...props}
            className={editing ? 'table-cell-editing' : ''}
            onDoubleClick={() => onEdit?.(rowData.id)}
        >
            {editing ? (
                <Field
                    defaultValue={value}
                    onChange={value => onChange?.(rowData.id, dataKey, value)}
                />
            ) : (
                text
            )}
        </Cell>
    );
};

const ActionCell = ({ rowData, dataKey, onEdit, onRemove, ...props }) => {
    return (
        <Cell {...props} style={{ padding: '6px', display: 'flex', gap: '4px' }}>
            <IconButton
                appearance="subtle"
                icon={rowData.status === 'EDIT' ? <VscSave /> : <VscEdit />}
                onClick={() => onEdit(rowData.id)}
            />
            <IconButton
                appearance="subtle"
                icon={<VscRemove />}
                color="red"
                onClick={() => onRemove(rowData.id)}
            />
        </Cell>
    );
};

export default AddContactList;
