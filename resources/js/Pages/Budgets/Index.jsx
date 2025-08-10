import React from "react";
import { Link } from "@inertiajs/react";
import AddAmountForm from "./AddAmountForm";

export default function Index({ budgets }) {
    const sortedBudgets = [...budgets].sort((a, b) => new Date(b.mois) - new Date(a.mois));

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-gray-800">
      <div className="container mx-auto p-6">
        <h1 className="text-3xl font-bold text-center text-white mb-6">
          Budgets Mensuels
        </h1>
        {/* Lien vers le dashboard */}
        <Link
          href="/dashboard"
          className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-md shadow-md mb-6 hover:bg-indigo-700 transition duration-300"
        >
          Retour au Dashboard
        </Link>
        {/* Lien pour créer un budget */}
        <Link
          href="/budgets/create"
          className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-md shadow-md mb-6 hover:bg-indigo-700 transition duration-300"
        >
          Créer un Budget
        </Link>

        <table className="min-w-full bg-white border-collapse border border-gray-300 shadow-lg rounded-lg">
          <thead>
            <tr className="bg-indigo-700 text-white">
              <th className="px-4 py-3 text-left">Mois</th>
              <th className="px-4 py-3 text-left">Type</th>
              <th className="px-4 py-3 text-left">Montant</th>
              <th className="px-4 py-3 text-left">Réalisé</th>
              <th className="px-4 py-3 text-left">Reste</th>
              <th className="px-4 py-3 text-left">Progression</th>
              <th className="px-4 py-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {sortedBudgets.map((budget) => (
              <tr key={budget.id} className="even:bg-gray-50">
                <td className="px-4 py-3">{budget.mois}</td>
                <td className="px-4 py-3">{budget.type}</td>
                <td className="px-4 py-3">{budget.montant} €</td>
                <td className="px-4 py-3">{budget.realise} €</td>
                <td className="px-4 py-3">{budget.reste} €</td>
                <td className="px-4 py-3">
                  <div className="w-full bg-gray-200 h-4 rounded">
                    <div
                      className={`h-4 rounded ${budget.progression > 100 ? 'bg-red-500' : 'bg-green-500'}`}
                      style={{ width: `${budget.progression > 100 ? 100 : budget.progression}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-600">{budget.progression}%</p>
                </td>
                <td className="px-4 py-3">
                  {/* Lien pour ouvrir le formulaire d'ajout de montant */}
                  <AddAmountForm
                    budgetId={budget.id}
                    currentMontant={budget.montant}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
