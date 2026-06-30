/* ============================================
   Veedu — App Controller
   Ties audio engine and recipe data together.
   ============================================ */

(() => {
  'use strict';

  const PRESETS = {
    morning: { cooker: 0.4, chopping: 0.2, rain: 0, bells: 0.15, tadka: 0, vessels: 0.3, fan: 0.5 },
    sundayLunch: { cooker: 0.7, chopping: 0.4, rain: 0, bells: 0, tadka: 0.6, vessels: 0.5, fan: 0.3 },
    monsoon: { cooker: 0.3, chopping: 0, rain: 0.8, bells: 0.1, tadka: 0.2, vessels: 0.1, fan: 0 },
    silent: { cooker: 0, chopping: 0, rain: 0, bells: 0, tadka: 0, vessels: 0, fan: 0 }
  };

  const sliderTracks = document.querySelectorAll('.slider-track');
  const presetButtons = document.querySelectorAll('.preset-btn');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const recipeOfTheDayEl = document.getElementById('recipe-of-the-day');
  const recipesGridEl = document.getElementById('recipes-grid');
  const modal = document.getElementById('recipe-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.querySelector('.modal__close');
  const modalBackdrop = document.querySelector('.modal__backdrop');


  function init() {
    AudioEngine.init();
    setupSliders();
    setupPresets();
    setupFilters();
    renderRecipeOfTheDay();
    renderRecipeGrid('all');
    setupModal();
  }

  function setupSliders() {
    sliderTracks.forEach((track) => {
      const input = track.querySelector('.slider-track__input');
      const valueDisplay = track.querySelector('.slider-track__value');
      const soundId = track.dataset.sound;
      input.addEventListener('input', () => {
        const value = parseInt(input.value, 10);
        valueDisplay.textContent = `${value}%`;
        updateSliderFill(input, value);
        AudioEngine.setVolume(soundId, value / 100);
        clearActivePreset();
      });
      updateSliderFill(input, parseInt(input.value, 10));
    });
  }

  function updateSliderFill(input, value) {
    input.style.setProperty('--fill', `${value}%`);
  }

  function syncSlidersToPreset(preset) {
    sliderTracks.forEach((track) => {
      const input = track.querySelector('.slider-track__input');
      const valueDisplay = track.querySelector('.slider-track__value');
      const soundId = track.dataset.sound;
      const targetValue = Math.round((preset[soundId] || 0) * 100);
      input.value = targetValue;
      valueDisplay.textContent = `${targetValue}%`;
      updateSliderFill(input, targetValue);
    });
  }

  function setupPresets() {
    presetButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = PRESETS[btn.dataset.preset];
        if (!preset) return;
        AudioEngine.applyPreset(preset);
        syncSlidersToPreset(preset);
        setActivePreset(btn);
      });
    });
  }

  function setActivePreset(activeBtn) {
    presetButtons.forEach((btn) => btn.classList.remove('active'));
    activeBtn.classList.add('active');
  }

  function clearActivePreset() {
    presetButtons.forEach((btn) => btn.classList.remove('active'));
  }


  function renderRecipeOfTheDay() {
    const recipe = Recipes.getRecipeOfTheDay();
    recipeOfTheDayEl.innerHTML = buildRecipeCardHTML(recipe, true);
    recipeOfTheDayEl.addEventListener('click', () => openRecipeModal(recipe));
  }

  function renderRecipeGrid(region) {
    const recipes = Recipes.getRecipes(region);
    recipesGridEl.innerHTML = recipes.map((recipe) =>
      `<div class="recipe-card recipe-card--small" data-recipe-id="${recipe.id}">
        ${buildRecipeCardHTML(recipe, false)}
      </div>`
    ).join('');
    recipesGridEl.querySelectorAll('.recipe-card--small').forEach((card) => {
      card.addEventListener('click', () => {
        const recipe = Recipes.getRecipeById(card.dataset.recipeId);
        if (recipe) openRecipeModal(recipe);
      });
    });
  }

  function buildRecipeCardHTML(recipe, isFeatured) {
    const badge = isFeatured ? `<span class="recipe-card__badge">Recipe of the Day</span>` : '';
    return `${badge}
      <h3 class="recipe-card__title">${recipe.title}</h3>
      <p class="recipe-card__region">${recipe.regionLabel}</p>
      <p class="recipe-card__desc">${recipe.description}</p>
      <div class="recipe-card__meta">
        <span class="recipe-card__meta-item">${recipe.cookTime}</span>
        <span class="recipe-card__meta-item">Serves ${recipe.serves}</span>
        <span class="recipe-card__meta-item">${recipe.difficulty}</span>
      </div>`;
  }

  function setupFilters() {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderRecipeGrid(btn.dataset.region);
      });
    });
  }


  function setupModal() {
    modalClose.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
  }

  function openRecipeModal(recipe) {
    const presetName = recipe.ambience || 'morning';
    const labels = { morning: 'Morning Chai', sundayLunch: 'Sunday Lunch', monsoon: 'Monsoon Evening', silent: 'Silent' };
    const presetLabel = labels[presetName] || presetName;

    modalBody.innerHTML = `
      <h2 class="modal__recipe-title">${recipe.title}</h2>
      <p class="modal__recipe-region">${recipe.regionLabel}</p>
      <p class="modal__recipe-desc">${recipe.description}</p>
      <div class="modal__recipe-section">
        <h4>Ingredients</h4>
        <ul>${recipe.ingredients.map((i) => `<li>${i}</li>`).join('')}</ul>
      </div>
      <div class="modal__recipe-section">
        <h4>Steps</h4>
        <ol>${recipe.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
      </div>
      <div class="modal__ambience-hint" data-preset="${presetName}">
        Cook with the "${presetLabel}" ambience — click to activate
      </div>`;

    modalBody.querySelector('.modal__ambience-hint').addEventListener('click', (e) => {
      const preset = PRESETS[presetName];
      if (preset) {
        AudioEngine.applyPreset(preset);
        syncSlidersToPreset(preset);
        const matchBtn = document.querySelector(`.preset-btn[data-preset="${presetName}"]`);
        if (matchBtn) setActivePreset(matchBtn);
      }
      e.target.textContent = `"${presetLabel}" ambience activated!`;
    });

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
