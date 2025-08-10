<?php


namespace App\Http\Controllers;

use App\Models\Budget;
use App\Models\BudgetNotification;
use Illuminate\Support\Facades\Auth;

class NotificationsController extends Controller
{
    public function index()
    {
        $user = Auth::user();  // Récupérer l'utilisateur authentifié
        $budgets = $user->budgets;  // Récupérer tous les budgets de l'utilisateur
        
        $notifications = [];

        // Vérifier la progression pour chaque budget
        foreach ($budgets as $budget) {
            $achatTotal = $budget->transactions->where('type', 'achat')->sum('montant');
            $empruntTotal = $budget->transactions->where('type', 'emprunt')->sum('montant');
            
            $progression = ($budget->montant > 0) ? ($achatTotal / $budget->montant) * 100 : 0;
            
            // Si la progression est supérieure ou égale à 70%, envoyer une notification
            if ($progression >= 70) {
                $notifications[] = "Vous avez dépassé 70 % de votre budget pour le mois de {$budget->mois}.";
                if (BudgetNotification::where('budget_id', $budget->id)->exists()) {
                    continue; // Si elle existe déjà, on passe
                }
                    $notifications[] = "Vous avez dépassé 70 % de votre budget pour le mois de {$budget->mois}.";
                    BudgetNotification::create([
                    'user_id' => $user->id,  // L'ID de l'utilisateur
                    'budget_id' => $budget->id,  // L'ID du budget
                    'message' => "Vous avez dépassé 70 % de votre budget pour le mois de {$budget->mois}.",  // Message de la notification
                    'read' => false,  // La notification est considérée comme non lue initialement
                ]);
                //dd($notifications);
                //$notifications = [
                 //   'message' => $notifications->message,
                //    'id' => $notifications->id  // Ajouter l'ID de la notification
                //];
            }

        }


        // Retourner les notifications à la vue
        return inertia('Notifications/Index', [
            'notifications' => $notifications
        ]);
    }

    // Marquer une notification comme lue
    public function markAsRead($id)
    {
        $notification = BudgetNotification::find($id);

        if ($notification && $notification->user_id == auth()->id()) {
            $notification->update(['read' => true]);
        }

        return redirect()->route('budget.notifications');
    }
}
