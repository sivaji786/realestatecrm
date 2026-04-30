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
            JWT::decode($token, new Key($key, 'HS256'));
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
