<?php

namespace App\Controllers\Api;

use CodeIgniter\RESTful\ResourceController;

class AdminVentureController extends ResourceController
{
    public function index()
    {
        $db = \Config\Database::connect();
        
        // Fetch all ventures with aggregated plot counts
        $builder = $db->table('ventures');
        $builder->select('ventures.*, 
            COUNT(plots.id) as total_plots,
            SUM(CASE WHEN plots.status = "Sold" THEN 1 ELSE 0 END) as sold_plots,
            SUM(CASE WHEN plots.status = "Available" THEN 1 ELSE 0 END) as available_plots');
        $builder->join('plots', 'plots.venture_id = ventures.id', 'left');
        $builder->groupBy('ventures.id');
        $builder->orderBy('ventures.created_at', 'DESC');
        
        $ventures = $builder->get()->getResult();

        return $this->respond([
            'status' => 'success',
            'data'   => $ventures
        ]);
    }

    public function create()
    {
        $rules = [
            'name' => 'required|min_length[3]|max_length[150]',
        ];

        if (!$this->validate($rules)) {
            return $this->failValidationErrors($this->validator->getErrors());
        }

        $db = \Config\Database::connect();
        $data = [
            'name'        => $this->request->getVar('name'),
            'description' => $this->request->getVar('description'),
            'created_by'  => $this->request->user->uid, // Provided by AuthFilter
            'created_at'  => date('Y-m-d H:i:s'),
            'updated_at'  => date('Y-m-d H:i:s'),
        ];

        if ($db->table('ventures')->insert($data)) {
            $data['id'] = $db->insertID();
            $data['total_plots'] = 0;
            $data['sold_plots'] = 0;
            $data['available_plots'] = 0;

            return $this->respondCreated([
                'status'  => 'success',
                'message' => 'Venture created successfully',
                'data'    => $data
            ]);
        }

        return $this->failServerError('Failed to create venture');
    }
}
