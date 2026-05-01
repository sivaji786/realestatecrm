<?php

namespace App\Filters;

use CodeIgniter\Filters\FilterInterface;
use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Exception;

class AuthFilter implements FilterInterface
{
    public function before(RequestInterface $request, $arguments = null)
    {
        $key = getenv('JWT_SECRET');
        $header = $request->getServer('HTTP_AUTHORIZATION');

        if (!$header) {
            $response = service('response');
            return $response->setJSON(['status' => 'error', 'message' => 'Token Required'])->setStatusCode(401);
        }

        $token = explode(' ', $header)[1] ?? null;

        if (!$token) {
            $response = service('response');
            return $response->setJSON(['status' => 'error', 'message' => 'Token Missing'])->setStatusCode(401);
        }

        try {
            $decoded = JWT::decode($token, new Key($key, 'HS256'));
            
            // Inject user info into request so controllers can use it
            $request->user = $decoded;

            // Check roles if arguments are provided
            if (!empty($arguments)) {
                $roleId = (string) $decoded->role_id;
                if (!in_array($roleId, $arguments)) {
                    $response = service('response');
                    return $response->setJSON(['status' => 'error', 'message' => 'Forbidden Access'])->setStatusCode(403);
                }
            }
            
        } catch (Exception $ex) {
            $response = service('response');
            return $response->setJSON(['status' => 'error', 'message' => 'Invalid Token: ' . $ex->getMessage()])->setStatusCode(401);
        }
    }

    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null)
    {
        // Do nothing here
    }
}
