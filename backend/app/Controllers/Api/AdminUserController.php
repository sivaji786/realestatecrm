<?php

namespace App\Controllers\Api;

use CodeIgniter\RESTful\ResourceController;

class AdminUserController extends ResourceController
{
    public function index()
    {
        $db = \Config\Database::connect();
        $builder = $db->table('users');
        $builder->select('users.id, users.name, users.email, users.role_id, roles.name as role_name, users.created_at');
        $builder->join('roles', 'roles.id = users.role_id');
        $builder->orderBy('users.created_at', 'DESC');
        
        $users = $builder->get()->getResult();

        return $this->respond([
            'status' => 'success',
            'data'   => $users
        ]);
    }

    public function create()
    {
        $rules = [
            'name'     => 'required|min_length[3]|max_length[100]',
            'email'    => 'required|valid_email|is_unique[users.email]',
            'password' => 'required|min_length[6]',
            'role_id'  => 'required|is_natural_no_zero'
        ];

        if (!$this->validate($rules)) {
            return $this->failValidationErrors($this->validator->getErrors());
        }

        $db = \Config\Database::connect();
        $data = [
            'name'       => $this->request->getVar('name'),
            'email'      => $this->request->getVar('email'),
            'password'   => password_hash($this->request->getVar('password'), PASSWORD_DEFAULT),
            'role_id'    => $this->request->getVar('role_id'),
            'created_at' => date('Y-m-d H:i:s'),
            'updated_at' => date('Y-m-d H:i:s'),
        ];

        if ($db->table('users')->insert($data)) {
            return $this->respondCreated([
                'status'  => 'success',
                'message' => 'User created successfully'
            ]);
        }

        return $this->failServerError('Failed to create user');
    }
}
