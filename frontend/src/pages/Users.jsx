import { useEffect, useState } from "react";
import UserForm from "../components/UserForm";
import {
  getUsers,
  createUser,
  deleteUser
} from "../services/userService";

function Users() {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const res = await getUsers();
    console.log(res.data);

    setUsers(res.data.data);
  };

  const handleCreate = async (data) => {
    await createUser(data);
    loadUsers();
  };

  const handleDelete = async (id) => {
    await deleteUser(id);
    loadUsers();
  };

  return (
    <>
      <UserForm onSubmit={handleCreate} />

      {
        users.map((user) => (
          <div key={user._id}>
            <h3>{user.name}</h3>
            <p>{user.email}</p>

            <button
              onClick={() => handleDelete(user._id)}
            >
              Delete
            </button>
          </div>
        ))
      }
    </>
  );
}

export default Users;