import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { io } from "socket.io-client";
import axios from "axios";
import "./index.css";

const socket = io("http://localhost:3001");

export default function NotificationBell({ userId }) {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);
  const token = Cookies.get("jwt_token"); 

  useEffect(() => {
    if (!userId) return;
    socket.emit("register", userId);

    socket.on("notification", (data) => {
      // Ensure every notification has a unique id
      const withId = { ...data, id: data.id || Date.now() + Math.random() };
      setNotifications((prev) => [withId, ...prev]);
    });

    const fetchNotifications = async () => {
      const res = await axios.get(`http://localhost:3001/notifications/${userId}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
      const withIds = res.data.map((n) => ({
        ...n,
        id: n.id || Date.now() + Math.random(),
      }));
      setNotifications(withIds);
    };
    fetchNotifications();

    return () => socket.off("notification");
  }, [userId,token]);

  const markAsRead = async (id) => {
    await axios.put(`http://localhost:3001/notifications/read/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, is_read: 1 } : n))
    );
  };

  const markAllAsRead = async () => {
    await axios.put(`http://localhost:3001/notifications/readall/${userId}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
    setNotifications((prev) => prev.map((n) => ({ ...n, is_read: 1 })));
  };

  const deleteFromUI = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div style={{ position: "relative" }}>
      <button className="notification-bell" onClick={() => setOpen(!open)}>
        🔔
        {notifications.filter((n) => !n.is_read).length > 0 && (
          <span className="count">
            {notifications.filter((n) => !n.is_read).length}
          </span>
        )}
      </button>

      {open && (
        <div className="notification-dropdown">
          <div className="notification-header">
            <span>Notifications</span>
            {notifications.some((n) => !n.is_read) && (
              <button className="mark-all-btn" onClick={markAllAsRead}>
                Mark all as read
              </button>
            )}
          </div>
          {notifications.length === 0 ? (
            <div className="notification-item">No notifications</div>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id} // stable unique key
                className={`notification-item ${n.is_read ? "" : "unread"}`}
              >
                {/* Only text area is clickable for markAsRead */}
                <div
                  className="notification-text"
                  onClick={() => markAsRead(n.id)}
                >
                  <span>{n.message}</span>
                  <span className="notification-time">
                    {new Date(n.created_at || n.timestamp).toLocaleString()}
                  </span>
                  <span
                    className={`status-label ${n.is_read ? "read" : "unread"}`}
                  >
                    {n.is_read ? "Read" : "Unread"}
                  </span>
                </div>

                {/* Delete button just clears UI */}
                <button
                  className="delete-btn"
                  onClick={() => deleteFromUI(n.id)}
                >
                  🗑
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
