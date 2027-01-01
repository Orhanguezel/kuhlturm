-- =============================================================
-- FILE: 241_kuhlturm_site_verification.sql
-- Kühlturm — Yandex Webmaster sahiplik kodu (sayfa kaynağında herkese açıktır, sır değildir)
-- Site bu değeri `seo` ayarının `site_verification` alanından okur. İdempotent.
-- =============================================================

UPDATE `site_settings`
SET `value` = JSON_SET(`value`, '$.site_verification', JSON_OBJECT('yandex', '48626a63a8997bf8'))
WHERE `key` = 'seo' AND `locale` IN ('de', 'en') AND JSON_VALID(`value`);
