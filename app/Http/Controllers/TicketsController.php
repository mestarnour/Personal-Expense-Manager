<?php

namespace App\Http\Controllers;

use App\Models\Ticket;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class TicketsController extends Controller
{
    // Afficher tous les tickets de l'utilisateur
    public function index()
    {
        $tickets = auth()->user()->tickets()->latest()->get();
        return inertia('Tickets', ['tickets' => $tickets]);
    }

    // Ajouter un nouveau ticket
    public function store(Request $request)
    {
        $request->validate([
            'description' => 'nullable|string|max:255',
            'photo' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048',
            'date' => 'required|date',
        ]);

        $photoPath = $request->file('photo')->store('tickets', 'public');

        Ticket::create([
            'user_id' => auth()->id(),
            'description' => $request->description,
            'photo_path' => $photoPath,
            'date' => $request->date,
        ]);

        return redirect()->route('tickets.index');
    }
    public function destroy($id)
{
    $ticket = Ticket::findOrFail($id);

    // Vérifie si le ticket appartient à l'utilisateur connecté
    if ($ticket->user_id !== auth()->id()) {
        return redirect()->route('tickets.index')->with('error', 'Action non autorisée.');
    }

    // Supprimer le fichier d'image
    if ($ticket->image_path) {
        Storage::delete('public/' . $ticket->image_path);
    }

    // Supprimer le ticket de la base de données
    $ticket->delete();

    return redirect()->route('tickets.index')->with('success', 'Ticket supprimé avec succès.');
}

}
