import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { UserOutlined } from '@ant-design/icons';
import './Hader.css';
const Hader = () => {
  const [loginUser,setLoginUser]=useState('')
  useEffect(()=>{
    const user=JSON.parse(localStorage.getItem('user'))
    if(user){
      setLoginUser(user)
    }
  
  },[])
  return (
    <div className="custom-navbar-wrapper">
      <nav className="custom-navbar">
        <div className="custom-navbar-left">
          <Link className="custom-navbar-brand" to="/">EXPENSE MANAGEMENT</Link>
          <Link className="custom-navbar-link" to="/">Home</Link>
        </div>
        <div className="custom-navbar-right">
          {loginUser && (
            <span className="custom-navbar-user">{loginUser.username || loginUser.name || 'User'}</span>
          )}
          <UserOutlined className="custom-navbar-usericon" />
        </div>
      </nav>
    </div>
  )
}

export default Hader
