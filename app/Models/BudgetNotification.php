<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;
use Illuminate\Database\Eloquent\Factories\HasFactory;
class BudgetNotification extends Model
{
    use HasFactory;

    // Propriétés de mass-assignable
    protected $fillable = [
        'user_id',
        'budget_id',
        'message',
        'read',
    ];

    /**
     * Récupérer le budget associé à cette notification.
     */
    public function budget()
    {
        return $this->belongsTo(Budget::class, 'budget_id');
    }

    /**
     * Récupérer l'utilisateur associé à cette notification.
     */
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}

