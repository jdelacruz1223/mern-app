import React from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000/api/users";

function UserItem({ user, onSelect, onDeleted }) {
    const {_id, name, email } = user;
    const selectUser = async () => {
        try {
            const response = await axios.get(API_BASE + "/" + _id);
            onSelect(response.data);
        } catch (error) {
            console.error(error);
        }
    };

    const deleteUser = async () => {
        try {
            await axios.delete(API_BASE + "/" + _id);
            onDeleted();
        } catch (error) {
            console.error(error);
        }
    }

  return (
    <div className="user">
      <div className="text">{name} ({email})</div>
      <button onClick={selectUser}>Select</button>
      <button className="delete-user" onClick={deleteUser}>X</button>
    </div>
  );
}

export default UserItem;
