<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreatePlotsTable extends Migration
{
    public function up()
    {
        $this->forge->addField([
            'id'          => ['type' => 'INT', 'constraint' => 11, 'unsigned' => true, 'auto_increment' => true],
            'venture_id'  => ['type' => 'INT', 'constraint' => 11, 'unsigned' => true],
            'plot_number' => ['type' => 'VARCHAR', 'constraint' => '50'],
            'status'      => ['type' => 'ENUM', 'constraint' => ['Available', 'Reserved', 'Sold'], 'default' => 'Available'],
            'price'       => ['type' => 'DECIMAL', 'constraint' => '15,2'],
            'created_at'  => ['type' => 'DATETIME', 'null' => true],
            'updated_at'  => ['type' => 'DATETIME', 'null' => true],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->addForeignKey('venture_id', 'ventures', 'id', 'CASCADE', 'CASCADE');
        $this->forge->createTable('plots');
    }

    public function down()
    {
        $this->forge->dropTable('plots');
    }
}
