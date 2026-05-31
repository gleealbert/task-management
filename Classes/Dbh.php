<?php

class Dbh {
    //properties 

    private $host = "localhost";
    private $dbname = "todo_system";
    private $dbusername = "root";
    private $dbpassword = "";

    protected function connection(){
        try{
            $pdo = new PDO("mysql:host=" . $this->host . ";dbname=" . $this->dbname, $this->dbusername, $this->dbpassword);
            $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            // echo "connection successful";
            return $pdo;
        } catch(PDOException $e){
            die("Connection failed: " . $e->getMessage());
        }
    }


    public function getConnection(){
        return $this->connection();
    }

    public function getTodo(){
        $query = "SELECT * FROM `todo`";
        return $query; 
    }
}

