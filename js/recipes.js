/* ============================================
   Veedu — Recipe Data & Helpers
   ============================================ */

const Recipes = (() => {
  'use strict';

  const recipes = [
    {
      id: 'sambar', title: 'Sambar', region: 'kerala', regionLabel: 'Kerala',
      description: 'A tangy, hearty lentil stew with drumstick, tamarind, and fragrant spice powder.',
      cookTime: '40 min', serves: 4, difficulty: 'Medium',
      ingredients: ['1 cup toor dal', '1 drumstick, cut into pieces', '10 pearl onions',
        '2 tbsp tamarind paste', '1 tomato', '2 tbsp sambar powder', '1/4 tsp turmeric',
        '1 tsp jaggery', 'Salt to taste', 'Tadka: mustard seeds, curry leaves, dried red chili, coconut oil'],
      steps: ['Pressure cook toor dal with turmeric until soft. Mash well.',
        'Cook drumstick and onions in water until tender.',
        'Add tamarind, tomato, sambar powder, jaggery, salt. Simmer 10 min.',
        'Add mashed dal, adjust consistency. Simmer 5 more min.',
        'Heat coconut oil, pop mustard seeds, add curry leaves and chili. Pour over sambar.'],
      ambience: 'sundayLunch'
    },
    {
      id: 'masala-dosa', title: 'Masala Dosa', region: 'karnataka', regionLabel: 'Karnataka',
      description: 'Crispy fermented rice-lentil crepe with spiced potato filling — the pride of Udupi.',
      cookTime: '30 min + overnight ferment', serves: 6, difficulty: 'Hard',
      ingredients: ['3 cups idli rice', '1 cup urad dal', '1/4 tsp fenugreek seeds',
        '4 potatoes, boiled and mashed', '2 onions, sliced', '2 green chilies',
        '1 tsp mustard seeds', '1/2 tsp turmeric', '10 curry leaves', 'Oil for roasting'],
      steps: ['Soak rice+fenugreek and urad dal separately for 4 hours.',
        'Grind to batter, mix together with salt. Ferment overnight.',
        'For filling: temper mustard seeds, curry leaves, add onions, turmeric, mashed potatoes.',
        'Spread batter on hot tawa in circles, drizzle oil, add filling, fold.',
        'Serve with coconut chutney and sambar.'],
      ambience: 'morning'
    },

    {
      id: 'avial', title: 'Avial', region: 'kerala', regionLabel: 'Kerala',
      description: 'Thick coconut-yogurt gravy with a medley of long-cut vegetables.',
      cookTime: '35 min', serves: 4, difficulty: 'Easy',
      ingredients: ['1 raw banana', '1 drumstick', '1/4 cup beans', '1 carrot',
        '1/2 cup grated coconut', '2 green chilies', '1/2 tsp cumin',
        '1/2 cup curd', '1/4 tsp turmeric', 'Curry leaves', '2 tbsp coconut oil'],
      steps: ['Cut vegetables into batons. Cook with turmeric, salt, and water.',
        'Grind coconut, chilies, cumin to coarse paste.',
        'Add paste to tender vegetables, simmer 5 min.',
        'Remove from heat, stir in curd gently.',
        'Pour raw coconut oil on top, add curry leaves.'],
      ambience: 'sundayLunch'
    },
    {
      id: 'chicken-chettinad', title: 'Chicken Chettinad', region: 'tamil-nadu', regionLabel: 'Tamil Nadu',
      description: 'Fiery aromatic chicken curry with black pepper, star anise, and stone-ground spices.',
      cookTime: '50 min', serves: 4, difficulty: 'Medium',
      ingredients: ['500g chicken', '2 onions, sliced', '2 tomatoes, pureed',
        '1 tbsp ginger-garlic paste', '2 tbsp coriander seeds', '1 tbsp peppercorns',
        '1 tsp fennel seeds', '4 dried red chilies', '1 star anise', 'Sesame oil'],
      steps: ['Dry roast whole spices, cool and grind to powder.',
        'Cook onions in sesame oil until deep golden.',
        'Add ginger-garlic paste, then tomato puree. Cook until oil separates.',
        'Add spice powder and chicken. Cover and cook 25 min.',
        'Increase heat to thicken gravy. Garnish with coriander.'],
      ambience: 'sundayLunch'
    },
    {
      id: 'puttu-kadala', title: 'Puttu & Kadala Curry', region: 'kerala', regionLabel: 'Kerala',
      description: 'Steamed rice flour cylinders with dark spicy black chickpea curry.',
      cookTime: '30 min', serves: 4, difficulty: 'Easy',
      ingredients: ['2 cups puttu podi', 'Grated coconut', '1 cup black chickpeas, soaked overnight',
        '2 onions', '2 tomatoes', '2 tbsp coconut curry paste',
        '1 tsp chili powder', '1/2 tsp turmeric', 'Coconut oil, mustard seeds, curry leaves'],
      steps: ['Pressure cook chickpeas until tender.',
        'Mix rice flour with salt and water until crumbly.',
        'Layer coconut and flour in puttu steamer. Steam 5-7 min.',
        'For curry: fry onions, add spices, tomatoes, curry paste, then chickpeas.',
        'Simmer until thick. Serve alongside puttu.'],
      ambience: 'morning'
    },

    {
      id: 'hyderabadi-biryani', title: 'Hyderabadi Dum Biryani', region: 'andhra', regionLabel: 'Andhra / Telangana',
      description: 'Layers of fragrant basmati and spiced meat, slow-cooked under a sealed lid.',
      cookTime: '1 hr 30 min', serves: 6, difficulty: 'Hard',
      ingredients: ['500g mutton', '2 cups basmati rice', '1 cup yogurt', '3 onions, fried golden',
        '1 tbsp ginger-garlic paste', 'Biryani masala', 'Saffron milk', 'Mint, coriander', 'Ghee'],
      steps: ['Marinate meat with yogurt, fried onions, spices. Rest 1 hour.',
        'Parboil rice 70% with whole spices. Drain.',
        'Layer marinated meat, then rice in a heavy pot.',
        'Top with saffron milk, ghee, mint. Seal with dough.',
        'Cook high 5 min, then lowest heat 30 min. Rest sealed 5 min before opening.'],
      ambience: 'sundayLunch'
    },
    {
      id: 'filter-coffee', title: 'South Indian Filter Coffee', region: 'tamil-nadu', regionLabel: 'Tamil Nadu',
      description: 'Strong decoction-brewed coffee pulled between steel tumblers until frothy.',
      cookTime: '15 min', serves: 2, difficulty: 'Easy',
      ingredients: ['3 tbsp filter coffee powder (80:20 coffee-chicory)',
        '1.5 cups boiling water', '1 cup whole milk', 'Sugar to taste', 'Coffee filter set'],
      steps: ['Place coffee in filter, press lightly. Pour boiling water. Let drip 10-12 min.',
        'Boil milk separately until piping hot.',
        'Mix 2-3 tbsp decoction with sugar and hot milk in tumbler.',
        'Pour back and forth between tumbler and davara to froth.',
        'Serve immediately in steel tumbler.'],
      ambience: 'morning'
    },
    {
      id: 'rasam', title: 'Pepper Rasam', region: 'tamil-nadu', regionLabel: 'Tamil Nadu',
      description: 'Thin, peppery, tamarind-laced soup that clears sinuses and warms the soul.',
      cookTime: '20 min', serves: 4, difficulty: 'Easy',
      ingredients: ['Tamarind (lemon-sized)', '2 tomatoes', '1 tsp black pepper, crushed',
        '1 tsp cumin, crushed', '3 garlic cloves', '1 tbsp rasam powder',
        '1/4 cup thin toor dal', 'Ghee, mustard seeds, curry leaves'],
      steps: ['Extract tamarind juice in 2 cups water.',
        'Combine with tomatoes, spices, garlic, rasam powder, salt. Bring to boil.',
        'Simmer until aromatic (8-10 min). Add thin dal.',
        'When it froths at edges, remove from heat immediately.',
        'Temper with ghee, mustard seeds, curry leaves. Pour over.'],
      ambience: 'monsoon'
    },

    {
      id: 'appam-stew', title: 'Appam with Vegetable Stew', region: 'kerala', regionLabel: 'Kerala',
      description: 'Lacy fermented rice hoppers with creamy coconut milk stew.',
      cookTime: '25 min + overnight ferment', serves: 4, difficulty: 'Medium',
      ingredients: ['2 cups raw rice, soaked', '1/2 cup cooked rice', '1/2 cup coconut milk',
        '1 tsp yeast + sugar', 'Potatoes, carrot, peas', '400ml thick coconut milk',
        'Whole spices: cinnamon, cloves, cardamom', 'Curry leaves, green chilies, ginger'],
      steps: ['Grind rice with coconut milk to smooth batter. Add yeast. Ferment overnight.',
        'Simmer vegetables in thin coconut milk with whole spices.',
        'Saute onion, ginger, chilies. Add cooked vegetables and thick coconut milk.',
        'Season gently — coconut is the star.',
        'Swirl batter in appam pan, cover until edges are lacy. Serve with warm stew.'],
      ambience: 'morning'
    },
    {
      id: 'dal-tadka', title: 'Dal Tadka', region: 'north', regionLabel: 'North India',
      description: 'Everyday comfort — creamy yellow lentils with sizzling cumin-garlic tempering.',
      cookTime: '30 min', serves: 4, difficulty: 'Easy',
      ingredients: ['1 cup toor/moong dal', '1 tomato', '1 onion', '2 garlic cloves',
        '1 tsp cumin seeds', '1 tsp red chili powder', '1/2 tsp turmeric',
        '1 tbsp ghee', '2 dried red chilies', 'Coriander leaves'],
      steps: ['Pressure cook dal with turmeric until soft. Mash well.',
        'Simmer dal with chopped tomato until softened.',
        'Heat ghee until smoking. Add cumin seeds (should crackle).',
        'Add garlic, dried chilies, asafoetida. Fry until golden.',
        'Add chili powder off heat. Pour sizzling tadka over dal. Cover to trap aroma.'],
      ambience: 'monsoon'
    },
    {
      id: 'bisibelebath', title: 'Bisibelebath', region: 'karnataka', regionLabel: 'Karnataka',
      description: 'Karnataka one-pot wonder — rice, lentils, vegetables, and special spice powder.',
      cookTime: '45 min', serves: 4, difficulty: 'Medium',
      ingredients: ['1 cup rice', '1/2 cup toor dal', '1 cup mixed vegetables',
        '1 tbsp tamarind paste', '2 tbsp bisibelebath powder', 'Jaggery',
        '3 tbsp ghee', 'Cashews', 'Mustard seeds, curry leaves'],
      steps: ['Pressure cook rice and dal together until very soft. Mash.',
        'Cook vegetables separately. Add to rice-dal mixture.',
        'Add tamarind, spice powder, jaggery, salt. Cook 10 min, stirring.',
        'Fry cashews in ghee. Add mustard seeds, curry leaves to same ghee.',
        'Pour tadka and cashews over bisibelebath. Serve with ghee on top.'],
      ambience: 'sundayLunch'
    },

    {
      id: 'egg-roast', title: 'Kerala Egg Roast', region: 'kerala', regionLabel: 'Kerala',
      description: 'Hard-boiled eggs in thick tangy onion-tomato masala — pairs with porotta.',
      cookTime: '25 min', serves: 4, difficulty: 'Easy',
      ingredients: ['6 eggs, hard-boiled and halved', '3 onions, sliced', '2 tomatoes',
        '1 tbsp ginger-garlic paste', '2 tsp Kashmiri chili powder',
        '1 tsp coriander powder', '1/2 tsp garam masala', 'Curry leaves', 'Coconut oil'],
      steps: ['Heat coconut oil. Cook onions until deeply caramelized (10-12 min).',
        'Add ginger-garlic paste, cook 2 min.',
        'Add spice powders and salt. Stir on low heat.',
        'Add tomatoes, cook until oil separates.',
        'Place eggs cut-side down, sear 2 min. Coat with masala. Sprinkle garam masala.'],
      ambience: 'sundayLunch'
    },
    {
      id: 'pongal', title: 'Ven Pongal', region: 'tamil-nadu', regionLabel: 'Tamil Nadu',
      description: 'Creamy peppery rice-lentil porridge loaded with ghee, cashews, and cumin.',
      cookTime: '25 min', serves: 4, difficulty: 'Easy',
      ingredients: ['1 cup raw rice', '1/3 cup moong dal', '1 tsp peppercorns, crushed',
        '1 tsp cumin seeds', '1 inch ginger', '10 cashews',
        '10 curry leaves', '3 tbsp ghee', 'Pinch of asafoetida'],
      steps: ['Dry roast moong dal until golden. Wash with rice.',
        'Pressure cook with 4 cups water until mushy. Mash well.',
        'Heat ghee. Fry cashews until golden, set aside.',
        'In same ghee, add cumin, pepper, curry leaves, ginger, asafoetida.',
        'Pour tempering into pongal with cashews. Serve hot with more ghee.'],
      ambience: 'morning'
    },
    {
      id: 'gongura-mutton', title: 'Gongura Mutton', region: 'andhra', regionLabel: 'Andhra Pradesh',
      description: 'Tender mutton with tart sorrel leaves — addictively tangy Andhra special.',
      cookTime: '1 hr', serves: 4, difficulty: 'Medium',
      ingredients: ['500g mutton', '2 cups gongura leaves', '3 onions, sliced',
        '1 tbsp ginger-garlic paste', '5-6 dried red chilies', '1 tsp cumin seeds',
        '1 tsp mustard seeds', '1/2 tsp turmeric', 'Curry leaves', 'Oil'],
      steps: ['Blanch gongura leaves briefly, roughly chop.',
        'Pressure cook mutton with turmeric and salt until tender.',
        'Temper mustard, cumin, dried chilies. Add onions until golden.',
        'Add gongura leaves. Cook 10 min until paste-like.',
        'Add mutton with cooking liquid. Cook 15 min until flavors meld.'],
      ambience: 'sundayLunch'
    }
  ];

  function getRecipeOfTheDay() {
    const today = new Date();
    const dateStr = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
    let hash = 5381;
    for (let i = 0; i < dateStr.length; i++) {
      hash = ((hash << 5) + hash) + dateStr.charCodeAt(i);
      hash = hash & hash;
    }
    return recipes[Math.abs(hash) % recipes.length];
  }

  function getRecipes(region) {
    if (!region || region === 'all') return [...recipes];
    return recipes.filter((r) => r.region === region);
  }

  function getRecipeById(id) {
    return recipes.find((r) => r.id === id) || null;
  }

  function getCount() {
    return recipes.length;
  }

  return { getRecipeOfTheDay, getRecipes, getRecipeById, getCount };
})();
