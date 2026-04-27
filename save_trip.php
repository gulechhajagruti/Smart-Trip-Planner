<?php
include 'db.php';

if(isset($_POST['destination'])) {

    $destination = $_POST['destination'];
    $days = $_POST['days'];
    $budget = $_POST['budget'];
    $type = $_POST['type'];

    
    if(empty($destination) || empty($days) || empty($budget)) {
        echo "invalid";
        exit();
    }

    
    $sql = "INSERT INTO trips (destination, days, budget, type)
            VALUES ('$destination', $days, $budget, '$type')";

    if (mysqli_query($conn, $sql)) {
        echo "saved";
    } else {
        echo "error";
    }

} else {
    echo "no data";
}
?>