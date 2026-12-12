<?php
require __DIR__ . '/../inc/admin.php';
require __DIR__ . '/../inc/cards.php';
require_admin();
ensure_cards_table();

$id = (int)($_GET['id'] ?? 0);
$c = $id ? q('SELECT * FROM cards WHERE id = ?', [$id])->fetch() : null;
if ($id && !$c) redirect('/admin/cards.php', 'That card no longer exists.');
$c = $c ?: ['name' => '', 'slug' => '', 'role' => '', 'company' => 'UJJAINDIA', 'photo_id' => null, 'phone' => '', 'phone2' => '', 'whatsapp' => '', 'email' => '',
    'website' => 'https://ujjaindia.in', 'address' => '', 'bio' => '', 'social' => '', 'theme' => 'classic', 'published' => 1];
$social = card_social($c);
$errors = [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    foreach (['name' => 120, 'role' => 120, 'company' => 120, 'email' => 190, 'website' => 255, 'address' => 300, 'bio' => 500] as $k => $max) $c[$k] = post($k, $max);
    foreach (['phone', 'phone2', 'whatsapp'] as $k) $c[$k] = clean_phone(post($k, 30));
    if (isset($_POST['wa_same'])) $c['whatsapp'] = $c['phone'];
    $c['slug'] = slugify(post('slug', 120) ?: $c['name']);
    $c['theme'] = isset(CARD_THEMES[post('theme', 20)]) ? post('theme', 20) : 'classic';
    $c['published'] = isset($_POST['published']) ? 1 : 0;

    if (mb_strlen($c['name']) < 2) $errors['name'] = 'Add the person’s name.';
    foreach (['phone' => 'mobile', 'phone2' => 'office', 'whatsapp' => 'WhatsApp'] as $k => $label) {
        $digits = strlen(ltrim($c[$k], '+'));
        if ($c[$k] !== '' && ($digits < 7 || $digits > 15)) $errors[$k] = "Check the $label number. Include the country code, for example +91 98765 43210.";
    }
    if ($c['email'] !== '' && !filter_var($c['email'], FILTER_VALIDATE_EMAIL)) $errors['email'] = 'Check the email address.';
    if ($c['website'] !== '' && !preg_match('~^https?://[^\s/$.?#].[^\s]*$~i', $c['website'])) $errors['website'] = 'The website must start with https://';
    if ($c['phone'] === '' && $c['email'] === '' && $c['whatsapp'] === '') $errors['phone'] = $errors['phone'] ?? 'Add at least a mobile number, WhatsApp number or email so people can reach this person.';

    $social = [];
    foreach (CARD_SOCIAL as $k => [$label, $hosts]) {
        $u = post("s_$k", 255);
        if ($u === '') continue;
        if (!preg_match('~^https?://~i', $u)) $u = 'https://' . $u;
        $host = strtolower((string)parse_url($u, PHP_URL_HOST));
        $ok = filter_var($u, FILTER_VALIDATE_URL) && array_filter($hosts, fn($h) => $host === $h || str_ends_with($host, ".$h"));
        if (!$ok) { $errors["s_$k"] = "This doesn’t look like a $label link."; }
        $social[$k] = $u;
    }
    $c['social'] = $social ? json_encode($social, JSON_UNESCAPED_SLASHES) : '';

    if (!$errors) {
        try {
            if (!empty($_POST['remove_photo'])) $c['photo_id'] = null;
            if (!empty($_FILES['photo']['name'])) $c['photo_id'] = save_upload($_FILES['photo'], $c['name'] . ' photo');
            $c['slug'] = unique_slug('cards', $c['slug'], $id);
            $args = [$c['slug'], $c['name'], $c['role'], $c['company'], $c['photo_id'] ?: null, $c['phone'], $c['phone2'], $c['whatsapp'], $c['email'], $c['website'], $c['address'], $c['bio'], $c['social'], $c['theme'], $c['published']];
            if ($id) q('UPDATE cards SET slug=?, name=?, role=?, company=?, photo_id=?, phone=?, phone2=?, whatsapp=?, email=?, website=?, address=?, bio=?, social=?, theme=?, published=? WHERE id=?', [...$args, $id]);
            else { q('INSERT INTO cards (slug, name, role, company, photo_id, phone, phone2, whatsapp, email, website, address, bio, social, theme, published) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)', $args); $id = (int)db()->lastInsertId(); }
            redirect("/admin/card-edit.php?id=$id", $c['published'] ? 'Card saved. It is live at the link on the right.' : 'Card saved as hidden.');
        } catch (RuntimeException $ex) { $errors['photo'] = $ex->getMessage(); }
    }
}

$err = fn(string $k) => isset($errors[$k]) ? '<span class="field-error" id="err-' . e($k) . '">' . e($errors[$k]) . '</span>' : '';
$inv = fn(string $k) => isset($errors[$k]) ? ' aria-invalid="true" aria-describedby="err-' . e($k) . '"' : '';
$url = $c['slug'] ? card_url($c['slug']) : '';
$base = preg_replace('~[^/]+/$~', '', card_url('x'));
$photo = media_url($c['photo_id']);
$waSame = $c['whatsapp'] !== '' && $c['whatsapp'] === $c['phone'];

head($id ? 'Edit visiting card' : 'New visiting card', 'cards', true, ['/card/assets/card.css?v=2']); ?>
<div class="page-head"><h1><?= $id ? 'Edit visiting card' : 'New digital visiting card' ?></h1><a href="/admin/cards.php">Back to all cards</a></div>
<?php if ($errors): ?><p class="error" role="alert">Please fix the <?= count($errors) === 1 ? 'highlighted field' : count($errors) . ' highlighted fields' ?> below.</p><?php endif ?>
<form method="post" enctype="multipart/form-data" class="editor vc-editor" data-card-form data-base="<?= e($base) ?>"><?= csrf_field() ?>
<div class="editor__main">
  <section class="card">
    <h2>Person</h2>
    <p class="hint">Shown on the front of the card.</p>
    <div class="row2">
      <label>Full name<input name="name" required maxlength="120" value="<?= e($c['name']) ?>" data-slug-source data-live="name"<?= $inv('name') ?>><?= $err('name') ?></label>
      <label>Job title <span class="hint">optional</span><input name="role" maxlength="120" value="<?= e($c['role']) ?>" placeholder="Business Development Manager" data-live="role"></label>
    </div>
    <div class="row2">
      <label>Company<input name="company" maxlength="120" value="<?= e($c['company']) ?>" data-live="company"></label>
      <label>Card address <span class="hint">/card/<b data-slug-preview><?= e($c['slug']) ?></b>/</span><input name="slug" maxlength="120" value="<?= e($c['slug']) ?>" placeholder="made from the name" data-slug></label>
    </div>
    <fieldset class="cover vc-photo"><legend>Photo <span class="hint">square works best · JPG or PNG under 400 KB is also saved into the phone contact</span></legend>
      <?php if ($photo): ?><img src="<?= e($photo) ?>" alt="" class="thumb round"><label class="check"><input type="checkbox" name="remove_photo" value="1" data-remove-photo> Remove this photo</label><?php endif ?>
      <label>Upload <?= $photo ? 'a new' : 'a' ?> photo<input type="file" name="photo" accept="image/jpeg,image/png,image/webp" data-photo<?= $inv('photo') ?>><?= $err('photo') ?></label>
    </fieldset>
  </section>

  <section class="card">
    <h2>Contact</h2>
    <p class="hint">Use the full number with country code. Empty fields are not shown.</p>
    <div class="row2">
      <label>Mobile<input name="phone" type="tel" inputmode="tel" autocomplete="off" maxlength="30" value="<?= e(pretty_phone($c['phone'])) ?>" placeholder="+91 98765 43210" data-live="phone"<?= $inv('phone') ?>><?= $err('phone') ?></label>
      <label>Office phone <span class="hint">optional</span><input name="phone2" type="tel" inputmode="tel" maxlength="30" value="<?= e(pretty_phone($c['phone2'])) ?>"<?= $inv('phone2') ?>><?= $err('phone2') ?></label>
    </div>
    <div class="row2">
      <div class="wa-field">
        <label class="check"><input type="checkbox" name="wa_same" value="1" <?= $waSame || !$id ? 'checked' : '' ?> data-wa-same> WhatsApp on the mobile number</label>
        <label data-wa-other <?= $waSame || !$id ? 'hidden' : '' ?>>WhatsApp number<input name="whatsapp" type="tel" inputmode="tel" maxlength="30" value="<?= e(pretty_phone($c['whatsapp'])) ?>"<?= $inv('whatsapp') ?>><?= $err('whatsapp') ?></label>
      </div>
      <label>Email<input name="email" type="email" maxlength="190" value="<?= e($c['email']) ?>" placeholder="name@ujjaindia.in" data-live="email"<?= $inv('email') ?>><?= $err('email') ?></label>
    </div>
    <label>Website<input name="website" type="url" maxlength="255" value="<?= e($c['website']) ?>"<?= $inv('website') ?>><?= $err('website') ?></label>
    <label>Address <span class="hint">optional</span><input name="address" maxlength="300" value="<?= e($c['address']) ?>" placeholder="3rd Floor, Sungrace, Bavdhan, Pune 411021"></label>
    <label>About <span class="hint">one or two lines, optional</span><textarea name="bio" rows="3" maxlength="500" placeholder="I help businesses plan and build custom software, apps and AI tools."><?= e($c['bio']) ?></textarea></label>
  </section>

  <section class="card">
    <h2>Social profiles</h2>
    <p class="hint">Paste the full profile link. Leave empty to hide.</p>
    <div class="row2">
    <?php foreach (CARD_SOCIAL as $k => [$label]): ?>
      <label><?= e($label) ?><input name="s_<?= $k ?>" type="text" inputmode="url" autocapitalize="off" spellcheck="false" maxlength="255" value="<?= e($social[$k] ?? '') ?>" placeholder="https://<?= e(CARD_SOCIAL[$k][1][0]) ?>/…"<?= $inv("s_$k") ?>><?= $err("s_$k") ?></label>
    <?php endforeach ?>
    </div>
  </section>

  <section class="card">
    <h2>Card theme</h2>
    <p class="hint">Changes the card and the colours of its page. The preview updates as you pick.</p>
    <?php foreach (['Technology', 'Business'] as $group): ?>
    <h3 class="ctheme-group"><?= e($group) ?></h3>
    <div class="ctheme-grid" role="radiogroup" aria-label="<?= e($group) ?> card themes">
    <?php foreach (CARD_THEMES as $k => $t): if ($t['group'] !== $group) continue; ?>
      <label class="ctheme">
        <input type="radio" name="theme" value="<?= e($k) ?>" <?= $k === $c['theme'] ? 'checked' : '' ?> data-theme-pick data-dark="<?= $t['dark'] ? '1' : '0' ?>">
        <span class="ctheme__swatch ct-<?= e($k) ?>" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="ctheme__name"><?= e($t['name']) ?></span>
        <span class="ctheme__note"><?= e($t['note']) ?></span>
      </label>
    <?php endforeach ?>
    </div>
    <?php endforeach ?>
  </section>
</div>

<aside class="editor__side vc-side">
  <div class="card vc-preview">
    <h2>Preview</h2>
    <?= card_markup($c, $url ?: $base . 'preview/', true) ?>
    <button type="button" class="btn btn--ghost btn--sm vc-flipbtn" data-preview-flip><?= icon('qr', 16) ?> <span>Show back (QR code)</span></button>
  </div>
  <div class="card">
    <label class="check big"><input type="checkbox" name="published" value="1" <?= $c['published'] ? 'checked' : '' ?>> Card is live</label>
    <p class="hint">Hidden cards show “not available” to visitors.</p>
    <button class="btn btn--block">Save card</button>
  </div>
  <?php if ($id && $url): ?>
  <div class="card vc-share">
    <h2>Share this card</h2>
    <input readonly value="<?= e($url) ?>" aria-label="Card link" data-copy>
    <div class="vc-share__btns">
      <button type="button" class="btn btn--ghost btn--sm" data-copy-link="<?= e($url) ?>"><?= icon('copy', 16) ?> Copy link</button>
      <a class="btn btn--ghost btn--sm" href="<?= e($url) ?>" target="_blank" rel="noopener"><?= icon('external', 16) ?> Open</a>
      <button type="button" class="btn btn--ghost btn--sm" data-qr-download="<?= e($url) ?>" data-qr-name="<?= e($c['slug']) ?>"><?= icon('qr', 16) ?> Download QR</button>
      <a class="btn btn--ghost btn--sm" href="https://wa.me/?text=<?= e(rawurlencode($c['name'] . ' – digital visiting card: ' . $url)) ?>" target="_blank" rel="noopener">Send on WhatsApp</a>
    </div>
    <p class="hint">Print the QR code on paper cards, standees or email signatures. It opens this card.</p>
  </div>
  <?php endif ?>
</aside>
</form>
<?php foot(['/card/assets/qrcode.js', '/card/assets/card.js?v=1', '/admin/assets/cards.js?v=2']);
