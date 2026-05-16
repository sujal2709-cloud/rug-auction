import React, { useState } from "react";
import { useAdmin } from "../../context/useAdmin";
import AdminLayout from "../../components/admin/AdminLayout";

const Messages = () => {
  const { messages, toggleMessageRead, deleteMessage } = useAdmin();
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [filterRead, setFilterRead] = useState("all");

  const filteredMessages =
    filterRead === "all"
      ? messages
      : filterRead === "unread"
        ? messages.filter((m) => !m.isRead)
        : messages.filter((m) => m.isRead);

  const handleMarkAsRead = (messageId) => {
    toggleMessageRead(messageId);
  };

  const handleDelete = (messageId) => {
    deleteMessage(messageId);
    if (selectedMessage?.id === messageId) {
      setSelectedMessage(null);
    }
  };

  return (
    <AdminLayout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-250px)]">
        {/* Messages List */}
        <div className="lg:col-span-1 bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
          {/* Header */}
          <div className="bg-[#5B2E1E] text-white p-4">
            <h2 className="text-xl font-bold mb-3">
              Messages ({filteredMessages.length})
            </h2>
            <div className="flex gap-2">
              <button
                onClick={() => setFilterRead("all")}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition ${filterRead === "all" ? "bg-yellow-500" : "bg-[#7a3e2f] hover:bg-[#8a4e3f]"}`}
              >
                All
              </button>
              <button
                onClick={() => setFilterRead("unread")}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition ${filterRead === "unread" ? "bg-red-500" : "bg-[#7a3e2f] hover:bg-[#8a4e3f]"}`}
              >
                Unread
              </button>
              <button
                onClick={() => setFilterRead("read")}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition ${filterRead === "read" ? "bg-green-500" : "bg-[#7a3e2f] hover:bg-[#8a4e3f]"}`}
              >
                Read
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto">
            {filteredMessages.length === 0 ? (
              <div className="flex items-center justify-center h-full text-gray-500">
                <p>No messages to display</p>
              </div>
            ) : (
              <div>
                {filteredMessages.map((message) => (
                  <MessageListItem
                    key={message.id}
                    message={message}
                    isSelected={selectedMessage?.id === message.id}
                    onSelect={() => setSelectedMessage(message)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Message Content */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
          {selectedMessage ? (
            <>
              {/* Message Header */}
              <div className="bg-gray-100 p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800">
                      {selectedMessage.sellerName}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {selectedMessage.createdAt.toLocaleString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleMarkAsRead(selectedMessage.id)}
                      className={`px-4 py-2 rounded-lg font-medium transition ${selectedMessage.isRead ? "bg-gray-300 text-gray-800" : "bg-blue-600 text-white hover:bg-blue-700"}`}
                    >
                      {selectedMessage.isRead ? "✓ Read" : "Mark as Read"}
                    </button>
                    <button
                      onClick={() => handleDelete(selectedMessage.id)}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>

              {/* Message Body */}
              <div className="flex-1 p-6 overflow-y-auto">
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                  <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">
                    {selectedMessage.message}
                  </p>
                </div>

                {/* Reply Section */}
                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-800 font-semibold mb-2">
                    💬 Reply to this message (Coming Soon)
                  </p>
                  <textarea
                    placeholder="Type your reply here..."
                    rows="4"
                    disabled
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-200"
                  />
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500">
              <p className="text-xl">Select a message to view details</p>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

const MessageListItem = ({ message, isSelected, onSelect }) => {
  return (
    <div
      onClick={onSelect}
      className={`p-4 border-b border-gray-200 cursor-pointer transition ${isSelected ? "bg-blue-100 border-l-4 border-blue-600" : "hover:bg-gray-50"} ${!message.isRead ? "bg-blue-50" : ""}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p
            className={`font-semibold ${!message.isRead ? "text-blue-900" : "text-gray-800"}`}
          >
            {message.sellerName}
          </p>
          <p className="text-sm text-gray-600 line-clamp-2 mt-1">
            {message.message}
          </p>
          <p className="text-xs text-gray-500 mt-2">
            {message.createdAt.toLocaleDateString()}{" "}
            {message.createdAt.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>
        {!message.isRead && (
          <div className="ml-2 flex-shrink-0">
            <span className="inline-block bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              NEW
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;
