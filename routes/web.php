<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider or bootstrap/app.php.
|
*/

// Catch-all route to serve the React SPA for any non-API path
Route::get('/{any?}', function () {
    return view('app');
})->where('any', '^(?!api).*$');
