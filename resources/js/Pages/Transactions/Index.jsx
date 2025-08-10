import React from "react";
import { Link } from "@inertiajs/react";

const Index = ({ transactions, achats, emprunts, solde, filters }) => {
  return (
    <div className="relative min-h-screen flex flex-col items-center bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-gray-800">
      <div className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Titre principal */}
        <div className="text-center mb-10 text-white">
          <h1 className="text-4xl font-extrabold drop-shadow-lg">
            Gestion des Transactions
          </h1>
          <p className="mt-2 text-lg font-light drop-shadow-lg">
            Consultez et gérez vos finances facilement.
          </p>
        </div>

        {/* Filtres */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h3 className="text-gray-800 font-semibold mb-4">Filtres</h3>
          <form
            action="/transactions"
            method="GET"
            className="space-y-4 sm:space-y-0 sm:flex sm:space-x-4"
          >
            <select
              name="type"
              className="border-gray-300 text-gray-800 p-2 rounded-md shadow"
              defaultValue={filters?.type || ""}
            >
              <option value="">Tous les types</option>
              <option value="achat">Achats</option>
              <option value="emprunt">Emprunts</option>
            </select>
            <select
              name="periode"
              className="border-gray-300 text-gray-800 p-2 rounded-md shadow"
              defaultValue={filters?.periode || ""}
            >
              <option value="">Toutes les périodes</option>
              <option value="dernier_mois">Dernier mois</option>
              <option value="cette_semaine">Cette semaine</option>
              <option value="ce_mois">Ce mois</option>
            </select>
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-500 text-white font-medium rounded-md shadow hover:bg-indigo-600 transition"
            >
              Filtrer
            </button>
          </form>
        </div>

        {/* Résumé des totaux */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-white text-gray-800 p-4 rounded-lg shadow-md">
            <h3 className="font-semibold text-lg">Achtas</h3>
            <p className="text-2xl font-extrabold text-green-600">{achats} DA</p>
          </div>
          <div className="bg-white text-gray-800 p-4 rounded-lg shadow-md">
            <h3 className="font-semibold text-lg">Emprunts</h3>
            <p className="text-2xl font-extrabold text-red-600">{emprunts} DA</p>
          </div>
          <div className="bg-white text-gray-800 p-4 rounded-lg shadow-md">
            <h3 className="font-semibold text-lg">Solde</h3>
            <p className="text-2xl font-extrabold text-blue-600">{solde} DA</p>
          </div>
        </div>

        {/* Lien pour créer une transaction */}
        <div className="mb-6 text-center">
          <Link
            href="/transactions/create"
            className="px-6 py-3 bg-green-500 text-white font-semibold rounded-full shadow-md hover:bg-green-600 transition"
          >
            Créer une nouvelle transaction
          </Link>
        </div>
        <Link href="/dashboard"
  className="px-6 py-3 mb-4 inline-block bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
>
  Retour au Dashboard
</Link>


        {/* Tableau des transactions */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <table className="min-w-full text-left">
            <thead className="bg-indigo-500 text-white">
              <tr>
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Montant</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Type</th>
                <th className="px-6 py-3">Catégorie</th>
                <th className="px-6 py-3">Description</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.length > 0 ? (
                transactions.map((transaction) => (
                  <tr
                    key={transaction.id}
                    className="even:bg-gray-50 hover:bg-gray-100"
                  >
                    <td className="px-6 py-4 border">{transaction.id}</td>
                    <td className="px-6 py-4 border">{transaction.montant} DA</td>
                    <td className="px-6 py-4 border">{transaction.date}</td>
                    <td className="px-6 py-4 border">{transaction.type}</td>
                    <td className="px-6 py-4 border">{transaction.categorie}</td>
                    <td className="px-6 py-4 border">
                      {transaction.description || "N/A"}
                    </td>
                    <td className="px-6 py-4 border">
                      <Link
                        href={`/transactions/${transaction.id}/edit`}
                        className="text-indigo-600 hover:underline mr-2"
                      >
                        Modifier
                      </Link>
                      <Link
                        as="button"
                        method="delete"
                        href={`/transactions/${transaction.id}`}
                        className="text-red-600 hover:underline"
                        onClick={(e) => {
                          if (
                            !window.confirm(
                              "Êtes-vous sûr de vouloir supprimer cette transaction ?"
                            )
                          ) {
                            e.preventDefault();
                          }
                        }}
                      >
                        Supprimer
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-6 text-gray-800">
                    Aucune transaction disponible.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bas de page */}
      <div className="absolute bottom-4 text-sm text-gray-300 text-center">
        &copy; {new Date().getFullYear()} Gestion de Dépenses - Tous droits réservés.
      </div>
    </div>
  );
};

export default Index;
