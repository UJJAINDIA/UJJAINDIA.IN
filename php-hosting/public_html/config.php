<?php
/*
 * UJJAINDIA website settings. Edit the values in quotes, then upload this file.
 * Never share this file: it holds your database password.
 */
if (!defined('UJJ')) { http_response_code(404); exit; }

return [
    // MySQL database (cPanel > MySQL Databases). Host is usually "localhost".
    'db_host' => 'localhost',
    'db_name' => 'your_database_name',
    'db_user' => 'your_database_user',
    'db_pass' => 'your_database_password',

    // A secret word you choose. You type it once on /admin/setup.php to create the admin account.
    'install_key' => 'change-this-install-key',

    // Contact form: where enquiries are emailed (comma separated) and the sender address.
    // The sender should be an address on your own domain, for example no-reply@ujjaindia.in.
    'notify_emails' => 'contact@ujjaindia.in, ujjaindiaexpert@gmail.com',
    'mail_from' => 'no-reply@ujjaindia.in',

    // Your live website address, without a slash at the end.
    'site_url' => 'https://ujjaindia.in',
];
