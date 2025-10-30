import React from "react";
import {
  Bell,
  Package,
  Heart,
  ShoppingCart,
  Paintbrush,
  CheckCircle,
  Trash2,
} from "lucide-react";
import "../styles/pages/Notifications.css";

export default function Notifications() {
  // Mock data for demonstration - in a real app, this would come from props or context
  const [notifications, setNotifications] = React.useState([
    {
      id: 1,
      type: "order",
      title: "Order Confirmed",
      message: "Your order for 'Abstract Harmony' has been confirmed and is being prepared.",
      timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      read: false,
    },
    {
      id: 2,
      type: "delivery",
      title: "Delivery Update",
      message: "Your artwork 'Bronze Guardian' is out for delivery and will arrive today.",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      read: false,
    },
    {
      id: 5,
      type: "order",
      title: "Payment Received",
      message: "Payment for order #1002 has been successfully processed.",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
      read: true,
    },
    {
      id: 3,
      type: "new-art",
      title: "New Artwork Available",
      message: "Check out the latest piece 'Celestial Dance' by David Chen in our gallery.",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
      read: true,
    },
    {
      id: 6,
      type: "new-art",
      title: "Featured Artist",
      message: "Discover amazing works by featured artist Sarah Blake in the gallery.",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
      read: true,
    },
    {
      id: 4,
      type: "wishlist",
      title: "Wishlist Reminder",
      message: "Don't forget about 'Urban Reflections' in your wishlist - it's still available!",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
      read: true,
    },
    {
      id: 7,
      type: "wishlist",
      title: "Price Drop Alert",
      message: "An item in your wishlist 'Digital Wilderness' is now on sale!",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5), // 5 days ago
      read: false,
    },
  ]);

  const onMarkAsRead = (id) => {
    setNotifications(notifications.map(n =>
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const onMarkAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const onDeleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getIcon = (type) => {
    switch (type) {
      case "order":
        return <ShoppingCart className="icon gold" size={24} />;
      case "delivery":
        return <Package className="icon green" size={24} />;
      case "wishlist":
        return <Heart className="icon red" size={24} />;
      case "new-art":
        return <Paintbrush className="icon maroon" size={24} />;
      default:
        return <Bell className="icon gold" size={24} />;
    }
  };

  const formatTimestamp = (date) => {
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes} minute${minutes !== 1 ? "s" : ""} ago`;
    if (hours < 24) return `${hours} hour${hours !== 1 ? "s" : ""} ago`;
    if (days < 7) return `${days} day${days !== 1 ? "s" : ""} ago`;
    return new Date(date).toLocaleDateString();
  };

  const [activeTab, setActiveTab] = React.useState("all");

  const unreadCount = notifications.filter((n) => !n.read).length;
  const orderNotifications = notifications.filter(
    (n) => n.type === "order" || n.type === "delivery"
  );
  const artNotifications = notifications.filter(
    (n) => n.type === "new-art" || n.type === "wishlist"
  );

  const getFilteredNotifications = () => {
    switch (activeTab) {
      case "orders":
        return orderNotifications;
      case "artworks":
        return artNotifications;
      default:
        return notifications;
    }
  };

  const NotificationCard = ({ notification }) => (
    <div
      className={`notification-card ${
        !notification.read ? "unread" : ""
      }`}
    >
      <div className="notification-content">
        <div className="notification-icon">{getIcon(notification.type)}</div>
        <div className="notification-body">
          <div className="notification-header">
            <div>
              <h3 className="notification-title">{notification.title}</h3>
              <p className="notification-message">{notification.message}</p>
            </div>
            <button
              onClick={() => onDeleteNotification(notification.id)}
              className="delete-btn"
            >
              <Trash2 size={16} />
            </button>
          </div>
          <div className="notification-footer">
            <span className="timestamp">
              {formatTimestamp(notification.timestamp)}
            </span>
            {!notification.read && (
              <button
                className="mark-read-btn"
                onClick={() => onMarkAsRead(notification.id)}
              >
                <CheckCircle size={14} className="check-icon" />
                Mark as Read
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="notifications-container">
      <div className="notifications-content">
        <div className="notifications-header">
          <div>
            <h1 className="page-title">Notifications</h1>
            <p className="notification-status">
              {unreadCount > 0 ? (
                <>
                  You have{" "}
                  <span className="badge">{unreadCount}</span> unread
                  notification{unreadCount !== 1 ? "s" : ""}
                </>
              ) : (
                "All caught up!"
              )}
            </p>
          </div>
          {unreadCount > 0 && (
            <button onClick={onMarkAllAsRead} className="mark-all-btn">
              Mark All as Read
            </button>
          )}
        </div>

        {notifications.length === 0 ? (
          <div className="empty-card">
            <Bell className="empty-icon" size={64} />
            <p className="empty-text">No notifications yet</p>
            <p className="empty-subtext">
              You'll see updates about orders, deliveries, and new artworks here
            </p>
          </div>
        ) : (
          <div className="tabs">
            <div className="tabs-list">
              <button
                className={`tab ${activeTab === "all" ? "active" : ""}`}
                onClick={() => setActiveTab("all")}
              >
                All ({notifications.length})
              </button>
              <button
                className={`tab ${activeTab === "orders" ? "active" : ""}`}
                onClick={() => setActiveTab("orders")}
              >
                Orders ({orderNotifications.length})
              </button>
              <button
                className={`tab ${activeTab === "artworks" ? "active" : ""}`}
                onClick={() => setActiveTab("artworks")}
              >
                Artworks ({artNotifications.length})
              </button>
            </div>

            <div className="tab-content">
              {getFilteredNotifications().length > 0 ? (
                getFilteredNotifications().map((notification) => (
                  <NotificationCard
                    key={notification.id}
                    notification={notification}
                  />
                ))
              ) : (
                <div className="empty-tab">
                  <p className="empty-tab-text">
                    No {activeTab === "orders" ? "order" : activeTab === "artworks" ? "artwork" : ""} notifications
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}