import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:5000/api/users';

const UserForm = ({ selectedUser, setSelectedUser, onSaved }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    useEffect(() => {
        if (selectedUser) {
            setName(selectedUser.name);
            setEmail(selectedUser.email);
        } else {
            setName('');
            setEmail('');
        }
    }, [selectedUser]);

    const clearForm = () => {
        setName('');
        setEmail('');
        setSelectedUser(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(API_BASE, { name, email });
            console.log(response.data);
            clearForm();
            onSaved();  
        } catch (error) {
            console.error(error);
        }
    };

    const handleUpdate = async () => {
        try {
            const response = await axios.put(API_BASE + '/' + selectedUser._id, { name, email });
            console.log(response.data);
            clearForm();
            onSaved();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name:</label>
            <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <label htmlFor="email">Email:</label>
            <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit">Add User</button>
            <button type="button" onClick={handleUpdate} disabled={!selectedUser}>
                Update User
            </button>
        </form>
    );
};

export default UserForm;