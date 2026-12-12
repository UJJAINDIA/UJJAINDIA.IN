<?php
require __DIR__ . '/../inc/admin.php';
require __DIR__ . '/../inc/themes.php';
require_admin();
ensure_settings_table();
$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $theme = post('theme', 32);
    $link = post('banner_link', 300);
    if (!isset(THEMES[$theme])) $error = 'Choose one of the themes.';
    elseif ($link !== '' && !preg_match('~^(/|https?://)~i', $link)) $error = 'The banner link must start with / (a page on this site) or https://';
    else {
        set_setting('theme', $theme);
        set_setting('banner_on', isset($_POST['banner_on']) ? '1' : '0');
        set_setting('banner_text', post('banner_text', 200));
        set_setting('banner_label', post('banner_label', 40));
        set_setting('banner_link', $link);
        redirect('/admin/appearance.php', 'Theme saved. The website shows it within a minute.');
    }
}
$cur = setting('theme', 'red');
$bOn = setting('banner_on', '0') === '1';
$bText = setting('banner_text');
$bLabel = setting('banner_label', 'Talk to us');
$bLink = setting('banner_link', '/contact/');
head('Appearance', 'appearance'); ?>
<div class="page-head"><h1>Appearance</h1><a class="btn btn--ghost" href="/" target="_blank" rel="noopener"><?= icon('external', 16) ?> View website</a></div>
<?php if ($error): ?><p class="error" role="alert"><?= e($error) ?></p><?php endif ?>
<form method="post" id="themeForm"><?= csrf_field() ?>
<section class="card">
  <h2>Website theme</h2>
  <p class="hint">Changes the colours of the whole website. Festival themes also add decorations.</p>
  <div class="themes" role="radiogroup" aria-label="Website theme">
  <?php foreach (THEMES as $k => $t): ?>
    <label class="theme theme--<?= e($k) ?>">
      <input type="radio" name="theme" value="<?= e($k) ?>" data-banner="<?= e($t['banner']) ?>" <?= $k === $cur ? 'checked' : '' ?>>
      <span class="theme__preview" aria-hidden="true">
        <span class="theme__bar" style="background:<?= e($t['sw'][1]) ?>"></span>
        <span class="theme__dots"><?php foreach ($t['sw'] as $c): ?><i style="background:<?= e($c) ?>"></i><?php endforeach ?></span>
        <span class="theme__btn" style="background:<?= e($t['sw'][1]) ?>"></span>
      </span>
      <span class="theme__name"><?= e($t['name']) ?><?= $k === $cur ? ' <em>Live</em>' : '' ?></span>
      <span class="theme__note"><?= e($t['note']) ?></span>
    </label>
  <?php endforeach ?>
  </div>
</section>
<section class="card">
  <h2>Announcement banner</h2>
  <p class="hint">A thin bar at the top of every page. Useful for festival greetings and offers.</p>
  <label class="check"><input type="checkbox" name="banner_on" value="1" <?= $bOn ? 'checked' : '' ?>> Show the banner</label>
  <label>Banner text<input name="banner_text" id="bannerText" maxlength="200" value="<?= e($bText) ?>" placeholder="Happy Holi from team UJJAINDIA."></label>
  <div class="row2">
    <label>Button text<input name="banner_label" maxlength="40" value="<?= e($bLabel) ?>"></label>
    <label>Button link<input name="banner_link" maxlength="300" value="<?= e($bLink) ?>" placeholder="/contact/"></label>
  </div>
  <p class="hint">Picking a festival theme fills in a suggested greeting if the text is empty.</p>
</section>
<button class="btn">Save theme</button>
</form>
<?php foot();
