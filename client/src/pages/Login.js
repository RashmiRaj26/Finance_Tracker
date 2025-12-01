import React, { useState, useEffect } from 'react';
import './login.css';
import { Button, Form, Input, message } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Loadspinner from '../components/Loadspinner';

const Login = () => {
  const [Loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Redirect the user to the home page if already logged in
  const onFinish = async (values) => {
    try {
      setLoading(true);
      const { data } = await axios.post("http://localhost:3002/api/v1/users/login", values);
      setLoading(false);
      message.success('Login successful');
      localStorage.setItem('user', JSON.stringify({ ...data.user, password: '' }));  // Store user data in localStorage
      navigate('/');  // Redirect to home page after successful login
    } catch (error) {
      setLoading(false);
      message.error("Something went wrong");
    }
  };

  const onFinishFailed = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };

  return (
    <div className='login-page'>
      <div className="login-container">
        {Loading && <Loadspinner />}

        <Form layout="vertical"
              name="basic"
              onFinish={onFinish}
              onFinishFailed={onFinishFailed}
              autoComplete="off"
        >
          <h3>BudgetBuddy : Track Smart, Spend Wise!</h3>
          <br />
          <div className="input-field">
            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: 'Please provide us your email' },
              ]}
            >
              <Input />
            </Form.Item>
          </div>
          <div className="input-field">
            <Form.Item
              label="Password"
              name="password"
              rules={[
                { required: true, message: 'Please set your password' },
              ]}
            >
              <Input.Password />
            </Form.Item>
          </div>
          <div className='d-flex'>
            <Link to="/register">
              No Account? Click here to Register
            </Link>
          </div>
          <br />
          <Form.Item label={null}>
            <Button type="primary" htmlType="submit">
              Login
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default Login;
