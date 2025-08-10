import React, { useState } from "react";
import FormContainer from "./components/FormContainer";
import TableContainer from "./components/TableContainer";

function App() {
  const [users, setUsers] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  const addUser = (user) => {
    if (editingIndex !== null) {
      // update existing user
      const updatedUsers = [...users];
      updatedUsers[editingIndex] = user;
      setUsers(updatedUsers);
      setEditingIndex(null);
    } else {
      // add new user
      setUsers([...users, user]);
    }
  };

  const deleteUser = (index) => {
    setUsers(users.filter((_, i) => i !== index));
  };

  const editUser = (index) => {
    setEditingIndex(index);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <FormContainer
          onAddUser={addUser}
          editingUser={editingIndex !== null ? users[editingIndex] : null}
        />
        <TableContainer
          users={users}
          onEdit={editUser}
          onDelete={deleteUser}
        />
      </div>
    </div>
  );
}

export default App;
