import React, { useState } from "react";
import { useLocation } from "react-router-dom";

import StudentSidebar from "../../components/student/StudentSidebar";
import MentorSidebar from "../../components/mentor/MentorSidebar";
import TeacherSidebar from "../../components/teacher/TeacherSidebar";
import AlumniSidebar from "../../components/alumni/AlumniSidebar";

import RoleTopbar from "../../components/RoleTopbar";

import UserList from "../../components/chat/UserList";
import ChatBox
from "../../components/chat/ChatBox";

function ChatPage() {

  const role = localStorage.getItem("role");

  // When a Connect button sends the user here, open that chat straight away
  const location = useLocation();

  const [selectedUser, setSelectedUser] =
    useState(location.state?.selectedUser || null);

  const renderSidebar = () => {

    switch (role) {

      case "student":
        return <StudentSidebar />;

      case "mentor":
        return <MentorSidebar />;

      case "teacher":
        return <TeacherSidebar />;

      case "alumni":
        return <AlumniSidebar />;

      default:
        return null;
    }
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {renderSidebar()}

      <div className="flex-1">

        <RoleTopbar
          title="Collaboration Chat"
          color="text-blue-600"
        />

        <div className="flex h-[calc(100vh-80px)]">

          {/* Left Side User List */}

          <div className="w-1/4 bg-white border-r">

            <UserList
              selectedUser={selectedUser}
              setSelectedUser={setSelectedUser}
            />

          </div>

          {/* Right Side Chat Window */}

          <div className="flex-1 bg-gray-50 flex flex-col">

            {selectedUser ? (

              <>

                <div className="bg-white shadow p-4 border-b">

                  <h2 className="text-xl font-bold">
                    {selectedUser.name}
                  </h2>

                  <p className="text-gray-500">
                    {selectedUser.role}
                  </p>

                </div>

                <div className="flex-1 flex items-center justify-center">

                  <div className="text-center">

                    <ChatBox
                    selectedUser={selectedUser}
                    />

                    <p className="text-gray-500 mt-2">
                      Selected User:
                      {" "}
                      {selectedUser.name}
                    </p>

                  </div>

                </div>

              </>

            ) : (

              <div className="flex-1 flex items-center justify-center">

                <div className="text-center">

                  <h2 className="text-3xl font-bold text-gray-600">
                    Select a User
                  </h2>

                  <p className="text-gray-500 mt-2">
                    Choose a mentor, teacher,
                    alumni or student to start chatting.
                  </p>

                </div>

              </div>

            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default ChatPage;