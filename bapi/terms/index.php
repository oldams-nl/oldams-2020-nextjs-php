<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Access-Control-Allow-Headers, Origin,Accept, X-Requested-With, Content-Type, Access-Control-Request-Method, Access-Control-Request-Headers');
header("Content-type: application/json; charset=utf-8");
define('WP_USE_THEMES', false);
require_once __DIR__ . '/../../../wp-load.php';
$db = mysqli_connect('localhost:3306', DB_USER, DB_PASSWORD);
mysqli_select_db($db, DB_NAME);
mysqli_query($db, 'SET NAMES utf8');

$placeids = $_GET['ids'];

if (empty($placeids)) {
  echo "[]";
  exit;
}

$placeids = join(",", array_map("intval", explode(",", $placeids)));

$query = "SELECT * FROM oldams_terms WHERE place_id IN ($placeids)";

$places = [];

if ($result = mysqli_query($db, $query)) {

    /* извлечение ассоциативного массива */
    while ($row = mysqli_fetch_assoc($result)) {
        $places[] = $row;
    }

    /* удаление выборки */
    mysqli_free_result($result);
}

$out = json_encode($places);

echo $out;
