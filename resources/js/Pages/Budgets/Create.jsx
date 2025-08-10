import React, { useState } from "react";
import { useForm } from "@inertiajs/react";

export default function Create() {
  const { data, setData, post, errors } = useForm({
    type: "",
    montant: "",
    mois: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    post(route("budgets.store"));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-gray-800">
      <div className="w-full max-w-lg bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-2xl font-bold text-center text-indigo-700 mb-6">
          Ajouter un Budget
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Type
            </label>
            <select
              value={data.type}
              onChange={(e) => setData("type", e.target.value)}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="">--Choisir un type--</option>
              <option value="revenu">Revenu</option>
              <option value="emprunt">Emprunt</option>
            </select>
            {errors.type && <p className="text-red-500 text-xs mt-1">{errors.type}</p>}
          </div>

          {/* Montant */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Montant
            </label>
            <input
              type="number"
              value={data.montant}
              onChange={(e) => setData("montant", e.target.value)}
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
            {errors.montant && <p className="text-red-500 text-xs mt-1">{errors.montant}</p>}
          </div>

          {/* Mois */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Mois
            </label>
            <input
              type="date"
              value={data.mois}
              onChange={(e) => setData("mois", e.target.value)}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
            {errors.mois && <p className="text-red-500 text-xs mt-1">{errors.mois}</p>}
          </div>

          {/* Bouton de soumission */}
          <div>
            <button
              type="submit"
              className="w-full px-4 py-2 bg-indigo-600 text-white font-bold rounded-lg shadow-md hover:bg-indigo-700 transition duration-300"
            >
              Ajouter
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
