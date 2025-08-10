<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
{
    Schema::table('budget_notifications', function (Blueprint $table) {
        $table->foreignId('budget_id')->constrained('budgets')->onDelete('cascade'); // Ajoute une clé étrangère vers budgets
    });
}

public function down()
{
    Schema::table('budget_notifications', function (Blueprint $table) {
        $table->dropColumn('budget_id'); // On supprime la colonne si nécessaire
    });
}
};
