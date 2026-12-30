(() => {
  const audio = document.getElementById('ambientAudio');
  if (!audio || window.TerraMediaAudio) return;

  const gestures = ['pointerdown', 'keydown'];
  function stopListening() {
    gestures.forEach(type => document.removeEventListener(type, start, true));
  }
  function start() {
    if (!audio.paused) return;
    // A chamada acontece dentro do gesto de entrada, antes de qualquer espera.
    const playback = audio.play();
    if (playback) playback.then(stopListening).catch(() => {
      gestures.forEach(type => document.addEventListener(type, start, true));
    });
  }

  window.TerraMediaAudio = { start };
  if (audio.hasAttribute('data-autostart')) start();
})();
