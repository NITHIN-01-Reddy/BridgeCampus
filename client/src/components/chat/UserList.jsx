import React,
{
  useEffect,
  useState,
} from "react";

import axios from "axios";

function UserList({
  selectedUser,
  setSelectedUser,
}) {

  const [users, setUsers] =
    useState([]);

  useEffect(() => {

    const fetchUsers = async () => {

      const token =
        localStorage.getItem("token");

      const res =
        await axios.get(
          "http://localhost:5000/api/users",
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

      setUsers(res.data);
    };

    fetchUsers();

  }, []);

  return (

    <div className="p-4">

      <h2 className="font-bold text-xl mb-4">
        Users
      </h2>

      {users.map((user) => (

        <div
          key={user._id}
          onClick={() =>
            setSelectedUser(user)
          }
          className="cursor-pointer border p-3 rounded mb-2 hover:bg-gray-100"
        >

          <h3>{user.name}</h3>

          <p className="text-sm text-gray-500">
            {user.role}
          </p>

        </div>

      ))}

    </div>

  );

}

export default UserList;