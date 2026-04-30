<?php

namespace App\Controllers\Api;

use CodeIgniter\RESTful\ResourceController;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Exception;

class AuthController extends ResourceController
{
    public function login()
    {
        $rules = [
            'email'    => 'required|valid_email',
            'password' => 'required|min_length[6]'
        ];

        if (!$this->validate($rules)) {
            return $this->failValidationErrors($this->validator->getErrors());
        }

        $email    = $this->request->getVar('email');
        $password = $this->request->getVar('password');

        $db      = \Config\Database::connect();
        $builder = $db->table('users');
        $user    = $builder->where('email', $email)->get()->getRow();

        if (!$user) {
            return $this->failNotFound('User not found');
        }

        $verify = password_verify($password, $user->password);
        if (!$verify) {
            return $this->failUnauthorized('Invalid password');
        }

        $key = getenv('JWT_SECRET');
        $iat = time();
        $exp = $iat + 3600;

        $payload = [
            'iss' => 'RealEstateCRM',
            'aud' => 'RealEstateCRMClient',
            'iat' => $iat,
            'exp' => $exp,
            'uid' => $user->id,
            'role_id' => $user->role_id,
        ];

        $token = JWT::encode($payload, $key, 'HS256');

        return $this->respond([
            'status' => 'success',
            'token'  => $token,
            'user'   => [
                'id'      => $user->id,
                'name'    => $user->name,
                'email'   => $user->email,
                'role_id' => $user->role_id
            ]
        ]);
    }

    public function me()
    {
        $key = getenv('JWT_SECRET');
        $header = $this->request->getServer('HTTP_AUTHORIZATION');

        if (!$header) {
            return $this->failUnauthorized('Token Required');
        }

        $token = explode(' ', $header)[1] ?? null;

        if (!$token) {
            return $this->failUnauthorized('Token Missing');
        }

        try {
            $decoded = JWT::decode($token, new Key($key, 'HS256'));
            
            $db      = \Config\Database::connect();
            $user    = $db->table('users')->select('id, role_id, name, email')->where('id', $decoded->uid)->get()->getRow();

            if (!$user) {
                return $this->failNotFound('User not found');
            }

            return $this->respond([
                'status' => 'success',
                'user'   => $user
            ]);
            
        } catch (Exception $ex) {
            return $this->failUnauthorized('Invalid Token: ' . $ex->getMessage());
        }
    }
}
