<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateRolesTable extends Migration
{
    public function up()
    {
        $this->forge->addField([
            'id'          => ['type' => 'INT', 'constraint' => 11, 'unsigned' => true, 'auto_increment' => true],
            'name'        => ['type' => 'VARCHAR', 'constraint' => '50'],
        ]);
        $this->forge->addKey('id', true);
        $this->forge->createTable('roles');
        
        // Insert default roles
        $db = \Config\Database::connect();
        $db->table('roles')->insertBatch([
            ['name' => 'Admin'],
            ['name' => 'Sales'],
            ['name' => 'Customer']
        ]);
    }

    public function down()
    {
        $this->forge->dropTable('roles');
    }
}
