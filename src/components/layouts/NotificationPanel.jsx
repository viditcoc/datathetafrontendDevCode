import React, { useState, useEffect, useRef } from "react";
import * as Switch from "@radix-ui/react-switch";
import { useNavigate } from 'react-router-dom';

const NotificationPanel = ({ onClose }) => {
  const divRef = useRef();
  const navigate = useNavigate();
  const [showUnreadOnly, setShowUnreadOnly] = useState(true);
  const [notifications, setNotifications] = useState([]);
  const [readUnread, setReadUnread] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const closeWindow = (e) => {
    // Prevent React synthetic events from propagating and causing premature close
    if (
      divRef.current &&
      !divRef.current.contains(e.target) &&
      e.target?.type !== "checkbox"
    ) {
      onClose();
    }
  };
  

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        setLoading(true);
        // Retrieve user ID from localStorage
        const user = JSON.parse(localStorage.getItem("user"));
        const userId = user?.id;

        if (!userId) {
          throw new Error("User ID not found in localStorage");
        }

        const response = await fetch(
          `${import.meta.env.VITE_API_BASE_URL}/notifications?user_id=${userId}`,
          {
            method: 'GET',
            headers: {
              'accept': 'application/json',
              'User-Agent': 'PostmanRuntime/7.42.0',
              'ngrok-skip-browser-warning': 'true',
            },
            mode: 'cors',
            credentials: 'omit',
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        // Map API response to match the expected notification structure
        const mappedNotifications = data.map((notif) => ({
          id: notif.notification_id,
          equipId: notif.equipment_id,
          type: notif.intensity.toUpperCase(), // Map 'intensity' to 'type'
          title: `Notification for ${notif.equipment_id}`, // Customize as needed
          message: `Issue at location ${notif.loc_id} for item ${notif.item_id}`, // Customize as needed
          is_read: notif.is_read,
          item_id: notif.item_id
        }));

        setNotifications(mappedNotifications);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching notifications:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

 
  const toggleAccess = () => {
    setReadUnread(!readUnread);
    setShowUnreadOnly(!readUnread); // Sync toggle with showUnreadOnly
  };

  const getTypeColor = (type) => {
    switch (type) {
      case "HIGH":
        return "text-red-600 bg-red-100";
      case "MEDIUM":
        return "text-yellow-600 bg-yellow-100";
      case "LOW":
        return "text-gray-600 bg-gray-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const filteredNotifications = showUnreadOnly
    ? notifications.filter((notif) => !notif.is_read)
    : notifications;

  const newNotificationsCount = notifications.filter(
    (notif) => !notif.is_read
  ).length;

  const navigateToPref = () => {
    navigate("/landingpage/notificationPreference");
    onClose();
  };

  const handleNotificationClick = async (notif) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const userId = user?.id;
      if (!userId) throw new Error("User not found");
  
      // Avoid re-sending if already read
      // if (notif.is_read) {
      //   navigate(`/dashboard?equipmentId=${notif.equipId}&itemId=${notif.itemId}`);
      //   return;
      // }
  
      // Hit mark-read API
      await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/notifications/mark-read?user_id=${userId}&notification_id=${notif.id}`,
        {
          method: 'POST',
          headers: { accept: 'application/json' },
        }
      );
  
      // Update UI
      setNotifications((prev) =>
        prev.map((n) => (n.id === notif.id ? { ...n, is_read: true } : n))
      );
  
      // Navigate
      navigate(`/dashboard?equipmentId=${notif.equipId}&itemId=${notif.item_id}`);
    } catch (err) {
      console.error("Error handling notification:", err);
      setError("Failed to process notification.");
    }
  };

  

  return (
    <div
      className="fixed bg-gray-900/80 inset-y-0 left-0 right-0 w-screen top-20 z-50"
      onClick={closeWindow}
    >
      <div
        className="fixed inset-y-0 right-0 w-xl bg-blue-50 p-4 shadow-lg z-50 top-20"
        ref={divRef}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="cursor-pointer text-lg font-bold text-blue-700">
            Notifications
          </h2>
          <span onClick={navigateToPref} className="cursor-pointer">
            Preference
          </span>
          <div className="flex items-center space-x-2">
  <span className="ml-2 mr-2 text-sm text-blue-700 font-medium">Unread</span>

  <Switch.Root
    checked={readUnread}
    onCheckedChange={toggleAccess}
    disabled={loading}
    className={`relative w-[42px] h-[25px] cursor-pointer rounded-full bg-gray-300 outline-none transition-colors duration-200
      data-[state=checked]:bg-blue-600
      ${loading ? "opacity-50 cursor-not-allowed" : ""}
    `}
    style={{ WebkitTapHighlightColor: "rgba(0,0,0,0)" }}
  >
    <Switch.Thumb
      className="block size-[21px] translate-x-[2px] rounded-full bg-white shadow transition-transform duration-200 will-change-transform data-[state=checked]:translate-x-[19px]"
    />
  </Switch.Root>

  <span className="ml-2 text-sm text-gray-700">Read</span>
</div>

        </div>
        {error && (
          <p className="text-sm text-red-600 mb-4">
            Error: {error}
          </p>
        )}
        {loading && (
          <p className="text-sm text-blue-700 mb-4">
            Loading notifications...
          </p>
        )}
        {!loading && newNotificationsCount > 0 && (
          <p className="text-sm text-blue-700 mb-4">
            You have {newNotificationsCount} new notifications since last login
          </p>
        )}
        <div className="space-y-4">
          {!loading && filteredNotifications.length > 0 ? (
            filteredNotifications.map((notif) => (
              <div
                key={notif.id}
                onClick={() => handleNotificationClick(notif)}
                className={`p-3 cursor-pointer rounded-lg ${getTypeColor(notif.type)}`}
              >
                <strong className="block">{notif.type}</strong>
                <span className="text-sm">{notif.title}</span>
                <p className="text-xs text-gray-500">{notif.message}</p>
                <p className="text-xs text-gray-500">
                  Equip ID: {notif.equipId}
                </p>
              </div>
            ))
          ) : (
            !loading && (
              <p className="text-sm text-gray-500">
                No notifications to display.
              </p>
            )
          )}
        </div>
        <button
          onClick={onClose}
          className="hidden absolute top-4 right-4 text-blue-600 text-2xl"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default NotificationPanel;