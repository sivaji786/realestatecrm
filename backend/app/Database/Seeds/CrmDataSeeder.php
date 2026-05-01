<?php

namespace App\Database\Seeds;

use CodeIgniter\Database\Seeder;

class CrmDataSeeder extends Seeder
{
    public function run()
    {
        $db = \Config\Database::connect();

        // 1. Seed Ventures
        $venturesData = [
            [
                'name'        => 'Green Valley Estate',
                'description' => 'A lush green residential project near the hills.',
                'created_by'  => 1,
                'created_at'  => date('Y-m-d H:i:s'),
                'updated_at'  => date('Y-m-d H:i:s'),
            ],
            [
                'name'        => 'Blue Ocean Residency',
                'description' => 'Premium luxury plots with beach-side views.',
                'created_by'  => 1,
                'created_at'  => date('Y-m-d H:i:s'),
                'updated_at'  => date('Y-m-d H:i:s'),
            ],
            [
                'name'        => 'Sunset Hills',
                'description' => 'High-elevation plots with panoramic city views.',
                'created_by'  => 1,
                'created_at'  => date('Y-m-d H:i:s'),
                'updated_at'  => date('Y-m-d H:i:s'),
            ],
        ];

        $db->table('ventures')->insertBatch($venturesData);

        // 2. Seed Plots for each venture
        $ventureIds = [1, 2, 3]; // Assuming IDs start from 1
        $plotsData = [];
        
        foreach ($ventureIds as $vId) {
            for ($i = 1; $i <= 10; $i++) {
                $plotsData[] = [
                    'venture_id'  => $vId,
                    'plot_number' => "P-" . str_pad($i, 2, "0", STR_PAD_LEFT),
                    'status'      => ($i <= 2) ? 'Sold' : (($i == 3) ? 'Reserved' : 'Available'),
                    'price'       => ($vId * 50000) + ($i * 1000),
                    'created_at'  => date('Y-m-d H:i:s'),
                    'updated_at'  => date('Y-m-d H:i:s'),
                ];
            }
        }

        $db->table('plots')->insertBatch($plotsData);

        // 3. Seed Transactions for 'Sold' plots
        // Let's get the IDs of the plots we just marked as 'Sold'
        $soldPlots = $db->table('plots')->where('status', 'Sold')->get()->getResult();
        $transactionsData = [];

        foreach ($soldPlots as $plot) {
            $transactionsData[] = [
                'plot_id'          => $plot->id,
                'customer_id'      => 3, // John Doe Customer
                'amount'           => $plot->price,
                'status'           => 'Completed',
                'transaction_date' => date('Y-m-d H:i:s'),
                'created_at'       => date('Y-m-d H:i:s'),
                'updated_at'       => date('Y-m-d H:i:s'),
            ];
        }

        if (!empty($transactionsData)) {
            $db->table('transactions')->insertBatch($transactionsData);
        }
    }
}
