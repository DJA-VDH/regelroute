/* Verbinding met de cloud-opslag (Supabase). Zolang url en key leeg zijn, is inloggen verborgen.
   De sleutel hieronder is de openbare (publishable/anon) sleutel: die mag in de repo staan, de
   beveiliging zit in de databaseregels (zie supabase-setup.sql). Zet hier NOOIT een geheime sleutel
   (service_role / secret). */
(function () {
  'use strict';
  var DS = window.DS = window.DS || {};
  DS.cloud = {
    url: 'https://annmoqxsttzktbprnnnk.supabase.co',
    key: 'sb_publishable_wslAWmTMjITr5IZuV56TFw__-V6zNo6', /* openbare sleutel, mag in de repo */
    domain: 'regelroute.app' /* gebruikersnaam wordt naam@domein; er wordt nooit een mail naartoe gestuurd */
  };
})();
