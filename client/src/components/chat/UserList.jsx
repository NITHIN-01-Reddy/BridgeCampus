import React,
{
  useEffect,
  useState,
} from "react";

import axios from "axios";

function UserList({
  selectedUser,
  setSelectedUser,
  theme,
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
    <div className="flex min-h-0 flex-1 flex-col">
      <h2 className="border-b px-4 py-3 text-lg font-bold text-gray-900">Users</h2>

      <div className="flex-1 overflow-y-auto">
        {users.map((user) => {
          const active = selectedUser?._id === user._id;

          return (
            <button
              type="button"
              key={user._id}
              onClick={() => setSelectedUser(user)}
              aria-current={active ? "true" : undefined}
              className={`flex w-full cursor-pointer items-center gap-3 border-l-4 px-3 py-3 text-left transition-colors focus-visible:ring-2 focus-visible:ring-inset ${theme.ring} ${
                active ? theme.active : "border-transparent hover:bg-gray-100"
              }`}
            >
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-semibold uppercase ${theme.soft}`}>
                {user.name?.charAt(0)}
              </span>
              <span className="min-w-0">
                <span className="block truncate font-medium text-gray-900">{user.name}</span>
                <span className="block text-sm capitalize text-gray-500">{user.role}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default UserList;
