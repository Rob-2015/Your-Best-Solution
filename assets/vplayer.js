(function () {
  // Builds the full-screen player once, then plays any link marked
  // data-play-yt="YouTube id" or data-play-mp4="file.mp4" when clicked.
  var box = document.getElementById('vplayer');
  if (!box) {
    box = document.createElement('div');
    box.className = 'vplayer'; box.id = 'vplayer'; box.hidden = true;
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Video player');
    box.innerHTML = '<button type="button" class="vplayer__close" aria-label="Close video">&times;</button><div class="vplayer__stage"></div>';
    document.body.appendChild(box);
  }
  var stage = box.querySelector('.vplayer__stage');
  var closeBtn = box.querySelector('.vplayer__close');
  var lastFocus = null;
  function fsElement() { return document.fullscreenElement || document.webkitFullscreenElement; }
  function goFull(el) {
    var fn = el.requestFullscreen || el.webkitRequestFullscreen;
    if (fn) { try { var p = fn.call(el); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
  }
  function close() {
    if (box.hidden) return;
    if (fsElement()) { var ex = document.exitFullscreen || document.webkitExitFullscreen; if (ex) { try { ex.call(document); } catch (e) {} } }
    stage.innerHTML = '';
    box.hidden = true;
    document.documentElement.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  function open(kind, src, trigger) {
    lastFocus = trigger;
    stage.innerHTML = '';
    var media;
    if (kind === 'yt') {
      media = document.createElement('iframe');
      media.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(src) + '?autoplay=1&rel=0&modestbranding=1' +
        (trigger && trigger.getAttribute('data-cc') === 'on' ? '&cc_load_policy=1&cc_lang_pref=en&hl=en-GB' : '');
      media.title = 'Video player';
      media.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture';
      media.setAttribute('allowfullscreen', '');
    } else {
      media = document.createElement('video');
      media.src = src;
      media.controls = true;
      media.autoplay = true;
      media.setAttribute('playsinline', '');
      media.addEventListener('ended', close);
    }
    stage.appendChild(media);
    box.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    closeBtn.focus();
    if (box.requestFullscreen || box.webkitRequestFullscreen) { goFull(box); }
    else if (media.webkitEnterFullscreen) { try { media.webkitEnterFullscreen(); } catch (e) {} }
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-play-yt],[data-play-mp4]');
    if (!t) return;
    e.preventDefault();
    if (t.hasAttribute('data-play-yt')) open('yt', t.getAttribute('data-play-yt'), t);
    else open('mp4', t.getAttribute('data-play-mp4'), t);
  });
  closeBtn.addEventListener('click', close);
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  function onFs() { if (!fsElement() && !box.hidden) close(); }
  document.addEventListener('fullscreenchange', onFs);
  document.addEventListener('webkitfullscreenchange', onFs);
})();
