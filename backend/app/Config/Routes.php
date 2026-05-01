<?php

use CodeIgniter\Router\RouteCollection;

/**
 * @var RouteCollection $routes
 */
$routes->get('/', 'Home::index');

$routes->group('api', function ($routes) {
    $routes->get('test', 'Api\TestController::index');
    
    // Auth Routes
    $routes->post('login', 'Api\AuthController::login');
    $routes->get('me', 'Api\AuthController::me', ['filter' => 'auth']);

    // Admin Routes (Role 1)
    $routes->group('admin', ['filter' => 'auth:1'], function ($routes) {
        // Ventures
        $routes->get('ventures', 'Api\AdminVentureController::index');
        $routes->post('ventures', 'Api\AdminVentureController::create');
        
        // Plots
        $routes->get('ventures/(:num)/plots', 'Api\AdminPlotController::listByVenture/$1');
        $routes->get('plots/(:num)', 'Api\AdminPlotController::show/$1');
        $routes->post('ventures/(:num)/plots/batch', 'Api\AdminPlotController::batchGenerate/$1');
        $routes->put('plots/(:num)', 'Api\AdminPlotController::updatePlot/$1');
        
        // Users
        $routes->get('users', 'Api\AdminUserController::index');
        $routes->post('users', 'Api\AdminUserController::create');
        
        // Transactions
        $routes->get('transactions', 'Api\AdminTransactionController::index');
        $routes->post('transactions', 'Api\AdminTransactionController::create');
    });
});
