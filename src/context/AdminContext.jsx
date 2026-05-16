import React, { useState, useCallback } from "react";
import { AdminContext } from "./AdminContextValue";

// Mock initial data
const INITIAL_PENDING_RUGS = [
  {
    id: "pending_001",
    name: "Modern Turkish Kilim",
    price: "$350",
    size: "6x9 ft",
    material: "Wool",
    image: "https://via.placeholder.com/300?text=Turkish+Kilim",
    sellerName: "Ahmed Khan",
    status: "pending",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    description: "Beautiful modern Turkish kilim with geometric patterns",
  },
  {
    id: "pending_002",
    name: "Vintage Berber Rug",
    price: "$450",
    size: "8x10 ft",
    material: "Wool & Cotton",
    image: "https://via.placeholder.com/300?text=Berber+Rug",
    sellerName: "Fatima Hassan",
    status: "pending",
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    description: "Classic Berber rug with intricate weaving patterns",
  },
  {
    id: "pending_003",
    name: "Contemporary Minimalist Rug",
    price: "$280",
    size: "5x7 ft",
    material: "Synthetic blend",
    image: "https://via.placeholder.com/300?text=Contemporary+Rug",
    sellerName: "Maria Rodriguez",
    status: "pending",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    description: "Modern minimalist design with neutral tones",
  },
];

const INITIAL_APPROVED_RUGS = [
  {
    id: "approved_001",
    name: "French Provincial Rug",
    price: "$650",
    size: "9x12 ft",
    material: "Wool",
    image: "https://via.placeholder.com/300?text=French+Rug",
    sellerName: "Jean Dupont",
    status: "approved",
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    description: "Elegant French provincial style rug",
  },
  {
    id: "approved_002",
    name: "Persian Isfahan",
    price: "$1200",
    size: "10x14 ft",
    material: "Silk & Wool",
    image: "https://via.placeholder.com/300?text=Persian+Rug",
    sellerName: "Mohammad Reza",
    status: "approved",
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
    description: "Traditional Persian Isfahan with intricate details",
  },
];

const INITIAL_MESSAGES = [
  {
    id: "msg_001",
    sellerName: "Ahmed Khan",
    message: "How long does the approval process usually take?",
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
    isRead: false,
  },
  {
    id: "msg_002",
    sellerName: "Fatima Hassan",
    message: "Can I update the price of my submitted rug?",
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    isRead: true,
  },
  {
    id: "msg_003",
    sellerName: "Maria Rodriguez",
    message: "I would like to submit another rug to the collection.",
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    isRead: false,
  },
];

export const AdminProvider = ({ children }) => {
  const [pendingRugs, setPendingRugs] = useState(INITIAL_PENDING_RUGS);
  const [approvedRugs, setApprovedRugs] = useState(INITIAL_APPROVED_RUGS);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [toast, setToast] = useState(null);

  // Show toast notification
  const showToast = useCallback((type, message) => {
    setToast({ type, message, id: Date.now() });
    setTimeout(() => setToast(null), 3000);
  }, []);

  // Approve a rug - move from pending to approved
  const approveRug = useCallback(
    (rugId, auctionStart = null) => {
      const rug = pendingRugs.find((r) => r.id === rugId);
      if (rug) {
        const approvedRug = { ...rug, status: "approved", auctionStart };
        setApprovedRugs((prev) => [...prev, approvedRug]);
        setPendingRugs((prev) => prev.filter((r) => r.id !== rugId));
        showToast("success", `${rug.name} approved successfully!`);
        return true;
      }
      return false;
    },
    [pendingRugs, showToast],
  );

  // Reject a rug - remove from pending
  const rejectRug = useCallback(
    (rugId) => {
      const rug = pendingRugs.find((r) => r.id === rugId);
      if (rug) {
        setPendingRugs((prev) => prev.filter((r) => r.id !== rugId));
        showToast("error", `${rug.name} rejected successfully`);
        return true;
      }
      return false;
    },
    [pendingRugs, showToast],
  );

  // Delete an approved rug
  const deleteApprovedRug = useCallback(
    (rugId) => {
      const rug = approvedRugs.find((r) => r.id === rugId);
      if (rug) {
        setApprovedRugs((prev) => prev.filter((r) => r.id !== rugId));
        showToast("success", `${rug.name} deleted successfully`);
        return true;
      }
      return false;
    },
    [approvedRugs, showToast],
  );

  // Edit an approved rug
  const updateApprovedRug = useCallback(
    (rugId, updates) => {
      const rug = approvedRugs.find((r) => r.id === rugId);
      if (rug) {
        setApprovedRugs((prev) =>
          prev.map((r) => (r.id === rugId ? { ...r, ...updates } : r)),
        );
        showToast("success", "Rug updated successfully");
        return true;
      }
      return false;
    },
    [approvedRugs, showToast],
  );

  // Mark message as read/unread
  const toggleMessageRead = useCallback((messageId) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, isRead: !m.isRead } : m)),
    );
  }, []);

  // Delete a message
  const deleteMessage = useCallback(
    (messageId) => {
      setMessages((prev) => prev.filter((m) => m.id !== messageId));
      showToast("success", "Message deleted");
    },
    [showToast],
  );

  // Add new seller message
  const addMessage = useCallback((sellerName, message) => {
    const newMessage = {
      id: `msg_${Date.now()}`,
      sellerName,
      message,
      createdAt: new Date(),
      isRead: false,
    };
    setMessages((prev) => [newMessage, ...prev]);
    return newMessage;
  }, []);

  // Add new pending rug from seller submission
  const submitRug = useCallback((rugData) => {
    const newRug = {
      id: `pending_${Date.now()}`,
      ...rugData,
      status: "pending",
      createdAt: new Date(),
    };
    setPendingRugs((prev) => [newRug, ...prev]);
    return newRug;
  }, []);

  // Get stats
  const getStats = useCallback(() => {
    return {
      totalApproved: approvedRugs.length,
      totalPending: pendingRugs.length,
      totalMessages: messages.length,
      unreadMessages: messages.filter((m) => !m.isRead).length,
    };
  }, [approvedRugs, pendingRugs, messages]);

  const value = {
    // State
    pendingRugs,
    approvedRugs,
    messages,
    toast,

    // Methods
    approveRug,
    rejectRug,
    deleteApprovedRug,
    updateApprovedRug,
    toggleMessageRead,
    deleteMessage,
    addMessage,
    submitRug,
    showToast,
    getStats,
  };

  return (
    <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
  );
};
