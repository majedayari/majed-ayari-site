<?php
// Renvoie le pays du visiteur (code ISO à deux lettres) pour afficher les tarifs dans sa devise.
// L'adresse IP n'est ni stockée ni journalisée par ce script.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: private, no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
header('X-Robots-Tag: noindex');

$country = null;
$source = null;

// 1. Pays déjà fourni par le serveur ou par un proxy.
foreach (['GEOIP_COUNTRY_CODE', 'HTTP_GEOIP_COUNTRY_CODE', 'GEOIP2_COUNTRY_CODE', 'HTTP_X_COUNTRY_CODE', 'HTTP_CF_IPCOUNTRY', 'MM_COUNTRY_CODE'] as $k) {
    if (!empty($_SERVER[$k]) && preg_match('/^[A-Za-z]{2}$/', $_SERVER[$k])) {
        $country = strtoupper($_SERVER[$k]);
        $source = 'serveur';
        break;
    }
}

// 2. Extension GeoIP de PHP, si l'hébergement la fournit.
if ($country === null && function_exists('geoip_country_code_by_name') && !empty($_SERVER['REMOTE_ADDR'])) {
    $c = @geoip_country_code_by_name($_SERVER['REMOTE_ADDR']);
    if ($c && preg_match('/^[A-Za-z]{2}$/', $c)) {
        $country = strtoupper($c);
        $source = 'extension';
    }
}

$out = ['country' => $country];
echo json_encode($out);
