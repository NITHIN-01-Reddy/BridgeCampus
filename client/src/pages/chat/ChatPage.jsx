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

// Accent per role, matching each sidebar. Full class names so Tailwind finds them.
const themes = {
  student: { title: "text-blue-700", solid: "bg-blue-600", soft: "bg-blue-100 text-blue-800", active: "bg-blue-50 border-blue-600", ring: "focus-visible:ring-blue-500" },
  mentor: { title: "text-green-700", solid: "bg-green-700", soft: "bg-green-100 text-green-800", active: "bg-green-50 border-green-700", ring: "focus-visible:ring-green-600" },
  teacher: { title: "text-purple-700", solid: "bg-purple-700", soft: "bg-purple-100 text-purple-800", active: "bg-purple-50 border-purple-700", ring: "focus-visible:ring-purple-500" },
  alumni: { title: "text-orange-700", solid: "bg-orange-700", soft: "bg-orange-100 text-orange-800", active: "bg-orange-50 border-orange-700", ring: "focus-visible:ring-orange-500" },
};

function ChatPage() {

  const role = localStorage.getItem("role");

  // When a Connect button sends the user here, open that chat straight away
  const location = useLocation();

  const [selectedUser, setSelectedUser] =
    useState(location.state?.selectedUser || null);

  const theme = themes[role] || themes.student;

  // Sidebar drawer on small screens (display only)
  const [menuOpen, setMenuOpen] = useState(false);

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
    <div className="flex h-dvh overflow-hidden bg-gray-100">

      {menuOpen && (
        <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setMenuOpen(false)} />
      )}

      <div
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-y-0 left-0 z-40 shrink-0 overflow-y-auto transition-all duration-200 motion-reduce:transition-none lg:static lg:visible lg:translate-x-0 ${
          menuOpen ? "visible translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        {renderSidebar()}
      </div>

      <div className="flex min-w-0 flex-1 flex-col">

        <div className="relative z-10 flex items-stretch bg-white shadow-md">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="px-4 text-2xl text-gray-700 lg:hidden"
          >
            ☰
          </button>
          <div className="min-w-0 flex-1">
            <RoleTopbar title="Collaboration Chat" color={theme.title} />
          </div>
        </div>

        <div className="flex min-h-0 flex-1">

          {/* User list: full width on phones until a chat is opened */}
          <aside className={`${selectedUser ? "hidden md:flex" : "flex"} w-full min-h-0 flex-col border-r bg-white md:w-72 md:shrink-0 xl:w-80`}>
            <UserList
              selectedUser={selectedUser}
              setSelectedUser={setSelectedUser}
              theme={theme}
            />
          </aside>

          {/* Chat window */}
          <main className={`${selectedUser ? "flex" : "hidden md:flex"} min-w-0 flex-1 flex-col bg-gray-50`}>

            {selectedUser ? (
              <>
                <header className="flex items-center gap-3 border-b bg-white px-3 py-3 sm:px-5">
                  <button
                    type="button"
                    onClick={() => setSelectedUser(null)}
                    aria-label="Back to user list"
                    className={`rounded-full px-3 py-1 text-2xl text-gray-600 hover:bg-gray-100 focus-visible:ring-2 md:hidden ${theme.ring}`}
                  >
                    ‹
                  </button>
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-semibold uppercase ${theme.soft}`}>
                    {selectedUser.name?.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <h2 className="truncate text-lg font-semibold text-gray-900">{selectedUser.name}</h2>
                    <p className="text-sm capitalize text-gray-500">{selectedUser.role}</p>
                  </div>
                </header>

                <div className="min-h-0 flex-1">
                  <ChatBox selectedUser={selectedUser} theme={theme} />
                </div>
              </>
            ) : (
              <div className="flex flex-1 items-center justify-center p-6 text-center">
                <div>
                  <h2 className="text-2xl font-bold text-gray-700">Select a user</h2>
                  <p className="mt-2 text-gray-500">
                    Choose a mentor, teacher, alumni or student to start chatting.
                  </p>
                </div>
              </div>
            )}

          </main>
        </div>
      </div>
    </div>
  );
}

export default ChatPage;
