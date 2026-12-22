import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import socket from "../../socket";

function ChatBox({ selectedUser, theme }) {
  const token = localStorage.getItem("token");
  const currentUserId = localStorage.getItem("userId");

  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  // Keep the newest message in view (display only)
  const listRef = useRef(null);
  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages]);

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
    <div className="flex h-full flex-col">

      {/* Messages Area */}
      <div ref={listRef} role="log" className="min-h-0 flex-1 overflow-y-auto px-3 py-4 sm:px-6">
        <div className="mx-auto max-w-3xl">
          {messages.length === 0 && (
            <p className="py-10 text-center text-gray-500">No messages yet. Say hello below.</p>
          )}

          {messages.map((msg) => {
            const isMe = String(msg.sender) === String(currentUserId);

            return (
              <div key={msg._id} className={`mb-2 flex ${isMe ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-2.5 sm:max-w-[70%] ${
                    isMe
                      ? `rounded-br-sm text-white ${theme.solid}`
                      : "rounded-bl-sm border border-gray-200 bg-white text-gray-900"
                  }`}
                >
                  {msg.message}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6">
        <div className="mx-auto flex max-w-3xl gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message"
            aria-label="Message"
            className={`min-w-0 flex-1 rounded-full border border-gray-300 px-4 py-3 text-base outline-none focus-visible:ring-2 ${theme.ring}`}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
          />
          <button
            type="button"
            onClick={sendMessage}
            disabled={!newMessage.trim()}
            className={`rounded-full px-5 font-medium text-white transition hover:brightness-110 focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-40 sm:px-7 ${theme.solid} ${theme.ring}`}
          >
            Send
          </button>
        </div>
      </div>

    </div>
  );
}

export default ChatBox;
