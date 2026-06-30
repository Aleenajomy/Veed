/* ============================================
   Veedu — Audio Engine
   Web Audio API with one AudioContext,
   per-layer GainNodes, lazy loading,
   and smooth crossfade via linearRampToValueAtTime.
   ============================================ */

const AudioEngine = (() => {
  'use strict';

  let ctx = null;
  const layers = {};

  const SOUNDS = ['cooker', 'chopping', 'rain', 'bells', 'tadka', 'vessels', 'fan'];
  const FADE_DURATION = 0.4;

  function ensureContext() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    return ctx;
  }

  function initLayer(id) {
    const audioCtx = ensureContext();
    const gain = audioCtx.createGain();
    gain.gain.value = 0;
    gain.connect(audioCtx.destination);
    layers[id] = { gain, source: null, buffer: null, loading: false, loaded: false };
  }

  async function loadAudioFile(id) {
    const audioCtx = ensureContext();
    const url = `sounds/${id}.mp3`;
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
      const arrayBuffer = await response.arrayBuffer();
      return await audioCtx.decodeAudioData(arrayBuffer);
    } catch (err) {
      console.warn(`[Veedu Audio] Could not load "${url}". Drop an .mp3 into /sounds/ named "${id}.mp3".`, err.message);
      return null;
    }
  }

  function startSource(id) {
    const layer = layers[id];
    if (!layer || !layer.buffer) return;
    const audioCtx = ensureContext();
    const source = audioCtx.createBufferSource();
    source.buffer = layer.buffer;
    source.loop = true;
    source.connect(layer.gain);
    source.start(0);
    layer.source = source;
  }


  function init() {
    SOUNDS.forEach((id) => initLayer(id));
  }

  async function setVolume(id, volume) {
    const audioCtx = ensureContext();
    const layer = layers[id];
    if (!layer) return;
    volume = Math.max(0, Math.min(1, volume));

    if (volume > 0 && !layer.loaded && !layer.loading) {
      layer.loading = true;
      const buffer = await loadAudioFile(id);
      layer.loading = false;
      if (buffer) {
        layer.buffer = buffer;
        layer.loaded = true;
        startSource(id);
      }
    }

    const now = audioCtx.currentTime;
    layer.gain.gain.cancelScheduledValues(now);
    layer.gain.gain.setValueAtTime(layer.gain.gain.value, now);
    layer.gain.gain.linearRampToValueAtTime(volume, now + FADE_DURATION);
  }

  function getVolume(id) {
    const layer = layers[id];
    return layer ? layer.gain.gain.value : 0;
  }

  function applyPreset(preset) {
    SOUNDS.forEach((id) => setVolume(id, preset[id] || 0));
  }

  function silence() {
    SOUNDS.forEach((id) => setVolume(id, 0));
  }

  function getSoundIds() {
    return [...SOUNDS];
  }

  return { init, setVolume, getVolume, applyPreset, silence, getSoundIds };
})();
