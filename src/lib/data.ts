
export const fertilizers = [
  {
    id: "npk-10-10-10",
    name: "Balanced N-P-K (10-10-10)",
    composition: "Nitrogen (10%), Phosphorus (10%), Potassium (10%)",
    usage: "General purpose fertilizer for lawns, gardens, and flowers. Apply every 4-6 weeks during the growing season.",
    impact: "Moderate risk of nutrient runoff if over-applied. Can contribute to water pollution.",
    image: "fertilizer-1",
    type: "synthetic",
  },
  {
    id: "urea-46-0-0",
    name: "Urea (46-0-0)",
    composition: "Nitrogen (46%)",
    usage: "High-nitrogen source for promoting leafy growth in crops like corn and wheat.",
    impact: "High potential for ammonia volatilization and nitrate leaching. Handle with care.",
    image: "fertilizer-2",
    type: "synthetic",
  },
  {
    id: "bone-meal-3-15-0",
    name: "Bone Meal (3-15-0)",
    composition: "Nitrogen (3%), Phosphorus (15%), Calcium",
    usage: "Excellent source of phosphorus for root development and flowering. Ideal for bulbs and flowering plants.",
    impact: "Low environmental impact. Sourced from animal products. Slow-release, reducing runoff risk.",
    image: "fertilizer-4",
    type: "organic",
  },
  {
    id: "potassium-sulfate",
    name: "Sulfate of Potash (0-0-50)",
    composition: "Potassium (50%), Sulfur",
    usage: "Improves overall plant health, disease resistance, and fruit quality. Low in chloride.",
    impact: "Low salinity compared to other potassium sources. Less risk of soil damage.",
    image: "fertilizer-3",
    type: "synthetic",
  },
  {
    id: "compost",
    name: "Compost",
    composition: "Varies; rich in organic matter and micronutrients.",
    usage: "Soil amendment to improve structure, water retention, and microbial activity. Mix into soil before planting.",
    impact: "Excellent for the environment. Recycles organic waste and reduces the need for synthetic fertilizers.",
    image: "fertilizer-4",
    type: "organic",
  },
   {
    id: "ammonium-sulfate",
    name: "Ammonium Sulfate (21-0-0)",
    composition: "Nitrogen (21%), Sulfur (24%)",
    usage: "Good for high-pH soils and for crops with high sulfur needs like canola and alfalfa.",
    impact: "Can lower soil pH over time. Risk of nitrate leaching if not managed properly.",
    image: "fertilizer-2",
    type: "synthetic",
  },
];

export const pesticides = [
  {
    id: "glyphosate",
    name: "Glyphosate",
    properties: "Non-selective systemic herbicide.",
    application: "Used to kill broadleaf weeds and grasses. Applied as a spray to foliage.",
    effects: "Controversial due to potential health risks and impact on non-target plants and biodiversity.",
    image: "pesticide-2",
    type: "herbicide",
  },
  {
    id: "neem-oil",
    name: "Neem Oil",
    properties: "Broad-spectrum natural insecticide, miticide, and fungicide.",
    application: "Used to control a wide variety of pests like aphids, mites, and whiteflies. Applied as a foliar spray.",
    effects: "Generally safe for the environment, pets, and wildlife. Biodegradable.",
    image: "pesticide-4",
    type: "insecticide",
  },
  {
    id: "chlorothalonil",
    name: "Chlorothalonil",
    properties: "Broad-spectrum contact fungicide.",
    application: "Prevents fungal diseases on vegetables, fruits, and ornamental plants.",
    effects: "Toxic to aquatic organisms. Can cause skin and eye irritation in humans.",
    image: "pesticide-3",
    type: "fungicide",
  },
  {
    id: "pyrethrin",
    name: "Pyrethrin",
    properties: "Natural insecticide derived from chrysanthemums.",
    application: "Effective against flying insects, ants, and fleas. Has a rapid knockdown effect.",
    effects: "Low toxicity to mammals but highly toxic to fish and bees. Breaks down quickly in sunlight.",
    image: "pesticide-1",
    type: "insecticide",
  },
  {
    id: "spinosad",
    name: "Spinosad",
    properties: "Natural insecticide derived from a soil bacterium.",
    application: "Controls caterpillars, thrips, and leaf miners. Applied as a foliar spray.",
    effects: "Low impact on beneficial insects when used as directed. Toxic to bees when wet, so apply in the evening.",
    image: "pesticide-1",
    type: "insecticide",
  },
  {
    id: "copper-sulfate",
    name: "Copper Sulfate",
    properties: "Fungicide and bactericide.",
    application: "Used to control downy mildew, powdery mildew, and bacterial blights.",
    effects: "Can accumulate in soil and become toxic to plants and soil organisms over time. Toxic to fish.",
    image: "pesticide-3",
    type: "fungicide",
  },
];

export const safetyGuidelines = [
  {
    id: "ppe",
    title: "Always Wear Personal Protective Equipment (PPE)",
    content: "Wear long-sleeved shirts, long pants, socks, chemical-resistant gloves, and safety glasses or goggles. For certain products, a respirator may be required. Check the product label for specific PPE requirements.",
  },
  {
    id: "read-label",
    title: "Read the Label Before Use",
    content: "The product label is a legal document and contains critical information about application rates, timing, target pests/weeds, and safety precautions. 'The label is the law.'",
  },
  {
    id: "weather",
    title: "Check Weather Conditions",
    content: "Avoid applying pesticides on windy days to prevent drift to non-target areas. Do not apply if rain is forecast, as it can wash the product away, reducing effectiveness and causing water contamination.",
  },
  {
    id: "storage-disposal",
    title: "Proper Storage and Disposal",
    content: "Store chemicals in their original containers in a locked, well-ventilated area away from children, pets, and food. Dispose of empty containers and unused product according to label directions or local regulations.",
  },
  {
    id: "emergency-preparedness",
    title: "Emergency Preparedness",
    content: "Keep a spill kit on hand. Know the location of the nearest eyewash station and safety shower. Have emergency contact numbers (e.g., Poison Control Center) readily available.",
  },
  {
    id: "re-entry-interval",
    title: "Observe Re-Entry Intervals (REI)",
    content: "The REI is the time immediately after a pesticide application when entry into the treated area is restricted. This is listed on the product label and must be followed to prevent accidental exposure.",
  },
];

export const regulations = [
  {
    id: "fifra",
    title: "Federal Insecticide, Fungicide, and Rodenticide Act (FIFRA)",
    content: "FIFRA is the primary U.S. federal law regulating the distribution, sale, and use of pesticides. It requires all pesticides sold or distributed in the U.S. to be registered by the Environmental Protection Agency (EPA).",
  },
  {
    id: "wps",
    title: "Worker Protection Standard (WPS)",
    content: "The WPS is a regulation issued by the EPA aimed at reducing the risk of pesticide poisoning and injury among agricultural workers and pesticide handlers. It contains requirements for training, decontamination, notification, and emergency assistance.",
  },
  {
    id: "cwa",
    title: "Clean Water Act (CWA)",
    content: "The CWA regulates the discharge of pollutants, including fertilizers and pesticides, into U.S. waters. It sets water quality standards and requires permits for point source discharges, playing a key role in managing agricultural runoff.",
  },
  {
    id: "esa",
    title: "Endangered Species Act (ESA)",
    content: "The ESA requires federal agencies to ensure that any action they authorize, fund, or carry out is not likely to jeopardize the continued existence of any endangered or threatened species. This includes the EPA's registration of pesticides, which must be evaluated for their potential effects on listed species.",
  },
  {
    id: "fqpa",
    title: "Food Quality Protection Act (FQPA)",
    content: "The FQPA amended FIFRA and the Federal Food, Drug, and Cosmetic Act (FFDCA). It established a single, health-based standard for all pesticide residues in food, with a special emphasis on protecting infants and children.",
  },
  {
    id: "rcra",
    title: "Resource Conservation and Recovery Act (RCRA)",
    content: "RCRA gives the EPA the authority to control hazardous waste from 'cradle-to-grave,' which includes the generation, transportation, treatment, storage, and disposal of hazardous waste. Certain pesticides, when discarded, are considered hazardous waste and must be managed under RCRA regulations.",
  },
];
