<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Transaction extends Model
{
    use HasFactory;
     // Les champs qui peuvent être remplis dans la base de données
    protected $fillable = [
        'user_id',
        'montant',
        'type',
        'categorie',
        'description',
        'date',
    ];

    // Relation : Une transaction appartient à un utilisateur
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
