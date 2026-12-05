(function () {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  // ---------- Falling jasmine & marigold flowers ----------
  var field = document.getElementById('petals');
  var flowerVariants = [
    { type: 'jasmine', petal: '#FFFFFF', center: '#F1D67B' },
    { type: 'jasmine', petal: '#FFF3E0', center: '#D4AF37' },
    { type: 'marigold' },
    { type: 'jasmine', petal: '#FFE4E9', center: '#F1D67B' },
    { type: 'jasmine', petal: '#FDFBF7', center: '#E36C27' },
    { type: 'marigold' }
  ];
  function jasmineSVG(petal, center) {
    var petals = '';
    for (var j = 0; j < 5; j++) petals += '<ellipse cx="0" cy="-9" rx="5" ry="8" fill="' + petal + '" opacity=".95" transform="rotate(' + (j * 72) + ')" stroke="rgba(139,30,40,.15)" stroke-width=".5"/>';
    return '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><g transform="translate(20 20)">' + petals + '<circle r="3" fill="' + center + '"/><circle r="1.2" fill="#8B1E28" opacity=".5"/></g></svg>';
  }
  function marigoldSVG() {
    var outer = '', inner = '';
    for (var j = 0; j < 12; j++) outer += '<ellipse cx="0" cy="-10" rx="3.5" ry="7" fill="#E36C27" opacity=".85" transform="rotate(' + (j * 30) + ')"/>';
    for (var k = 0; k < 8; k++) inner += '<ellipse cx="0" cy="-5" rx="2.6" ry="4" fill="#F5B342" transform="rotate(' + (k * 45) + ')"/>';
    return '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><g transform="translate(20 20)">' + outer + inner + '<circle r="2.4" fill="#8B1E28"/></g></svg>';
  }
  function spawnPetal(i, burst) {
    var p = document.createElement('span');
    var v = flowerVariants[i % flowerVariants.length];
    var size = 16 + (i % 4) * 4;
    p.className = 'petal ' + (i % 2 === 0 ? 'petal-sway-a' : 'petal-sway-b');
    p.style.left = ((i * 5.3 + 3) % 100) + '%';
    p.style.animationDelay = (burst ? (i % 7) * 0.18 : (i * 1.9) % 22).toFixed(2) + 's';
    p.style.animationDuration = (13 + (i % 5) * 2.6).toFixed(2) + 's';
    p.style.width = p.style.height = size + 'px';
    p.innerHTML = v.type === 'jasmine' ? jasmineSVG(v.petal, v.center) : marigoldSVG();
    field.appendChild(p);
    return p;
  }
  for (var i = 0; i < 18; i++) spawnPetal(i, false);
  function spawnPetalBurst(count) {
    for (var b = 0; b < count; b++) {
      var p = spawnPetal(18 + b, true);
      var life = (parseFloat(p.style.animationDuration) + parseFloat(p.style.animationDelay) + 0.5) * 1000;
      setTimeout(function (el) { return function () { el.remove(); }; }(p), life);
    }
  }

  // ---------- Countdown to the wedding day (31 Jan 2027, IST) ----------
  var target = new Date('2027-01-31T00:00:00+05:30').getTime();
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function tick() {
    var diff = Math.max(0, target - Date.now());
    document.getElementById('cd-days').textContent = pad2(Math.floor(diff / 86400000));
    document.getElementById('cd-hours').textContent = pad2(Math.floor((diff % 86400000) / 3600000));
    document.getElementById('cd-mins').textContent = pad2(Math.floor((diff % 3600000) / 60000));
    document.getElementById('cd-secs').textContent = pad2(Math.floor((diff % 60000) / 1000));
  }
  tick(); setInterval(tick, 1000);

  // ---------- Reveal cards ----------
  document.querySelectorAll('.event-flip').forEach(function (card) {
    function reveal() { card.classList.add('revealed'); }
    card.addEventListener('click', reveal);
    card.addEventListener('keypress', function (e) { if (e.key === 'Enter') reveal(); });
  });

  // ---------- Wedding audio ----------
  var audio = document.getElementById('wedding-audio');
  var pillBtn = document.getElementById('audio-toggle-btn');
  var pillLabel = document.getElementById('audio-label');
  audio.volume = 0.7;
  function setPill(state) {
    pillBtn.classList.toggle('playing', state === 'playing');
    pillLabel.textContent = state === 'playing' ? 'PAUSE' : state === 'loading' ? 'LOADING…' : 'PLAY MUSIC';
    pillBtn.setAttribute('aria-label', state === 'playing' ? 'Pause wedding music' : 'Play wedding music');
  }
  audio.addEventListener('playing', function () { setPill('playing'); });
  audio.addEventListener('pause', function () { setPill('paused'); });
  audio.addEventListener('canplay', function () { if (audio.paused) setPill('paused'); });
  function play() { var r = audio.play(); if (r && r.catch) r.catch(function () { setPill('paused'); }); }
  pillBtn.addEventListener('click', function () { audio.paused ? play() : audio.pause(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) audio.pause(); });
  window.addEventListener('pagehide', function () { audio.pause(); });

  // ---------- Envelope / seal ----------
  var toran = document.getElementById('toran');
  var envelope = document.getElementById('envelope-screen');
  var invite = document.getElementById('invite');
  var opened = false;
  function openInvitation() {
    if (opened) return; opened = true;
    toran.classList.add('opened');
    spawnPetalBurst(16);
    setTimeout(function () {
      envelope.classList.add('hidden');
      invite.classList.add('shown');
      pillBtn.classList.add('visible');
      window.scrollTo(0, 0);
    }, 500);
    play(); // inside the tap gesture so mobile browsers allow it
  }
  envelope.addEventListener('click', openInvitation);
  envelope.addEventListener('keypress', function (e) { if (e.key === 'Enter') openInvitation(); });

  // ---------- Add to Calendar (.ics, all-day events) ----------
  document.getElementById('add-to-calendar-btn').addEventListener('click', function () {
    var stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    function ev(id, start, end, summary, desc) {
      return ['BEGIN:VEVENT', 'UID:' + id + '-amber-sakshi@invite', 'DTSTAMP:' + stamp,
        'DTSTART;VALUE=DATE:' + start, 'DTEND;VALUE=DATE:' + end,
        'SUMMARY:' + summary, 'DESCRIPTION:' + desc,
        'LOCATION:Anandam Imperial\\, Bilaspur\\, Chhattisgarh', 'END:VEVENT'].join('\r\n');
    }
    var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Amber & Sakshi Wedding//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      ev('day1', '20270130', '20270131', 'Amber & Sakshi - Haldi\\, Mehndi\\, Katha Matkor & Sangeet',
        'Haldi & Mehndi 10:00 AM onwards. Katha Matkor 2:00 PM. Sangeet 7:00 PM onwards.'),
      ev('day2', '20270131', '20270201', 'Amber & Sakshi - The Wedding', 'Wedding of Amber & Sakshi.'),
      'END:VCALENDAR'].join('\r\n');
    var url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    var a = document.createElement('a');
    a.href = url; a.download = 'Amber-Sakshi-Wedding.ics';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  });

  // ---------- Share ----------
  var shareBtn = document.getElementById('share-btn');
  shareBtn.addEventListener('click', async function () {
    var link = window.location.href.split('#')[0];
    var text = 'Together with our families, we joyfully invite you to celebrate the wedding of Amber & Sakshi on Sunday, 31 January 2027 at Anandam Imperial, Bilaspur.\n\nView the invitation: ' + link;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Amber & Sakshi - Wedding Invitation', text: text, url: link });
      } else {
        await navigator.clipboard.writeText(text);
        shareBtn.textContent = '✓ Invitation Copied!';
        setTimeout(function () { shareBtn.textContent = '🔗 Share Invitation'; }, 2000);
      }
    } catch (e) { /* cancelled */ }
  });
})();
