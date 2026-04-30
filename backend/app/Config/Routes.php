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
});
