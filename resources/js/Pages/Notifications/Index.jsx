import React, { useState, useEffect } from 'react';

const Notifications = ({ notifications }) => {
  // Récupère les notifications lues depuis localStorage au démarrage
  const savedReadNotifications = JSON.parse(localStorage.getItem('readNotifications')) || [];

  // Initialisation de l'état avec les notifications non lues
  const [visibleNotifications, setVisibleNotifications] = useState(
    notifications.filter(notification => !savedReadNotifications.includes(notification))
  );

  // Fonction pour masquer la notification (au clic sur le bouton)
  const handleNotificationClick = (message) => {
    // Sauvegarder la notification lue dans le localStorage
    const updatedReadNotifications = [...savedReadNotifications, message];
    localStorage.setItem('readNotifications', JSON.stringify(updatedReadNotifications));

    // Mettre à jour les notifications visibles
    setVisibleNotifications((prev) => prev.filter((notification) => notification !== message));
  };

  useEffect(() => {
    // Met à jour l'état visible lors du premier rendu avec les notifications lues
  }, [savedReadNotifications]);

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-white">
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold text-center mb-8">Notifications Budgets</h1>

        {visibleNotifications.length === 0 ? (
          <p className="text-center mt-4 text-xl font-semibold">Pas de notifications pour l'instant.</p>
        ) : (
          <ul className="mt-6 space-y-4">
            {visibleNotifications.map((notification, index) => (
              <li
                key={index}
                className="p-4 border border-gray-300 rounded-lg bg-yellow-100 shadow-md transition duration-300 hover:bg-yellow-200 flex justify-between items-center"
              >
                <span className="text-lg font-medium">{notification}</span>
                <button
                  onClick={() => handleNotificationClick(notification)} // Masque la notification au clic
                  className="ml-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md shadow-md"
                >
                  Marquer comme lu
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Notifications;
