<?php
require __DIR__ . '/../inc/admin.php';
if ($_SERVER['REQUEST_METHOD'] === 'POST') { $_SESSION = []; session_destroy(); }
header('Location: /admin/login.php');
