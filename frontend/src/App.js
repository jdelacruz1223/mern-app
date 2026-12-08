import React, { useState } from "react";
import axios from "axios";
import UserForm from "./components/UserForm";
import UserItem from "./components/UserItem";

const API_BASE = "http://localhost:5000/api/users";

function App() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  const getUsers = async () => {
    try {
      const response = await axios.get(API_BASE);
      setUsers(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="App">
      <h1>Create User</h1>
      <UserForm
        selectedUser={selectedUser}
        setSelectedUser={setSelectedUser}
        onSaved={getUsers}
      />

      <h1>Display Users</h1>
      <button onClick={getUsers}>
        <span>Display All Users</span>
      </button>

      <div className="users">
        {users.map((user) => (
          <UserItem
            key={user._id}
            user={user}
            onSelect={setSelectedUser}
            onDeleted={() => {
              setSelectedUser(null);
              getUsers();
            }}
          />
        ))}
      </div>
    </div>
  );
}
export default App;
