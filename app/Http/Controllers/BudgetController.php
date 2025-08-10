<?php

namespace App\Http\Controllers;

use App\Models\Budget;
use Illuminate\Http\Request;

class BudgetController extends Controller
{
    public function index()
{
    $budgets = auth()->user()->budgets->map(function ($budget) {
        // Sum the amounts of 'achat' transactions
        $achatTotal = $budget->transactions->where('type', 'achat')->sum('montant');
        
        // Sum the amounts of 'emprunt' transactions
        $empruntTotal = $budget->transactions->where('type', 'emprunt')->sum('montant');
        
        // Remaining budget calculation: subtract total 'achat' transactions, and add 'emprunt' transactions
        $reste = $budget->montant - $achatTotal - $empruntTotal; // Take 'achat' off and add 'emprunt'

        $progression = ($budget->montant > 0) ? ($achatTotal / $budget->montant) * 100 : 0;

        return [
            'id' => $budget->id,
            'mois' => $budget->mois,
            'type' => $budget->type,
            'montant' => $budget->montant,
            'realise' => $achatTotal, // Sum of 'achat' transactions
            'reste' => $reste, // Remaining budget
            'progression' => round($progression, 2), // Rounded progression percentage
        ];
    });
    return inertia('Budgets/Index', ['budgets' => $budgets]);
}

    public function create()
    {
        return inertia('Budgets/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'type' => 'required|in:revenu,emprunt',
            'montant' => 'required|numeric',
            'mois' => 'required|date',
        ]);

        auth()->user()->budgets()->create($request->all()); // Associer le budget à l'utilisateur
        
        return redirect()->route('budgets.index')->with('success', 'Budget ajouté avec succès !');
    }
    public function addAmount(Request $request, $budgetId)
{
    // Valider la demande
    $validated = $request->validate([
        'amount' => 'required|numeric|min:0.01',
    ]);
    
    // Trouver le budget par ID
    $budget = auth()->user()->budgets()->findOrFail($budgetId);

    // Ajouter le montant au montant actuel
    $budget->montant += $validated['amount'];
    $budget->save();
    
    // Vous pouvez aussi mettre à jour les autres informations comme les transactions si nécessaire
    
    // Retourner la vue avec les informations mises à jour
    return redirect()->route('budgets.index');  // Remplacez par la route que vous utilisez pour la liste des budgets
}

}
