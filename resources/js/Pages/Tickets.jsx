import React, { useState } from 'react';
import { Inertia } from '@inertiajs/inertia';

const Tickets = ({ tickets }) => {
    const [description, setDescription] = useState('');
    const [photo, setPhoto] = useState(null);
    const [date, setDate] = useState('');

    // Soumission du formulaire pour ajouter un ticket
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('description', description);
        formData.append('photo', photo);
        formData.append('date', date);

        Inertia.post('/tickets', formData);
    };

    // Supprimer un ticket par son ID
    const handleDelete = (id) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer ce ticket ?')) {
            Inertia.delete(`/tickets/${id}`);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-white">
            <div className="container mx-auto p-6">
                {/* Bouton retour au tableau de bord */}
            <button
                onClick={() => Inertia.visit('/dashboard')}
                className="bg-gray-700 hover:bg-gray-800 text-white font-bold py-2 px-4 rounded-md shadow-md transition duration-300 mb-6"
            >
                Retour au tableau de bord
            </button>

                <h1 className="text-3xl font-bold text-center mb-8">Mes Tickets</h1>

                {/* Formulaire d'ajout */}
                <div className="bg-white rounded-lg shadow-md p-6 max-w-md mx-auto">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-gray-700 font-medium">
                                Description (facultative) :
                            </label>
                            <input
                                type="text"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Description du ticket"
                                className="w-full px-4 py-2 mt-1 rounded-md border border-gray-300 focus:ring focus:ring-blue-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium">
                                Date :
                            </label>
                            <input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                required
                                className="w-full px-4 py-2 mt-1 rounded-md border border-gray-300 focus:ring focus:ring-blue-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium">
                                Photo du Ticket :
                            </label>
                            <input
                                type="file"
                                onChange={(e) => setPhoto(e.target.files[0])}
                                required
                                className="w-full px-4 py-2 mt-1 text-gray-700 border border-gray-300 rounded-md focus:outline-none"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md shadow-md transition duration-300"
                        >
                            Ajouter Ticket
                        </button>
                    </form>
                </div>

                {/* Liste des tickets */}
                <div className="mt-10">
                    <h2 className="text-2xl font-bold text-center mb-6">Tickets existants :</h2>
                    {tickets.length > 0 ? (
                        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                            {tickets.map((ticket) => (
                                <div
                                    key={ticket.id}
                                    className="bg-white rounded-lg shadow-md p-4 text-gray-800"
                                >
                                    <img
                                        src={`/storage/${ticket.photo_path}`}
                                        alt="Ticket"
                                        className="w-full h-48 object-cover rounded-t-lg"
                                    />
                                    <div className="mt-4">
                                        <p className="text-lg font-medium">
                                            {ticket.description || "Pas de description"}
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            Date : {ticket.date}
                                        </p>
                                        <button
                                            onClick={() => handleDelete(ticket.id)}
                                            className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md shadow-md transition duration-300"
                                        >
                                            Supprimer
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-center text-lg mt-6">
                            Aucun ticket pour le moment.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Tickets;
