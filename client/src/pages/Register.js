import React, { useState, useEffect } from 'react';
import { message, Button, Checkbox, Form, Input } from 'antd';
import './register.css';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Loadspinner from '../components/Loadspinner';

const Register = () => {
  const navigate = useNavigate();
  const [Loading, setLoading] = useState(false);

  // Prevent already logged in users from accessing the register page
  const onFinish = async (values) => {
    try {
      setLoading(true);
      await axios.post('http://localhost:3002/api/v1/users/register', values, {
        headers: { 'Content-Type': 'application/json' }
      });
      message.success('Registration successful');
      setLoading(false);
      navigate('/login');  // Redirect to login page after successful registration
    } catch (error) {
      setLoading(false);
      message.error(error.response?.data?.message || 'Something went wrong');
    }
  };

  const onFinishFailed = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };

  return (
    <div className="register-page">
      {Loading && <Loadspinner />}
      <div className="reg">
        <Form layout="vertical" name="basic" onFinish={onFinish} onFinishFailed={onFinishFailed} autoComplete="off">
          <h3>Join BudgetBuddy: Take Control of Your Finances Today!</h3>
          <br />
          <div className="input-field">
            <Form.Item
              label="UserName"
              name="username"
              rules={[{ required: true, message: 'Please input your username!' }]}
            >
              <Input />
            </Form.Item>
          </div>
          <div className="input-field">
            <Form.Item
              label="Email"
              name="email"
              rules={[{ required: true, message: 'Please provide us your email' }]}
            >
              <Input />
            </Form.Item>
          </div>
          <div className="input-field">
            <Form.Item
              label="Password"
              name="password"
              rules={[{ required: true, message: 'Please set your password' }]}
            >
              <Input.Password />
            </Form.Item>
          </div>
          <div className="d-flex">
            <Link to="/login">Already Registered? Click here to login</Link>
          </div>
          <br />
          <Form.Item>
            <Button type="primary" htmlType="submit">
              Register
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default Register;
