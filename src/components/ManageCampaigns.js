import React, {useState} from "react";
import {Navbar} from "./subcomponents/Navbar";
import {Sidebar} from "./subcomponents/Sidebar";

const ManageCampaigns=()=>{
    const [campaignList,set_campaignList]=useState([1,2,3,4,5]);
    return(
        <>
            <Navbar/>
            <Sidebar/>
            <div id="content">
                <div className="container" style={{marginTop:"20px"}}>
                    <div className="card panel-primary caro" style={{height:"auto"}}>
                        <div className="card-header" style={{fontWeight: "bold",fontSize:"14px"}}>Manage Campaigns</div>
                        <div className="card-body bg-light" id="cardbod">
                            <div className="row">
                                {
                                    campaignList.map((campaign,index)=>(
                                        <>
                                            <div className="col-lg-4 col-md-6 col-sm-12">
                                                <div className="card" style={{width:"100%",marginBottom:"20px"}}>
                                                        <div className="card-body">
                                                            <div className="btn-group dropstart" style={{float:"right",marginBottom:"20px"}}>
                                                                <button type="button"
                                                                        className="btn btn-outline-danger btn-sm shd rounded-4"
                                                                        data-bs-toggle="dropdown" aria-expanded="false">
                                                                    <i className="bi bi-three-dots-vertical"></i>
                                                                </button>
                                                                <ul className="dropdown-menu shd" style={{fontSize:"12px"}}>
                                                                    <li><a className="dropdown-item dpn" href="#">
                                                                        <i className="bi bi-play-fill" id="start" ></i>&nbsp;
                                                                        Start</a></li>
                                                                    <li><a className="dropdown-item dpn" href="#">
                                                                        <i className="bi bi-pencil-fill"  id="edit" ></i>&nbsp;
                                                                        Edit</a>
                                                                    </li>
                                                                    <li><a className="dropdown-item dpn" href="#">
                                                                        <i className="bi bi-trash-fill"  id="delete" ></i>&nbsp;
                                                                        Delete</a></li>

                                                                </ul>
                                                            </div>
                                                            <h5 className="card-title  mt-2">{campaign + index}</h5>
                                                            <p className="card-text  mt-4" style={{fontSize:"13.5px",width:"auto"}}>Some quick example text to build on
                                                                the card title and make up the bulk of the card’s
                                                                content.</p>
                                                            <a href="#" className="btn btn-primary btn-sm shd mt-4">Go somewhere</a>

                                                        </div>
                                                </div>
                                            </div>
                                        </>
                                    ))
                                }
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    );

}
export default ManageCampaigns;
