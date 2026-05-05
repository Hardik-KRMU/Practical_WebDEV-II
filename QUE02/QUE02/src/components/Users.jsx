import React, { useEffect, useState } from "react";
import { getUsers } from "../services/api";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUsers().then((data) => setUsers(data));
  }, []);

  return (
    <div>
      <h2>Users List</h2>

      {users.map((user) => (
        <div key={user.id}>
          <p>Username: {user.username}</p>
        </div>
      ))}
    </div>
  );
}

export default Users;