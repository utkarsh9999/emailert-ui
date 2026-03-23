import React, { useState} from "react";
import campaign from "../../icons/campaigning.svg";
import contact from "../../icons/contact-list.svg"
import smtp from "../../icons/smtp.svg";
import home from "../../icons/home.svg";
import emailtemplate from "../../icons/email-template.svg";
import { FaAngleDown } from "react-icons/fa";
import { useRouter } from "next/router";
export const Sidebar=()=>{
    const router = useRouter();
    const [sidebarClass,Set_sidebarClass]=useState('sidebar not-expanded');
    const [sidebarListMenuNames,Set_sidebarListMenuNames]=useState('sidebarmenu-list-names noshow');
    const toggleSidebar=()=>{
        const sidebar=document.getElementById('sidebar');
        if(sidebarClass==="sidebar not-expanded"){
            Set_sidebarClass("sidebar expanded");
            Set_sidebarListMenuNames('sidebarmenu-list-names');
        }
    }
    const sidebarClose=()=>{
        const sidebar=document.getElementById('sidebar');
        if(sidebarClass==="sidebar expanded"){
            Set_sidebarClass("sidebar not-expanded");
            Set_sidebarListMenuNames('sidebarmenu-list-names noshow');
        }
    }
    const open_submenu2=(id)=>{
        const sublist2=document.getElementById(id);
        if(sublist2.className==="sidebar-sublist not-expd"){
            sublist2.className="sidebar-sublist expd2";
        }
    }
    const close_submenu2=(id)=>{
        const sublist2=document.getElementById(id);
        if(sublist2.className==="sidebar-sublist expd2"){
            sublist2.className="sidebar-sublist not-expd";
        }
    }
    return(
        <>
            <aside id="sidebar" className={sidebarClass}

                   onMouseLeave={sidebarClose}
                   onMouseMove={toggleSidebar}
                   onMouseEnter={toggleSidebar}>
                <div
                    id="topDiv"
                    style={{
                        marginTop: "23px",
                        display: "flex",
                        alignItems: "center",
                        paddingLeft: "10px",
                        gap: "10px"
                    }}
                >
                    <div
                        className="nav-link d-flex align-items-center"
                        style={{
                            padding: 0,
                            borderRadius: "50%",
                            marginLeft:"11px",
                            width: "45px",
                            minWidth:"45px",
                            height: "45px",
                            boxShadow: "0px 0px 2.5px 2.5px lightgray",
                            backgroundImage:
                                "url('https://static.vecteezy.com/system/resources/previews/036/280/651/non_2x/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-illustration-vector.jpg')",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundRepeat: "no-repeat"
                        }}
                    ></div>
                    <span
                        className={`sidebar-greeting ${sidebarListMenuNames}`}
                        style={{
                            fontSize: "14px",
                            fontWeight: 500,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            transition: "opacity 0.3s ease, width 0.3s ease",
                            opacity: sidebarClass === "sidebar not-expanded" ? 0 : 1,
                            width: sidebarClass === "sidebar not-expanded" ? 0 : "auto"
                        }}
                    >
                      Hello Num
                    </span>
                </div>
                <ul className="sidebar-nav"  style={{marginTop:"20px",fontSize:"13px"}}>
                    <li className="sidebar-item" onClick={() => router.push('/dashboard')}>
                        <div id="linkhome" className="sidebar-item-link">
                            <img alt="" src={home?.src || home} id="clickable" className="img-responsive marlef" width={15}/>
                            <span className={sidebarListMenuNames}>&nbsp;&nbsp;&nbsp;Home</span>
                        </div>
                    </li>

                    <li className="sidebar-item" id="lino1"
                        onMouseLeave={(e)=>close_submenu2("sublist")}
                        onMouseEnter={(e)=>open_submenu2("sublist")}
                    >
                        {/*<Link to='/Trading' className="sidebar-item-link">TradesPhysicals</Link>*/}
                        <div id="link1" className="sidebar-item-link">
                            <img alt="" src={campaign?.src || campaign} className="img-responsive marlef" width={15} />
                            <span className={sidebarListMenuNames}>&nbsp;&nbsp;&nbsp;Campaigns&nbsp;
                                {/*<FaAngleDown/>*/}
                                <FaAngleDown/></span>
                        </div>
                        <ul id="sublist" className="sidebar-sublist not-expd">
                            <li onClick={() => router.push('/add-campaign')}
                                className="sidebar-sublist-item">
                                <i className="bi bi-caret-right-fill"></i>&nbsp;&nbsp;
                                Add Campaign</li>
                            <li onClick={() => router.push('/manage-campaigns')}
                                className="sidebar-sublist-item">
                                <i className="bi bi-caret-right-fill"></i>&nbsp;&nbsp;
                                Manage Campaigns</li>
                        </ul>
                    </li>

                    <li className="sidebar-item"
                        onMouseLeave={(e)=>close_submenu2("sublist2")}
                        onMouseEnter={(e)=>open_submenu2("sublist2")}>
                        <div id="link2" className="sidebar-item-link" style={{textDecoration:"none"}}>
                            <img alt="" src={contact?.src || contact} className="img-responsive marlef" width={15} />
                            <span className={sidebarListMenuNames}>&nbsp;&nbsp;&nbsp;Contact Lists&nbsp;
                                <FaAngleDown/></span>
                        </div>
                        <ul id="sublist2" className="sidebar-sublist not-expd">
                            <li className="sidebar-sublist-item"
                                onClick={() => router.push('/add-contact-list')}>
                                <i className="bi bi-caret-right-fill"></i>&nbsp;&nbsp;
                                Add Contact List</li>
                            <li className="sidebar-sublist-item"
                                onClick={() => router.push('/manage-contact-list')}
                            >
                                <i className="bi bi-caret-right-fill"></i>&nbsp;&nbsp;
                                Manage Contact Lists</li>
                        </ul>
                    </li>
                    <li className="sidebar-item"
                        onMouseLeave={(e)=>close_submenu2("sublist3")}
                        onMouseEnter={(e)=>open_submenu2("sublist3")}
                    >
                        <div id="link3" className="sidebar-item-link">
                            <img alt="" src={smtp?.src || smtp} className="img-responsive marlef" width={15} />
                            <span className={sidebarListMenuNames}>&nbsp;&nbsp;&nbsp;SMTP Record&nbsp;
                                <FaAngleDown/></span>
                        </div>
                        <ul id="sublist3" className="sidebar-sublist not-expd">
                            <li className="sidebar-sublist-item"
                                onClick={() => router.push('/add-smtp-record')}
                            >
                                <i className="bi bi-caret-right-fill"></i>&nbsp;&nbsp;Add SMTP Record</li>
                            <li className="sidebar-sublist-item">
                                <i className="bi bi-caret-right-fill"></i>&nbsp;&nbsp;Manage SMTP Records</li>
                        </ul>
                    </li>
                    <li className="sidebar-item"
                        onMouseLeave={(e)=>close_submenu2("sublist4")}
                        onMouseEnter={(e)=>open_submenu2("sublist4")}
                    >
                        <div id="link3" className="sidebar-item-link">
                            <img alt="" src={emailtemplate?.src || emailtemplate} className="img-responsive marlef" width={15} />
                            <span className={sidebarListMenuNames}>&nbsp;&nbsp;&nbsp;Email Templates&nbsp;
                                <FaAngleDown/></span>
                        </div>
                        <ul id="sublist4" className="sidebar-sublist not-expd">
                            <li className="sidebar-sublist-item"
                                onClick={() => router.push('/add-template')}>
                                <i className="bi bi-caret-right-fill"></i>&nbsp;&nbsp;Add Email Template</li>
                            <li className="sidebar-sublist-item"
                                onClick={() => router.push('/manage-templates')}>
                                <i className="bi bi-caret-right-fill"></i>&nbsp;&nbsp;Manage Email Templates</li>
                        </ul>
                    </li>
                </ul>
            </aside>
        </>
    )
};
