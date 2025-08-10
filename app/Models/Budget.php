<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Carbon\Carbon;

class Budget extends Model
{
    use HasFactory;

    protected $fillable = ['user_id', 'type', 'montant', 'mois'];

    // Relation avec l'utilisateur
    public function user()
    {
        return $this->belongsTo(User::class);
    }
    public function transactions()
{
    return $this->hasMany(Transaction::class, 'user_id', 'user_id')
        ->whereMonth('date', '=', Carbon::parse($this->mois)->format('m'))
        ->whereYear('date', '=', Carbon::parse($this->mois)->format('Y'));
       
}

}

