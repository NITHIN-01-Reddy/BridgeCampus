import React, { useEffect, useState } from "react";

import NotificationCard from "../../components/notification/NotificationCard";

import {
  getNotifications,
  markAsRead,
  deleteNotification,
} from "../../services/notificationService";

function NotificationPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadNotifications = async () => {
    try {
      const data = await getNotifications();
      setNotifications(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  const handleMarkAsRead = async (id) => {
    try {
      await markAsRead(id);
      loadNotifications();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Delete this notification?"
    );

    if (!confirmDelete) return;

    try {
      await deleteNotification(id);
      loadNotifications();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-4xl mx-auto">

        <h1 className="text-3xl font-bold mb-8">
          🔔 Notifications
        </h1>

        {loading ? (

          <div className="text-center py-10">
            Loading notifications...
          </div>

        ) : notifications.length === 0 ? (

          <div className="bg-white rounded-xl shadow p-8 text-center">

            <h2 className="text-xl font-semibold text-gray-600">
              No Notifications
            </h2>

            <p className="text-gray-500 mt-2">
              You're all caught up.
            </p>

          </div>

        ) : (

          <div className="space-y-4">

            {notifications.map((notification) => (

              <NotificationCard
                key={notification._id}
                notification={notification}
                markRead={handleMarkAsRead}
                deleteItem={handleDelete}
              />

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default NotificationPage;