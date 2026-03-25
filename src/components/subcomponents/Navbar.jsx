import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import campaign from "../../icons/campaigning.svg";
import contact from "../../icons/contact-list.svg";
import smtp from "../../icons/smtp.svg";
import home from "../../icons/home.svg";
import emailtemplate from "../../icons/email-template.svg";

export const Navbar=()=>{
    const [isMobile, setIsMobile] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const updateIsMobile = () => setIsMobile(window.innerWidth < 576);
        updateIsMobile();
        window.addEventListener("resize", updateIsMobile);
        return () => window.removeEventListener("resize", updateIsMobile);
    }, []);
    return(
        <>
            <nav
                className="navbar navbar-expand-md fixed-top"
                style={{ backgroundImage: "linear-gradient( to top, white, lightgrey)",
                    boxShadow:"0px 0px 20px -13px rgba(0,0,0,0.75)",fontWeight:"bold"
                }}
            >
                <div className="container">
                    <span className="navbar-brand">
                        Emailert
                    </span>
                    <button
                        data-bs-toggle="collapse"
                        className="navbar-toggler"
                        data-bs-target="#navcol-1"
                    >
                        <span className="visually-hidden">Toggle navigation</span>
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse" id="navcol-1">
                        <ul className="navbar-nav">
                            <li className="nav-item" style={{marginLeft:"0px"}}>
                                <button
                                    type="button"
                                    
                                    className="nav-link d-flex align-items-center gap-2 text-dark fw-bold"
                                    onClick={() => router.push("/dashboard")}
                                >
                                    <img
                                        alt=""
                                        src={home?.src || home}
                                        className="img-responsive "
                                        width={15}
                                    />
                                    <span>Home</span>
                                </button>
                            </li>

                            <li className="nav-item dropdown">
                                <button
                                    type="button"
                                    className="nav-link dropdown-toggle d-flex align-items-center gap-2 text-dark"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    <img
                                        alt=""
                                        src={campaign?.src || campaign}
                                        className="img-responsive "
                                        width={15}
                                    />
                                    <span>Campaigns</span>
                                </button>
                                <ul className="dropdown-menu">
                                    <li>
                                        <button
                                            type="button"
                                            className="dropdown-item"
                                            onClick={() => router.push("/add-campaign")}
                                        >
                                            Add Campaign
                                        </button>
                                    </li>
                                    <li>
                                        <button
                                            type="button"
                                            className="dropdown-item"
                                            onClick={() => router.push("/manage-campaigns")}
                                        >
                                            Manage Campaigns
                                        </button>
                                    </li>
                                </ul>
                            </li>

                            <li className="nav-item dropdown">
                                <button
                                    type="button"
                                    className="nav-link dropdown-toggle d-flex align-items-center gap-2 text-dark"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    <img
                                        alt=""
                                        src={contact?.src || contact}
                                        className="img-responsive "
                                        width={15}
                                    />
                                    <span>Contact Lists</span>
                                </button>
                                <ul className="dropdown-menu">
                                    <li>
                                        <button
                                            type="button"
                                            className="dropdown-item"
                                            onClick={() => router.push("/add-contact-list")}
                                        >
                                            Add Contact List
                                        </button>
                                    </li>
                                    <li>
                                        <button
                                            type="button"
                                            className="dropdown-item"
                                            onClick={() => router.push("/manage-contact-list")}
                                        >
                                            Manage Contact Lists
                                        </button>
                                    </li>
                                </ul>
                            </li>

                            <li className="nav-item dropdown">
                                <button
                                    type="button"
                                    className="nav-link dropdown-toggle d-flex align-items-center gap-2 text-dark"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    <img
                                        alt=""
                                        src={smtp?.src || smtp}
                                        className="img-responsive "
                                        width={15}
                                    />
                                    <span>SMTP Record</span>
                                </button>
                                <ul className="dropdown-menu">
                                    <li>
                                        <button
                                            type="button"
                                            className="dropdown-item"
                                            onClick={() => router.push("/add-smtp-record")}
                                        >
                                            Add SMTP Record
                                        </button>
                                    </li>
                                    <li>
                                        <button
                                            type="button"
                                            className="dropdown-item"
                                            onClick={() => router.push("/manage-smtp-records")}
                                        >
                                            Manage SMTP Records
                                        </button>
                                    </li>
                                </ul>
                            </li>

                            <li className="nav-item dropdown">
                                <button
                                    type="button"
                                    className="nav-link dropdown-toggle d-flex align-items-center gap-2 text-dark"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    <img
                                        alt=""
                                        src={emailtemplate?.src || emailtemplate}
                                        className="img-responsive "
                                        width={15}
                                    />
                                    <span>Email Templates</span>
                                </button>
                                <ul className="dropdown-menu">
                                    <li>
                                        <button
                                            type="button"
                                            className="dropdown-item"
                                            onClick={() => router.push("/add-template")}
                                        >
                                            Add Email Template
                                        </button>
                                    </li>
                                    <li>
                                        <button
                                            type="button"
                                            className="dropdown-item"
                                            onClick={() => router.push("/manage-templates")}
                                        >
                                            Manage Email Templates
                                        </button>
                                    </li>
                                </ul>
                            </li>
                        </ul>

                        <ul className="navbar-nav ms-auto">
                            <li className="nav-item dropdown">
                                <button
                                    type="button"
                                    className=" nav-link d-flex align-items-center"
                                    aria-expanded="false"
                                    data-bs-toggle="dropdown"
                                    style={{
                                        padding: 0,
                                        borderRadius: "50%",
                                        width: "35px",
                                        boxShadow:"0px 0px 2.5px 2.5px lightgray",
                                        height: "35px",
                                        backgroundImage: "url('https://static.vecteezy.com/system/resources/previews/036/280/651/non_2x/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-illustration-vector.jpg')",
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center',
                                        backgroundRepeat: 'no-repeat'
                                    }}
                                >
                                </button>
                                <div
                                    className="dropdown-menu text-bg-light dropdown-menu-end"
                                    data-bs-theme="light"
                                    style={{
                                        boxShadow: "0px 0px 20px -14px",
                                        border: "0px solid white",
                                        fontSize: "14px",
                                        left: "auto",
                                        right: "-20px",
                                        marginTop: isMobile ? "12px" : "0px"
                                    }}
                                >
                                    <button type="button" className="dropdown-item">
                                        First Item
                                    </button>
                                    <button type="button" className="dropdown-item">
                                        Second Item
                                    </button>
                                    <button type="button" className="dropdown-item">
                                        Third Item
                                    </button>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </>
    )
}
