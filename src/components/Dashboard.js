import React from "react";
import {Navbar} from "./subcomponents/Navbar";
import {Sidebar} from "./subcomponents/Sidebar";

const Dashboard=()=>{
    return(
        <>
            <Navbar/>
            <Sidebar/>
            <div id="content">
                <div className="container" style={{marginTop:"20px"}}></div>
            </div>
        </>
    );

}
export default Dashboard;
