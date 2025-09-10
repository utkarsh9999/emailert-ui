import React from "react";

export const Navbar=()=>{
    const isMobile = window.innerWidth < 576;
    return(
        <>
            <nav
                className="navbar navbar-expand-md fixed-top"
                style={{ backgroundImage: "linear-gradient( to top, white, lightgrey)",
                    boxShadow:"0px 0px 20px -13px rgba(0,0,0,0.75)",
                }}
            >
                <div className="container">
                    <a className="navbar-brand" href="#">
                        Emailert
                    </a>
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
                            {/*<li className="nav-item">
                                <a className="nav-link active" href="#">
                                    First Item
                                </a>
                            </li>
                            */}
                        </ul>
                        <ul className="navbar-nav ms-auto">
                            <li className="nav-item dropdown">
                                <a
                                    className=" nav-link d-flex align-items-center"
                                    aria-expanded="false"
                                    data-bs-toggle="dropdown"
                                    href="#"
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
                                </a>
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
                                    <a className="dropdown-item" href="#">
                                        First Item
                                    </a>
                                    <a className="dropdown-item" href="#">
                                        Second Item
                                    </a>
                                    <a className="dropdown-item" href="#">
                                        Third Item
                                    </a>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </>
    )
}
