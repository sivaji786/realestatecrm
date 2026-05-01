<?php

namespace App\Controllers\Api;

use CodeIgniter\RESTful\ResourceController;

class AdminTransactionController extends ResourceController
{
    public function index()
    {
        $db = \Config\Database::connect();
        $builder = $db->table('transactions');
        $builder->select('transactions.*, plots.plot_number, ventures.name as venture_name, users.name as customer_name');
        $builder->join('plots', 'plots.id = transactions.plot_id');
        $builder->join('ventures', 'ventures.id = plots.venture_id');
        $builder->join('users', 'users.id = transactions.customer_id');
        $builder->orderBy('transactions.created_at', 'DESC');
        
        $transactions = $builder->get()->getResult();

        return $this->respond([
            'status' => 'success',
            'data'   => $transactions
        ]);
    }

    public function create()
    {
        $rules = [
            'plot_id'     => 'required|is_natural_no_zero',
            'customer_id' => 'required|is_natural_no_zero',
            'amount'      => 'required|numeric',
            'status'      => 'required|in_list[Pending,Completed,Failed]'
        ];

        if (!$this->validate($rules)) {
            return $this->failValidationErrors($this->validator->getErrors());
        }

        $db = \Config\Database::connect();
        $data = [
            'plot_id'          => $this->request->getVar('plot_id'),
            'customer_id'      => $this->request->getVar('customer_id'),
            'amount'           => $this->request->getVar('amount'),
            'status'           => $this->request->getVar('status'),
            'transaction_date' => date('Y-m-d H:i:s'),
            'created_at'       => date('Y-m-d H:i:s'),
            'updated_at'       => date('Y-m-d H:i:s'),
        ];

        $db->transStart();
        
        $db->table('transactions')->insert($data);
        
        // Calculate total paid for this plot
        $totalPaid = $db->table('transactions')
                        ->where('plot_id', $data['plot_id'])
                        ->where('status', 'Completed')
                        ->selectSum('amount')
                        ->get()
                        ->getRow()
                        ->amount ?? 0;

        // Get plot price
        $plot = $db->table('plots')->where('id', $data['plot_id'])->get()->getRow();
        
        $newStatus = $plot->status;
        if ($totalPaid >= $plot->price) {
            $newStatus = 'Sold';
        } else if ($totalPaid > 0) {
            $newStatus = 'Reserved';
        }

        $db->table('plots')->where('id', $data['plot_id'])->update([
            'status' => $newStatus,
            'updated_at' => date('Y-m-d H:i:s')
        ]);

        $db->transComplete();

        if ($db->transStatus() === false) {
            return $this->failServerError('Failed to record transaction');
        }

        return $this->respondCreated([
            'status'  => 'success',
            'message' => 'Transaction recorded successfully'
        ]);
    }
}
