import React, { useEffect, useState } from "react";
import axios from "axios";
import socket from "../../socket";

function ChatBox({ selectedUser }) {
  const token = localStorage.getItem("token");
  const currentUserId = localStorage.getItem("userId");

  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  // Join Socket
  useEffect(() => {
    if (currentUserId) {
      socket.emit("join", currentUserId);
    }
  }, [currentUserId]);

  // Receive Real-Time Messages
  useEffect(() => {
    socket.on("receiveMessage", (data) => {
      setMessages((prev) => [
        ...prev,
        {
          _id: Date.now(),
          sender: data.senderId,
          message: data.message,
        },
      ]);
    });

    return () => {
      socket.off("receiveMessage");
    };
  }, []);

  // Load Conversation
  const loadMessages = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/messages/conversation/${selectedUser._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessages(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (selectedUser) {
      loadMessages();
    }
  }, [selectedUser]);

  // Send Message
  const sendMessage = async () => {
    if (!newMessage.trim()) return;

    const messageText = newMessage;

    try {
      await axios.post(
        "http://localhost:5000/api/messages/send",
        {
          receiver: selectedUser._id,
          message: messageText,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Show message instantly on sender side
      setMessages((prev) => [
        ...prev,
        {
          _id: Date.now(),
          sender: currentUserId,
          message: messageText,
        },
      ]);

      // Send through socket
      socket.emit("privateMessage", {
        senderId: currentUserId,
        receiverId: selectedUser._id,
        message: messageText,
      });

      setNewMessage("");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="flex flex-col h-full">

      {/* Messages Area */}

      <div className="flex-1 overflow-y-auto p-4">

        {messages.map((msg) => {

          const isMe =
            String(msg.sender) ===
            String(currentUserId);

          return (
            <div
              key={msg._id}
              className={`flex mb-3 ${
                isMe
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`max-w-xs px-4 py-3 rounded-xl ${
                  isMe
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-black"
                }`}
              >
                {msg.message}
              </div>
            </div>
          );
        })}
      </div>

      {/* Input Area */}

      <div className="border-t p-4 flex gap-2">

        <input
          type="text"
          value={newMessage}
          onChange={(e) =>
            setNewMessage(e.target.value)
          }
          placeholder="Type message..."
          className="flex-1 border rounded-lg p-3"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
        />

        <button
          onClick={sendMessage}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg"
        >
          Send
        </button>

      </div>

    </div>
  );
}

export default ChatBox;