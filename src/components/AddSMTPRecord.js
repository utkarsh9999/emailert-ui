import React, {useState} from "react";
import {Navbar} from "./subcomponents/Navbar";
import {Sidebar} from "./subcomponents/Sidebar";
import Select from 'react-select'

const AddSMTPRecord=() => {
    const [campaignList,set_campaignList]=useState([1,2,3,4,5]);
    const [SMTPRecords, SetSMTPRecords] = useState([
        { value: 'SMTPRecord 1', label: 'SMTPRecord 1' },
        { value: 'SMTPRecord 2', label: 'SMTPRecord 2' },
        { value: 'SMTPRecord 3', label: 'SMTPRecord 3' }
    ]);
    const [ContactList, SetContactList] = useState([
        { value: 'ContactList 1', label: 'ContactList 1' },
        { value: 'ContactList 2', label: 'ContactList 2' },
        { value: 'ContactList 3', label: 'ContactList 3' }
    ]);
    const [TemplateList, SetTemplateList] = useState([
        { value: 'TemplateList 1', label: 'TemplateList 1' },
        { value: 'TemplateList 2', label: 'TemplateList 2' },
        { value: 'TemplateList 3', label: 'TemplateList 3' }
    ]);
    return(
        <>
            <Navbar/>
            <Sidebar/>
            <div id="content">
                <div className="container" style={{marginTop:"20px"}}>
                    <div className="card panel-primary caro" style={{height:"auto"}}>
                        <div className="card-header" style={{fontWeight: "bold",fontSize:"14px"}}>Add SMTP Record</div>
                        <div className="card-body bg-light" id="cardbod">
                            <div className="row">
                                <form className="container mt-4">
                                    <div className="row mb-3">
                                        <div className="col-md-3  col-sm-6 mb-4">
                                            <label htmlFor="campaignName" className="form-label">SMTP Server / Host</label>
                                            <input type="text" className="form-control foctl" id="campaignName"
                                                   placeholder="Enter Host Name" required/>
                                        </div>
                                        <div className="col-md-3  col-sm-6 mb-4">
                                            <label htmlFor="campaignName" className="form-label">SMTP Port</label>
                                            <input type="text" className="form-control foctl" id="campaignName"
                                                   placeholder="Enter Port number" required/>
                                        </div>

                                        <div className="col-md-3 col-sm-6 mb-4">
                                            <label htmlFor="smtpRecord" className="form-label">SMTP Record</label>
                                            <Select options={SMTPRecords}
                                                    styles={{ control: base => ({ ...base,
                                                            borderRadius: 0,
                                                            border:"1px solid royalblue",
                                                            fontWeight:"bold",
                                                            minWidth: "100%" }) }}
                                            />
                                        </div>
                                        <div className="col-md-3 col-sm-6 mb-4">
                                            <label htmlFor="contactList" className="form-label">Contact List</label>
                                            <Select options={ContactList}
                                                    styles={{ control: base => ({ ...base,
                                                            borderRadius: 0,
                                                            border:"1px solid royalblue",
                                                            fontWeight:"bold",
                                                            minWidth: "100%" }) }}
                                            />
                                        </div>

                                        <div className="col-md-3  col-sm-6 mb-4">
                                            <label htmlFor="templateSelect" className="form-label">Template</label>
                                            <Select
                                                styles={{ control: base => ({ ...base,
                                                        borderRadius: 0,
                                                        border:"1px solid royalblue",
                                                        fontWeight:"bold",
                                                        minWidth: "100%" }) }}
                                                options={TemplateList} />

                                        </div>
                                        <div className="col-md-12 mb-4">
                                            <label htmlFor="campaignDescription" className="form-label">Campaign
                                                Description</label>
                                            <textarea
                                                style={{resize:"none"}}
                                                className="form-control  foctl" id="campaignDescription" rows="3"
                                                placeholder="Write a short description..."></textarea>
                                        </div>
                                        <div className="col-md-12 mb-2">
                                            <button type="submit"
                                                    style={{float:"right"}}
                                                    className="btn btn-primary  shd">Create Campaign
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

}
export default AddSMTPRecord;
