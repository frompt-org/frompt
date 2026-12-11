/* The adoption-line form: fills id, digest and URL from the catalog snapshot.
   It never fills the consent sentence; that lives only in each document. */
(function () {
  var data = window.FROMPT_CATALOG;
  var $ = function (id) { return document.getElementById(id); };
  if (!data) return;

  // Docket readout: the snapshot's manifest, and whether its not_after has passed.
  if ($('r-serial')) {
    $('r-serial').textContent = data.serial;
    $('r-not-after').textContent = data.not_after.slice(0, 10);
  }
  if ($('r-lapsed') && Date.parse(data.not_after) < Date.now()) {
    $('r-lapsed').innerHTML = ' <span class="stamp stamp-lapsed">Lapsed</span> <span class="visually-hidden">: this snapshot\'s not_after date has passed.</span>';
    if ($('reg-lapsed')) $('reg-lapsed').hidden = false;
  }

  var pick = $('pick');
  if (!pick) return;
  var byId = {};
  data.prompts.forEach(function (p) {
    byId[p.id] = p;
    var o = document.createElement('option');
    o.value = p.id;
    o.textContent = p.id + '  ' + p.version;
    pick.appendChild(o);
  });

  var live = document.createElement('p');
  live.className = 'visually-hidden';
  live.setAttribute('role', 'status');
  pick.parentNode.appendChild(live);

  function chips(el, xs) {
    el.textContent = '';
    xs.forEach(function (x) { var c = document.createElement('code'); c.textContent = x; el.appendChild(c); el.appendChild(document.createTextNode(' ')); });
  }

  function show(p, announce) {
    var light = p.ceremony === 'light', strict = p.ceremony === 'strict';
    var digest = strict ? p.sha256 : p.digest;
    $('f-id').textContent = light ? 'not asked' : p.id;
    $('f-digest').textContent = light ? 'not asked' : digest;
    $('f-id').parentNode.classList.toggle('unasked', light);
    $('f-digest').parentNode.parentNode.classList.toggle('unasked', light);
    $('f-digest-cap').lastChild.textContent = strict ? 'its full SHA-256, all 64 characters' : 'first seven of its SHA-256';
    $('f-ceremony').innerHTML = light
      ? 'This one is <strong>light</strong>: the sentence alone.'
      : strict ? 'This one is <strong>strict</strong>: sentence, id and the full 64-character digest.'
      : 'This one is <strong>standard</strong>: sentence, id and a seven-character digest.';
    $('f-url').textContent = p.url;
    $('t-id').textContent = light ? '' : p.id;
    $('t-digest').textContent = light ? '' : digest;
    $('t-id').previousSibling.textContent = light ? '' : '-';
    $('t-digest').previousSibling.textContent = light ? '' : '-';
    $('t-url').textContent = p.url;
    $('seal-digest').textContent = p.digest;
    $('seal-t').textContent = 'Seal bearing the digest of ' + p.id + ', ' + p.digest;
    $('read').href = p.read;
    var stamp = $('f-adopted');
    stamp.innerHTML = 'Adopted: <small></small>';
    stamp.querySelector('small').textContent = p.id + ' v' + p.version;
    $('i-about').textContent = p.about;
    chips($('i-allow'), p.allow);
    chips($('i-deny'), p.deny);
    if (announce) live.textContent = 'Line filled for ' + p.id + ' ' + p.version + ', ' + p.ceremony + ' ceremony.';
  }

  var asked = (location.hash.match(/^#adopt=(.+)$/) || [])[1];
  pick.value = byId[asked] ? asked : 'ghost-in-the-gist';
  if (asked && !byId[asked]) {
    var miss = document.createElement('p');
    miss.className = 'note miss';
    var shown = asked;
    try { shown = decodeURIComponent(asked); } catch (e) { /* keep the raw value */ }
    miss.textContent = 'No frompt named "' + shown + '" in catalog manifest serial ' + data.serial + '. Showing ghost-in-the-gist.';
    pick.parentNode.parentNode.insertBefore(miss, pick.parentNode);
  }
  pick.addEventListener('change', function () {
    show(byId[pick.value], true);
    history.replaceState(null, '', '#adopt=' + pick.value);
  });
  show(byId[pick.value], false);
  if (asked && byId[asked]) $('line-title').scrollIntoView();
})();
