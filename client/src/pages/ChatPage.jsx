import React, { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/RoleTopbar";

import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function ChatPage() {

  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([]);

  useEffect(() => {

    socket.on("receiveMessage", (data) => {

      setMessages((prev) => [...prev, data]);

    });

  }, []);

  const sendMessage = () => {

    if (message.trim() === "") return;

    const role = localStorage.getItem("role");

socket.emit("sendMessage", {
  text: message,
  role,
});

    setMessage("");

  };

  return (
    <div className="flex bg-gray-100">

      <Sidebar />

      <div className="flex-1">

        <Topbar />

        <div className="p-8">

          <div className="bg-white shadow-lg rounded-2xl p-6 h-[70vh] flex flex-col">

            <h1 className="text-3xl font-bold text-blue-600 mb-6">
              Collaboration Chat
            </h1>

            <div className="flex-1 overflow-y-auto border rounded-xl p-4 mb-4 bg-gray-50">

              {messages.map((msg, index) => (

                <div
                  key={index}
                  className="mb-3 bg-blue-100 p-3 rounded-xl"
                >
                 <div>
                 <p className="font-bold text-blue-600">
                  {msg.role}
                </p>

                <p>{msg.text}</p>
                </div>
                </div>

              ))}

            </div>

            <div className="flex gap-4">

              <input
                type="text"
                value={message}
                onChange={(e) =>
                  setMessage(e.target.value)
                }
                placeholder="Type message..."
                className="flex-1 border p-3 rounded-xl"
              />

              <button
                onClick={sendMessage}
                className="bg-blue-600 text-white px-6 rounded-xl"
              >
                Send
              </button>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default ChatPage;