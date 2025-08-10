import React, { useState } from "react";
import { Inertia } from "@inertiajs/inertia";

const Create = () => {
  // États pour chaque champ
  const [montant, setMontant] = useState("");
  const [date, setDate] = useState("");
  const [type, setType] = useState("");
  const [categorie, setCategorie] = useState("");
  const [description, setDescription] = useState("");

  // Fonction de soumission
  const handleSubmit = (e) => {
    e.preventDefault(); // Empêche le rechargement de la page
    Inertia.post("/transactions", {
      montant,
      date,
      type,
      categorie,
      description,
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-gray-800">
      <div className="w-full max-w-lg bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold text-center text-indigo-700 mb-6">
          Créer une Transaction
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Montant */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Montant
            </label>
            <input
              type="number"
              value={montant}
              onChange={(e) => setMontant(e.target.value)}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {/* Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="">--Choisir un type--</option>
              <option value="emprunt">Emprunt</option>
              <option value="achat">Achat</option>
            </select>
          </div>

         {/* Catégorie */}
<div>
  <label className="block text-sm font-medium text-gray-700">
    Catégorie
  </label>
  <input
    type="text"
    value={categorie}
    onChange={(e) => setCategorie(e.target.value.toUpperCase())} // Conversion en majuscules
    required
    className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
  />
</div>
          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Description (facultative)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            ></textarea>
          </div>

          {/* Bouton de soumission */}
          <div>
            <button
              type="submit"
              className="w-full px-4 py-2 bg-indigo-600 text-white font-bold rounded-lg shadow-md hover:bg-indigo-700 transition duration-300"
            >
              Créer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Create;
