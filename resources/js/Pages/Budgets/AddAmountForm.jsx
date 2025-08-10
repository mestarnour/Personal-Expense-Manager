import React, { useState } from "react";
import { Inertia } from "@inertiajs/inertia";

const AddAmountForm = ({ budgetId, currentMontant }) => {
  const [amountToAdd, setAmountToAdd] = useState("");
  const [loading, setLoading] = useState(false); // Pour afficher un état de chargement
  const [error, setError] = useState(null); // Pour gérer les erreurs

  // Fonction de soumission pour ajouter un montant
  const handleSubmit = (e) => {
    e.preventDefault();

    // Vérifier que le montant est un nombre valide et positif
    if (isNaN(amountToAdd) || parseFloat(amountToAdd) <= 0) {
      alert("Veuillez entrer un montant valide.");
      return;
    }

    setError(null);
    setLoading(true);

    // Soumettre le formulaire à Inertia
    Inertia.post(`/budgets/${budgetId}/add-amount`, {
      amount: amountToAdd,
    }, {
      onSuccess: () => {
        setLoading(false);
        setAmountToAdd(""); // Réinitialiser le champ de montant
      },
      onError: () => {
        setLoading(false);
        setError("Une erreur est survenue lors de l'ajout du montant.");
      }
    });
  };

  return (
    <div className="bg-white p-4 rounded-md shadow-lg">
      <h2 className="text-xl font-semibold text-indigo-600 mb-4">
        Ajouter un Montant au Budget
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Montant */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Montant à ajouter</label>
          <input
            type="number"
            value={amountToAdd}
            onChange={(e) => setAmountToAdd(e.target.value)}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>

        {/* Affichage d'erreur s'il y en a */}
        {error && (
          <div className="text-red-500 text-sm">
            {error}
          </div>
        )}

        {/* Bouton de soumission */}
        <div>
          <button
            type="submit"
            disabled={loading} // Désactivation du bouton durant l'envoi
            className="w-full px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md disabled:bg-gray-500 transition duration-300 hover:bg-indigo-700"
          >
            {loading ? "Chargement..." : "Ajouter le Montant"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddAmountForm;
