<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\BudgetController;
use App\Http\Controllers\NotificationsController;
use App\Http\Controllers\TicketsController;
/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::middleware('auth')->group(function () {
    
    Route::get('/transactions/chart', [TransactionController::class, 'showChart'])
        ->name('transactions.chart');
    Route::get('transactions/all', [TransactionController::class, 'all'])
        ->name('transactions.all');
    
    
    Route::resource('transactions', TransactionController::class);
});
Route::middleware('auth')->group(function () {
    Route::resource('budgets', BudgetController::class); // CRUD pour les budgets
    Route::get('/budgets/{budget}/transactions', [BudgetController::class, 'transactions'])->name('budgets.transactions');
    Route::post('/budgets/{budget}/add-amount', [BudgetController::class, 'addAmount'])->name('budgets.addAmount');
    


});

Route::middleware('auth')->group(function(){
    Route::get('/notifications', [NotificationsController::class, 'index'])->name('budget.notifications');
     Route::post('/notifications/{id}/mark-as-read', [NotificationsController::class, 'markAsRead']);
   
});
Route::middleware('auth')->group(function () {
    Route::get('/tickets', [TicketsController::class, 'index'])->name('tickets.index');
    Route::post('/tickets', [TicketsController::class, 'store'])->name('tickets.store');
    Route::delete('/tickets/{id}', [TicketController::class, 'destroy'])->name('tickets.destroy');

});


require __DIR__.'/auth.php';
