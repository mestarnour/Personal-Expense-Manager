<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Transaction;
use Inertia\Inertia;


class TransactionController extends Controller
{
    public function index(Request $request)
{
    // Récupérer les transactions de l'utilisateur connecté
    $transactionsQuery = auth()->user()->transactions();

    // Filtrage par type (revenus/dépenses)
    if ($request->filled('type') && in_array($request->type, ['emprunt', 'achat'])) {
        $transactionsQuery->where('type', $request->type);
    }

    // Filtrage par période (par exemple, dernier mois)
    if ($request->filled('periode')) {
        if ($request->periode === 'dernier_mois') {
            $transactionsQuery->whereBetween('date', [
                now()->subMonth()->startOfMonth(),
                now()->subMonth()->endOfMonth(),
            ]);
        } elseif ($request->ifperiode === 'ce_mois') {
            $transactionsQuery->whereBetween('date', [
                now()->startOfMonth(),
                now()->endOfMonth(),
            ]);
        } elseif ($request->periode === 'cette_semaine') {
            $transactionsQuery->whereBetween('date', [
                now()->startOfWeek(),
                now()->endOfWeek(),
            ]);
        }
    }

    // Récupérer les transactions filtrées
    $transactions = $transactionsQuery->get();

   

    // Calculer les totaux des achats, emprunts et solde
    $achats = $transactions->where('type', 'achat')->sum('montant');;
    $emprunts = $transactions->where('type', 'emprunt')->sum('montant');
    $solde =-($achats + $emprunts);

    // Retourner les données à la vue avec Inertia
    return inertia('Transactions/Index', [
        'transactions' => $transactions,
        'achats'=>$achats,
        'emprunts' => $emprunts,
        'solde' => $solde,
        'filters' => $request->only('type', 'periode'),
    ]);
}
    
    // Afficher le formulaire pour ajouter une nouvelle transaction
    public function create()
    {
        return inertia('Transactions/Create'); // Retourne le formulaire de création avec Inertia
    }

    // Enregistrer une nouvelle transaction
    public function store(Request $request)
    {
        $request->validate([
            'montant' => 'required|numeric',
            'type' => 'required|in:achat,emprunt',
            'categorie' => 'required|string',
            'description' => 'nullable|string',
            'date' => 'required|date',
        ]);

        // Crée une transaction associée à l'utilisateur actuel avec Inertia
        auth()->user()->transactions()->create($request->all());
    
        return redirect()->route('transactions.index');
    }

    // Afficher le formulaire pour modifier une transaction
    public function edit(Transaction $transaction)
    {
        return inertia('Transactions/Edit', [
            'transaction' => $transaction, // Envoie la transaction actuelle pour modification
        ]);
    }

    // Mettre à jour une transaction
    public function update(Request $request, Transaction $transaction)
    {
        $request->validate([
            'montant' => 'required|numeric',
            'type' => 'required|in:achat,emprunt',
            'categorie' => 'required|string',
            'description' => 'nullable|string',
            'date' => 'required|date',
        ]);

        $transaction->update($request->all()); // Mise à jour de la transaction
        
        return redirect()->route('transactions.index');
    }

    // Supprimer une transaction
    public function destroy(Transaction $transaction)
    {
        $transaction->delete(); // Suppression de la transaction

        return redirect()->route('transactions.index');
    }
    // DashboardController.php
    public function showChart(Request $request)
{
    $transactions = auth()->user()->transactions()
        ->whereBetween('date', [
            now()->startOfMonth(),
            now()->endOfMonth(),
        ])
        ->where('type', 'achat')
        ->get();

    // Modifier le groupement pour avoir le total par catégorie
    $groupedByMonthAndCategory = $transactions->groupBy('categorie')
        ->map(function ($group) {
            return $group->sum('montant'); 
        });

    return inertia('Transactions/TransactionsChart', [
        'groupedByMonthAndCategory' => $groupedByMonthAndCategory
    ]);
}
}
