<?php

namespace App\Controllers\Api;

use CodeIgniter\RESTful\ResourceController;

class AdminPlotController extends ResourceController
{
    public function listByVenture($ventureId)
    {
        $db = \Config\Database::connect();
        
        $builder = $db->table('plots');
        $builder->select('plots.*, users.name as customer_name');
        
        // We will join transactions and users to see who owns it if sold
        $builder->join('transactions', 'transactions.plot_id = plots.id AND transactions.status = "Completed"', 'left');
        $builder->join('users', 'users.id = transactions.customer_id', 'left');
        
        $builder->where('plots.venture_id', $ventureId);
        $builder->orderBy('plots.plot_number', 'ASC');
        
        $plots = $builder->get()->getResult();

        return $this->respond([
            'status' => 'success',
            'data'   => $plots
        ]);
    }

    public function batchGenerate($ventureId)
    {
        $rules = [
            'count'         => 'required|is_natural_no_zero',
            'prefix'        => 'permit_empty|string',
            'default_price' => 'required|numeric'
        ];

        if (!$this->validate($rules)) {
            return $this->failValidationErrors($this->validator->getErrors());
        }

        $count  = (int) $this->request->getVar('count');
        $prefix = $this->request->getVar('prefix') ?? 'Plot-';
        $price  = $this->request->getVar('default_price');

        $db = \Config\Database::connect();
        
        // Find current max plot number to start from
        $existing = $db->table('plots')->where('venture_id', $ventureId)->countAllResults();
        
        $data = [];
        for ($i = 1; $i <= $count; $i++) {
            $plotNumber = $existing + $i;
            $data[] = [
                'venture_id'  => $ventureId,
                'plot_number' => $prefix . $plotNumber,
                'status'      => 'Available',
                'price'       => $price,
                'created_at'  => date('Y-m-d H:i:s'),
                'updated_at'  => date('Y-m-d H:i:s'),
            ];
        }

        if ($db->table('plots')->insertBatch($data)) {
            return $this->respondCreated([
                'status'  => 'success',
                'message' => "$count plots generated successfully"
            ]);
        }

        return $this->failServerError('Failed to generate plots');
    }

    public function show($id = null)
    {
        $db = \Config\Database::connect();
        
        $plot = $db->table('plots')
                   ->select('plots.*, ventures.name as venture_name')
                   ->join('ventures', 'ventures.id = plots.venture_id')
                   ->where('plots.id', $id)
                   ->get()
                   ->getRow();

        if (!$plot) {
            return $this->failNotFound('Plot not found');
        }

        // Fetch transactions for this plot
        $transactions = $db->table('transactions')
                           ->select('transactions.*, users.name as customer_name')
                           ->join('users', 'users.id = transactions.customer_id')
                           ->where('plot_id', $id)
                           ->orderBy('transaction_date', 'DESC')
                           ->get()
                           ->getResult();

        // Get the current "owner" (last customer who made a successful transaction)
        $customer = null;
        if (!empty($transactions)) {
            $lastTx = $transactions[0];
            $customer = $db->table('users')->where('id', $lastTx->customer_id)->get()->getRow();
        }

        return $this->respond([
            'status' => 'success',
            'data'   => [
                'plot'         => $plot,
                'customer'     => $customer,
                'transactions' => $transactions
            ]
        ]);
    }

    public function updatePlot($id)
    {
        $rules = [
            'status' => 'required|in_list[Available,Reserved,Sold]',
            'price'  => 'permit_empty|numeric'
        ];

        if (!$this->validate($rules)) {
            return $this->failValidationErrors($this->validator->getErrors());
        }

        $db = \Config\Database::connect();
        $data = [
            'status'     => $this->request->getVar('status'),
            'updated_at' => date('Y-m-d H:i:s')
        ];

        if ($this->request->getVar('price')) {
            $data['price'] = $this->request->getVar('price');
        }

        if ($db->table('plots')->where('id', $id)->update($data)) {
            return $this->respond([
                'status'  => 'success',
                'message' => 'Plot updated successfully'
            ]);
        }

        return $this->failServerError('Failed to update plot');
    }
}
