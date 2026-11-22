export type Question = {
    id: string;
    question: string;
    options: string[];
    answer: number;
    explanation?: string;
  };
  
  export const liquidsQuestions: Question[] = [
    // --- BUMHS 2025 CHEM ---
    {
      id: "bumhs-2025-chem-89",
      question: "Which of the following has lower vapour pressure?",
      options: [
        "water",
        "methanol",
        "benzene",
        "diethyl ether"
      ],
      answer: 0,
      explanation: "Water has strong extensive hydrogen bonding, giving it the strongest intermolecular forces among the options and consequently the lowest vapour pressure."
    },
    {
      id: "bumhs-2025-chem-90",
      question: "When liquids are heated, volume ______.",
      options: [
        "decreases",
        "increases",
        "remains same",
        "cannot be measured"
      ],
      answer: 1,
      explanation: "Heating increases kinetic energy and thermal expansion of liquid molecules, causing the liquid's volume to increase."
    },
    {
      id: "bumhs-2025-chem-97",
      question: "If molecules have strong dipole-dipole force, then they have high?",
      options: [
        "heat of neutralization",
        "heat of combustion",
        "heat of vaporization",
        "heat of atomization"
      ],
      answer: 2,
      explanation: "Stronger intermolecular forces (such as dipole-dipole interactions) require more thermal energy to separate molecules into the gas phase, resulting in a higher heat of vaporization."
    },
    {
      id: "bumhs-2025-chem-115",
      question: "Which one is the most volatile liquid?",
      options: [
        "water",
        "methanol",
        "benzene",
        "diethylether"
      ],
      answer: 3,
      explanation: "Diethyl ether has weak dipole-dipole/dispersion forces and a low boiling point (34.6°C), making it the most volatile liquid listed."
    },
  
    // --- BUMHS MDCAT 2024 ---
    {
      id: "bumhs-mdcat-2024-92",
      question: "Water is:",
      options: [
        "weak electrolyte",
        "strong electrolyte",
        "very strong electrolyte",
        "BASIC KNOWLEDGE TEST electrolyte"
      ],
      answer: 0,
      explanation: "Pure water auto-ionizes to a very small extent ([H⁺][OH⁻] = 10⁻¹⁴), functioning as a very weak electrolyte."
    },
    {
      id: "bumhs-mdcat-2024-107",
      question: "Which of the following is not a result of capillary action?",
      options: [
        "rise of water from soil to plant",
        "absorption of water by the cotton",
        "movement of blood in veins",
        "spreading of ink on blotting paper"
      ],
      answer: 2,
      explanation: "Blood flow through veins is driven by cardiac pumping pressure and skeletal muscle contraction with venous valves, not by capillary action."
    },
  
    // --- Chemistry SINDH 24 ---
    {
      id: "chem-sindh-24-75",
      question: "According to Raoult’s law, the relative lowering of vapor pressure is equal to:",
      options: [
        "Mole fraction of solute",
        "Mole fraction of solvent",
        "Molarity",
        "Molality",
        "Parts per million"
      ],
      answer: 0,
      explanation: "Raoult's law for non-volatile solutes states that relative lowering of vapor pressure ΔP / P° = X_solute (mole fraction of solute)."
    },
    {
      id: "chem-sindh-24-108",
      question: "Which of the following liquids shows maximum surface tension?",
      options: [
        "Water",
        "Mercury",
        "Ethyl alcohol",
        "Chloroform",
        "Benzene"
      ],
      answer: 1,
      explanation: "Mercury exhibits metallic bonding with strong cohesive forces, giving it an extremely high surface tension (~485 mN/m, much higher than water's 72 mN/m)."
    },
  
    // --- Chemistry SINDH 25 ---
    {
      id: "chem-sindh-25-97",
      question: "Which of the following is least volatile?",
      options: [
        "Glycerol",
        "Water",
        "Acetic acid",
        "Diethyl ether"
      ],
      answer: 0,
      explanation: "Glycerol has three hydroxyl (-OH) groups per molecule, forming a extensive 3D hydrogen bonding network, making it highly viscous and the least volatile (highest boiling point)."
    },
  
    // --- KMU MDCAT 25 CHEM ---
    {
      id: "kmu-mdcat-25-chem-127",
      question: "Water changes from a liquid at 0°C to ice at 0°C. What is the change in volume?",
      options: [
        "9% increase",
        "9% decrease",
        "19% increase",
        "19% decrease"
      ],
      answer: 0,
      explanation: "Upon freezing, water forms an open hydrogen-bonded crystalline lattice that decreases its density and increases its volume by approximately 9%."
    },
  
    // --- KMU MDCAT 2024 ---
    {
      id: "kmu-mdcat-2024-83",
      question: "Molar heat of vaporization of water is",
      options: [
        "40.7 cal/mol",
        "40.7 J/mol",
        "40.7 kcal/mol",
        "40.7 kJ/mol"
      ],
      answer: 3,
      explanation: "The molar heat of vaporization of water at its boiling point is ΔH_vap = 40.7 kJ/mol."
    },
    {
      id: "kmu-mdcat-2024-84",
      question: "Distillation under very reduced pressure is ______ distillation",
      options: [
        "Destructive",
        "Fractional",
        "Steam",
        "Vacuum"
      ],
      answer: 3,
      explanation: "Distillation performed under reduced atmospheric pressure to lower liquid boiling points and prevent thermal decomposition is called vacuum distillation."
    },
  
    // --- Szambu Chem 24 ---
    {
      id: "szambu-chem-24-120",
      question: "For boiling point, vapor pressure of liquid DOES NOT depend upon ______.",
      options: [
        "amount of liquid",
        "external atmospheric pressure",
        "intermolecular forces",
        "type of bond"
      ],
      answer: 0,
      explanation: "Vapor pressure is an intensive property dependent on temperature and chemical nature/intermolecular forces, independent of the amount or volume of liquid."
    },
    {
      id: "szambu-chem-24-121",
      question: "Water is liquid at room temperature as compared to ammonia and hydrogen disulphide due to presence of ______.",
      options: [
        "Co-ordinate covalent bond",
        "Hydrogen bond",
        "Ionic bond",
        "Metallic bond"
      ],
      answer: 1,
      explanation: "Water molecules form strong, extensive hydrogen-bonded networks that keep water liquid at room temperature."
    },
  
    // --- SZAMBU CHEM 25 ---
    {
      id: "szambu-chem-25-1",
      question: "The weakest intermolecular force present in liquid is?",
      options: [
        "dipole dipole forces",
        "induce dipole force",
        "Instantaneous dipole induced dipole force",
        "hydrogen bonding"
      ],
      answer: 2,
      explanation: "Instantaneous dipole-induced dipole forces (London dispersion forces) are the weakest type of intermolecular force."
    },
  
    // --- UHS 2024 CHEM prep ---
    {
      id: "uhs-2024-chem-79",
      question: "Which one of the following DO NOT have tendency to form hydrogen bonding?",
      options: [
        "Ammonia",
        "Ethyl alcohol",
        "Carboxylic acid",
        "Hydrocarbon"
      ],
      answer: 3,
      explanation: "Hydrocarbons consist solely of non-polar C-H and C-C bonds and lack highly electronegative atoms (N, O, F) required for hydrogen bonding."
    },
    {
      id: "uhs-2024-chem-80",
      question: "Boiling point of a liquid is a temperature at which:",
      options: [
        "Surface tension is greater than the atmospheric pressure",
        "Viscosity is less than the atmospheric pressure",
        "Vapour pressure equals the atmospheric pressure",
        "Viscosity equals the atmospheric pressure"
      ],
      answer: 2,
      explanation: "By definition, the boiling point is the temperature at which the internal vapour pressure of a liquid equals the external atmospheric pressure."
    },
  
    // --- UHS CHEM 25 prep ---
    {
      id: "uhs-chem-25-97",
      question: "Which one of the following has higher vapour pressure?",
      options: [
        "acetone",
        "acetaldehyde",
        "Isopentane",
        "Benzene"
      ],
      answer: 2,
      explanation: "Isopentane is a branched non-polar alkane with very weak London dispersion forces and a low boiling point (~28°C), giving it the highest vapour pressure among these choices."
    },
    {
        id: "liquids-1",
        question: "Which of the following has no effect on boiling point?",
        options: [
          "Pressure",
          "Intermolecular force",
          "Amount of liquid",
          "Impurities in liquid",
          "None of the above"
        ],
        answer: 2,
        explanation: "Boiling point is an intensive property of a substance, meaning it depends on chemical identity and external conditions (like pressure), not on the quantity or amount of liquid present."
      },
      {
        id: "liquids-2",
        question: "Which of the following has lowest vapor pressure at 20°C?",
        options: [
          "Chloroform",
          "Diethyl ether",
          "Carbon tetrachloride",
          "Water"
        ],
        answer: 3,
        explanation: "Water has strong hydrogen bonding compared to the dominant dispersion/dipole forces in ether, chloroform, and CCl4. Stronger intermolecular forces result in a lower vapor pressure."
      },
      {
        id: "liquids-7",
        question: "Which of the following will raise the boiling point of a sample of water?",
        options: [
          "Heat and water",
          "Mix gasoline into water",
          "Bring the water to a higher altitude",
          "Place the water sample on a magnetic stirrer"
        ],
        answer: 1,
        explanation: "Adding solutes or immiscible non-volatile/less volatile liquids elevates the boiling point of a solvent due to vapor pressure changes."
      },
      {
        id: "liquids-8",
        question: "Which of these processes involves a weakening of the attraction between particles?",
        options: [
          "Condensation",
          "Freezing",
          "Crystallization",
          "Evaporation"
        ],
        answer: 3,
        explanation: "Evaporation is an endothermic phase change (liquid to gas) where energy is absorbed to overcome and weaken attractive intermolecular forces."
      },
      {
        id: "liquids-11",
        question: "Falling drop of liquid is spherical due to:",
        options: [
          "Evaporation on exposure",
          "Surface tension",
          "Atomic structure",
          "Vapor pressure"
        ],
        answer: 1,
        explanation: "Surface tension causes liquid surfaces to contract into the minimum surface area possible for a given volume, which is a sphere."
      },
      {
        id: "liquids-14",
        question: "Viscosity of liquid depends upon:",
        options: [
          "Temperature",
          "Shape of the molecule",
          "Size of the molecule",
          "All of these"
        ],
        answer: 3,
        explanation: "Viscosity decreases with rising temperature, increases with larger molecular mass/size, and depends on molecular shape (tangled chains flow less easily)."
      },
      {
        id: "liquids-22",
        question: "Which of the following has high BP?",
        options: [
          "Ethyl alcohol",
          "Diethyl ether",
          "H₂O",
          "Acetone"
        ],
        answer: 2,
        explanation: "Water (H₂O) has two hydrogen bond donors and two acceptors per molecule, forming an extensive 3D hydrogen bonding network that results in a significantly higher boiling point (100°C)."
      },
      {
        id: "liquids-26",
        question: "Unit of viscosity is:",
        options: [
          "Joule",
          "N/m²",
          "Dynes/cm",
          "Poises"
        ],
        answer: 3,
        explanation: "The CGS unit of dynamic viscosity is the Poise (1 Poise = 1 g·cm⁻¹·s⁻¹ or 0.1 Pa·s)."
      },
      {
        id: "liquids-32",
        question: "Capillary action is due to:",
        options: [
          "Surface tension",
          "Cohesion",
          "Adhesion",
          "Viscosity"
        ],
        answer: 0,
        explanation: "Capillary action results from the combined effects of surface tension alongside adhesive and cohesive forces driving liquid movement within narrow channels."
      },
      {
        id: "liquids-47",
        question: "The correct sequence of high vapor pressure is:",
        options: [
          "Water > ethanol > acetone > ether",
          "Ether > acetone > ethanol > water",
          "Ether > ethanol > acetone > water",
          "Water > ethanol > acetone > ether"
        ],
        answer: 1,
        explanation: "Vapor pressure is inversely related to intermolecular force strength. Diethyl ether (weakest IMF) has the highest vapor pressure, followed by acetone, ethanol, and water (strongest IMF)."
      },
      {
        id: "uhs-2026-chem-082",
        question:
          "Which type of interaction is primarily responsible for holding molecules together in noble gases?",
        options: [
          "Covalent bond",
          "Electrostatic forces of attraction",
          "Hydrogen bonding",
          "London dispersion forces"
        ],
        answer: 3,
        explanation:
          "Noble gases exist as monoatomic, non-polar atoms with completely filled valence shells. The only intermolecular forces acting between them are weak, temporary induced-dipole attractions known as London dispersion forces."
      },
      {
        id: "uhs-2026-chem-116",
        question: "What is the solvent in an aqueous solution of methanol?",
        options: ["HCl", "Water", "Methanol", "NaOH"],
        answer: 1,
        explanation:
          "By definition, an aqueous solution is any solution in which water is the solvent. Therefore, in an aqueous solution of methanol, water acts as the solvent and methanol is the solute."
      },
      {
        id: "szambu-2026-chem-108",
        question: "The surface of Triton, a moon of Neptune, contains condensed methane that flows rapidly. Which statement explains why condensed methane flows rapidly?",
        options: [
          "Condensed methane has a metallic structure",
          "Methane molecules contain strong covalent bonds",
          "The intermolecular forces between methane molecules are weak",
          "Methane molecules have a tetrahedral shape"
        ],
        answer: 2,
        explanation: "Methane (CH₄) is a non-polar molecule held together in the liquid state solely by weak London dispersion forces. Because these intermolecular forces are very weak, methane molecules slide past one another easily, resulting in low viscosity and rapid flow."
      },
      {
        id: "szambu-2026-chem-109",
        question: "Which of the following statements is true for water (temperature between 4°C to 0°C)",
        options: [
          "The volume of water decreases on cooling",
          "The density of water increases on cooling",
          "The density of water decreases on cooling",
          "The mass of water decreases on cooling"
        ],
        answer: 2,
        explanation: "Water reaches its maximum density at 4°C. When cooled further from 4°C to 0°C, water exhibits anomalous expansion due to the formation of an open, cage-like hydrogen-bonded structure; consequently, its volume increases and its density decreases."
      },
      {
        id: "szambu-2026-chem-114",
        question: "Which pair of compounds form hydrogen bond?",
        options: [
          "water and acetaldehyde",
          "formic acid and acetic acid",
          "ethyl acetate and acetic acid",
          "acetone and water"
        ],
        answer: 1,
        explanation: "Both formic acid (HCOOH) and acetic acid (CH₃COOH) possess strongly polarized O–H groups (hydrogen bond donors) as well as carbonyl oxygen atoms (hydrogen bond acceptors), allowing them to form strong intermolecular hydrogen bonds directly with each other (including cyclic dimers)."
      },
      {
        id: "kmu-2026-chem-128",
        question: "The kinetic energy of liquid molecules is ______ compared to that of solids.",
        options: [
          "Constant",
          "Equal",
          "Greater",
          "Lower"
        ],
        answer: 2,
        explanation: "In liquids, molecules possess greater thermal energy and freedom of movement (translational, rotational, and vibrational motion) than in solids, where particles only vibrate about fixed lattice positions."
      },
      {
        id: "kmu-2026-chem-129",
        question: "At the boiling point, added heat is used to break ______ forces.",
        options: [
          "Intermolecular",
          "Ionic",
          "Magnetic",
          "Nuclear"
        ],
        answer: 0,
        explanation: "At the boiling point, the temperature remains constant because the absorbed heat energy (latent heat of vaporization) is entirely utilized to overcome the intermolecular forces of attraction holding the liquid molecules together, allowing them to escape into the gas phase."
      },
      {
        id: "kmu-2026-chem-130",
        question: "Hydrogen bonding occurs between hydrogen and a highly ______ atom.",
        options: [
          "Electronegative",
          "Electropositive",
          "Nonpolar",
          "Radioactive"
        ],
        answer: 0,
        explanation: "A hydrogen bond is an electrostatic attraction between a partially positive hydrogen atom covalently bonded to a small, highly electronegative atom (specifically fluorine, oxygen, or nitrogen) and a lone pair of electrons on another highly electronegative atom."
      },
      {
        id: "bumhs-chem-2026-112",
        question: "Which one has very high heat of vaporization ?",
        options: [
          "PH₃",
          "H₂S",
          "H₂O",
          "HF"
        ],
        answer: 2,
        explanation: "Water (H₂O) has an exceptionally high molar heat of vaporization (about 40.7 kJ/mol) because each H₂O molecule forms an extensive three-dimensional network of up to four strong intermolecular hydrogen bonds, requiring a large amount of energy to break during vaporization."
      },
      {
        id: "nums-chem-2026-061",
        question: "An egg takes 5 minutes to boil at sea level while 10 minutes at Murree hills because of:",
        options: [
          "Low vapour pressure",
          "High vapour pressure",
          "High external pressure",
          "Low external pressure"
        ],
        answer: 3,
        explanation: "At higher altitudes like Murree hills, atmospheric (external) pressure is lower than at sea level. Consequently, water boils at a temperature below 100°C (around 92–93°C), providing less thermal energy and requiring more time to cook the egg."
      },
      {
        id: "nums-chem-2026-062",
        question: "Fluorine is a gas and Iodine is a solid at room temperature due to:",
        options: [
          "High electronegativity",
          "Low electronegativity",
          "High polarizability",
          "Low polarizability"
        ],
        answer: 2,
        explanation: "Iodine (I₂) has a much larger atomic size and electron cloud than Fluorine (F₂), giving it high polarizability. This creates stronger London dispersion forces between I₂ molecules, making it a solid at room temperature while F₂ remains a gas."
      }
  ];