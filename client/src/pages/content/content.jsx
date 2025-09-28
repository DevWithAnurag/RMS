import React from 'react'
import './content.css'
import { Link } from 'react-router-dom'
const content = () => {
    return (
        <>
            <div className="content-con">
                <div className="content-item text">
                    <div className="heading">
                        <h1>Welcome to ,<span>RMS</span> </h1>
                    </div>
                    <div className="para"><p>
                        Through our Restaurant Management System (RMS), we aim to digitally empower restaurants by providing them with efficient tools to manage orders, menus, payments, and customer experiences. By streamlining daily operations, RMS helps restaurants reduce errors, improve service quality, and make data-driven decisions—ultimately fostering growth, customer satisfaction, and long-term business sustainability.

                    </p></div>
                    <div className="btn">
                        <button><Link to="/login/admin" style={{ color: 'white' }}>Login As Employee</Link></button>
                    </div>
                </div>
                <div className="content-item image">
                    <img src="src\assets\Home-image.png" alt="Plate" width="100%" />
                </div>
            </div>
        </>
    )
}

export default content
