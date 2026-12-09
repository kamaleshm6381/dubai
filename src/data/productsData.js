export const productCategories = [
  {
    id: 'coffee',
    name: 'Coffee',
    shortDesc: 'Natural unroasted green coffee beans carefully sorted from the world\'s premier growing origins.',
    fullDesc: 'Sourced directly from leading agricultural harvest belts in Brazil, Ethiopia, India, Indonesia, Uganda, and Vietnam. Our raw unroasted green coffee beans are graded by screen size, density, and defect count to deliver pure, consistent single-origin profiles for master roasters and commercial processors worldwide.',
    image: '/images/green_coffee.png',
    items: [
      {
        name: 'Brazil Coffee',
        spec: 'Santos NY 2/3, Screen 17/18, Strictly Soft (SS), Fine Cup',
        image: '/images/portfolio/coffee/brazil_coffee.jpeg',
        homeImage: '/images/portfolio/coffee/brazil_coffee.jpeg',
        fallbackImage: '/images/green_coffee.png',
        origin: 'Brazil',
      },
      {
        name: 'Ethiopia Coffee',
        spec: 'Yirgacheffe & Sidamo Grade 1/2, Washed & Natural Sun-Dried',
        image: '/images/portfolio/coffee/ethiopia_coffee.jpeg',
        homeImage: '/images/portfolio/coffee/ethiopia_coffee.jpeg',
        fallbackImage: '/images/green_coffee.png',
        origin: 'Ethiopia',
      },
      {
        name: 'Indian Coffee',
        spec: 'Plantation A (Arabica) & Cherry AB / Parchment Robusta Screen 17/18',
        image: '/images/portfolio/coffee/indian_coffee.jpeg',
        homeImage: '/images/portfolio/coffee/indian_coffee.jpeg',
        fallbackImage: '/images/green_coffee.png',
        origin: 'India',
      },
      {
        name: 'Indonesia Coffee',
        spec: 'Mandheling Grade 1 Double Picked, Wet-Hulled (Giling Basah)',
        image: '/images/portfolio/coffee/indonesia_coffee.jpeg',
        homeImage: '/images/portfolio/coffee/indonesia_coffee.jpeg',
        fallbackImage: '/images/green_coffee.png',
        origin: 'Indonesia',
      },
      {
        name: 'Uganda Coffee',
        spec: 'Bugisu AA Washed Arabica & Clean Screen 18 Natural Robusta',
        image: '/images/portfolio/coffee/uganda_coffee.jpeg',
        homeImage: '/images/portfolio/coffee/uganda_coffee.jpeg',
        fallbackImage: '/images/green_coffee.png',
        origin: 'Uganda',
      },
      {
        name: 'Vietnam Coffee',
        spec: 'Robusta Grade 1, Screen 18 Clean / Wet Polished, Max 0.5% Foreign Matter',
        image: '/images/portfolio/coffee/vietnam_coffee.jpeg',
        homeImage: '/images/portfolio/coffee/vietnam_coffee.jpeg',
        fallbackImage: '/images/green_coffee.png',
        origin: 'Vietnam',
      }
    ],
    origins: 'Brazil, Ethiopia, India, Indonesia, Uganda, Vietnam',
    packaging: 'Bulk Traditional Jute Bags with Hermetic GrainPro Protection & Container Liners',
    tag: 'Single Origin & Commercial Green Coffee'
  },
  {
    id: 'spices',
    name: 'Spices',
    shortDesc: 'Authentic high-potency whole and ground spices sourced directly from fertile farm belts.',
    fullDesc: 'Ard Al Jannat imports and distributes superior quality spices that preserve high volatile oil content, natural aroma, and rich culinary pungency. Tested rigorously for moisture, cleanliness, and zero adulteration.',
    image: '/images/portfolio/spices/left_grid.png',
    items: [
      { 
        name: 'Nigerian Dried Split Ginger', 
        spec: 'FAQ / Clean Sun-Dried Split, Moisture Max 10-12%, High Volatile Oil (2.5% - 3.5%)',
        image: '/images/portfolio/spices/nigerian_dried_split_ginger.jpeg',
        homeImage: '/images/portfolio/spices/nigerian_dried_split_ginger.jpeg',
        fallbackImage: '/images/portfolio/spices/left_grid.png',
        origin: 'Nigeria',
      },
      { 
        name: 'Raw Turmeric', 
        spec: 'Whole Raw Finger & Ground Powder, Curcumin 3% to 5% min, Salem & Nizamabad Quality',
        image: '/images/portfolio/spices/Turmeric.jpeg',
        homeImage: '/images/portfolio/spices/Turmeric.jpeg',
        fallbackImage: '/images/turmeric.jpg',
        origin: 'India',
      },
      { 
        name: 'Raw Black Pepper', 
        spec: 'Tellicherry & Malabar Garbled GL 550 & GL 570 FAQ, Pinheads Removed, Piperine 5% - 7%',
        image: '/images/portfolio/spices/pepper.png',
        homeImage: '/images/portfolio/spices/pepper.png',
        fallbackImage: '/images/pepper.jpg',
        origin: 'India & Vietnam',
      },
      { 
        name: 'Cumin Seed', 
        spec: 'Singapore / Europe Quality 99% & 99.5% Purity, Machine Cleaned',
        image: '/images/cumin_seed1.jpg',
        homeImage: '/images/cumin_seed1.jpg',
        fallbackImage: '/images/cumin seed1.jpg',
        origin: 'India',
      }
    ],
    origins: 'Nigeria, India',
    packaging: 'Bulk Jute / Polypropylene Bags & Custom Bulk Container Liners',
    tag: 'Whole Dried Spices & Rhizomes'
  },
  {
    id: 'nuts',
    name: 'Nuts',
    shortDesc: 'Grade-A whole kernels and natural tree nuts sourced from world-class growers.',
    fullDesc: 'We supply high-grade edible nuts with uniform calibration, rich oil profiles, and optimal crunch. Sourced under strict phytosanitary compliance for confectionery, bakery, and retail packaging.',
    image: '/images/nuts.png',
    items: [
      { 
        name: 'Cashew', 
        spec: 'W180, W240, W320, W450, Splits & Large Pieces',
        image: '/images/cashew.jpg',
        homeImage: '/images/cashew.jpg',
        origin: 'Vietnam & India',
      },
      { 
        name: 'Pistachio', 
        spec: 'Akbari, Ahmad Aghaei, Fandoghi & Natural In-Shell',
        image: '/images/pistachio1.jpg',
        homeImage: '/images/pistachio1.jpg',
        origin: 'USA & Iran',
      },
      { 
        name: 'Almond', 
        spec: 'Nonpareil, Carmel, California & Independence',
        image: '/images/almond.jpg',
        homeImage: '/images/almond.jpg',
        origin: 'USA',
      },
      { 
        name: 'Walnut', 
        spec: 'In-Shell & Halves Light Amber 80% / 90%',
        image: '/images/walnut.jpg',
        homeImage: '/images/walnut.jpg',
        origin: 'USA & Chile',
      }
    ],
    origins: 'USA, Vietnam, Iran, India',
    packaging: 'Bulk Vacuum Foil Packs & Heavy-duty Master Cartons',
    tag: 'Edible Tree Nuts'
  },
  {
    id: 'dry-fruits',
    name: 'Dry Fruits',
    shortDesc: 'Sun-dried wholesome fruits packed with concentrated natural sweetness and nutrients.',
    fullDesc: 'Harvested at optimum ripeness and traditionally dried under strict hygienic standards. Free from artificial colourings, providing tender texture, rich fructose, and long shelf stability.',
    image: '/images/dryfruits.png',
    items: [
      { 
        name: 'Dry Apricot', 
        spec: 'Sun-dried Natural & Sulphured, Size 1 to 4',
        image: '/images/dry_apricot.jpg',
        homeImage: '/images/dry_apricot.jpg',
        origin: 'Turkey & Afghanistan',
      },
      { 
        name: 'Black Raisins', 
        spec: 'Seedless Jumbo & Natural Sweet Dried Grapes',
        image: '/images/black_raisins1.jpg',
        homeImage: '/images/black_raisins1.jpg',
        origin: 'Afghanistan & India',
      },
      { 
        name: 'Green Raisins', 
        spec: 'Long Slender AAA Grade, Naturally Dried',
        image: '/images/green_raisins.jpg',
        homeImage: '/images/green_raisins.jpg',
        origin: 'India & Iran',
      },
      { 
        name: 'Golden Raisins', 
        spec: 'Uniform Golden Amber, Well-sorted',
        image: '/images/golden_raisins.jpg',
        homeImage: '/images/golden_raisins.jpg',
        origin: 'Iran & India',
      },
      { 
        name: 'Fig Dry', 
        spec: 'Garland & Loose Natural Figs, Size 1 to 6',
        image: '/images/fig_dry1.jpg',
        homeImage: '/images/fig_dry1.jpg',
        origin: 'Turkey & Iran',
      }
    ],
    origins: 'Afghanistan, Turkey, Iran',
    packaging: 'Bulk Corrugated Food-Grade Cartons with Inner Liner',
    tag: 'Naturally Preserved Fruits'
  },
  {
    id: 'rice',
    name: 'Rice',
    shortDesc: 'World-renowned aged rice prized for extraordinary grain elongation and sweet aroma.',
    fullDesc: 'Premium aged rice naturally matured to reduce moisture and enhance fluffiness, non-stickiness, and unmatched aromatic character when cooked.',
    image: '/images/rice.png',
    items: [
      { 
        name: 'Indian', 
        spec: 'Traditional, 1121 Steam, Golden Sella, XXL Grain 8.35mm+',
        image: '/images/indian_rice.jpg',
        homeImage: '/images/indian_rice.jpg',
        fallbackImage: '/images/rice.png',
        origin: 'India',
      },
      { 
        name: 'Pakistani', 
        spec: 'Super Kernel Basmati, D-98 & 1121 Kainat Aromatic',
        image: '/images/pakistan_rice.jpg',
        homeImage: '/images/pakistan_rice.jpg',
        fallbackImage: '/images/rice.png',
        origin: 'Pakistan',
      }
    ],
    origins: 'India, Pakistan',
    packaging: 'Bulk Non-Woven Fabric, BOPP & Jute Export Sacks',
    tag: 'Aged Extra Long Grain'
  },
  {
    id: 'peas-lentils',
    name: 'Peas & Lentils',
    shortDesc: 'High-protein agricultural peas and lentils, mechanically sorted and graded for export markets.',
    fullDesc: 'Wholesome legumes that form everyday dietary staples globally. Sorted using advanced mechanical color sorters to ensure 99.5% minimum purity, fast even cooking, and high nutritional density.',
    image: '/images/peas_lentils.png',
    items: [
      { 
        name: 'Peas & Lentils', 
        spec: 'Machine Cleaned & Sortex Quality Peas & Lentils',
        image: '/images/peas_lentils.jpg',
        homeImage: '/images/peas_lentils.jpg',
        origin: 'Canada, Australia & India',
      }
    ],
    origins: 'Canada, Australia, India',
    packaging: 'Bulk Woven Polypropylene Export Sacks',
    tag: 'Protein Staples'
  }
];
