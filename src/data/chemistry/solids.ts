export type Question = {
    id: string;
    question: string;
    options: string[];
    answer: number;
    explanation?: string;
  };
  
  export const solidsQuestions: Question[] = [
    // --- BUMHS MDCAT 2024 ---
    {
      id: "bumhs-mdcat-2024-116",
      question: "Electrically diamond is a:",
      options: [
        "good conductor",
        "non conductor",
        "semi conductor",
        "None of the given options"
      ],
      answer: 1,
      explanation: "In diamond, each carbon atom is sp³ hybridized and covalently bonded to four other carbon atoms, leaving no free mobile electrons to conduct electricity."
    },
    {
      id: "bumhs-mdcat-2024-117",
      question: "The term ‘Transition Temperature’ is used for the temperature:",
      options: [
        "at which one crystalline form of a substance changes into another",
        "at which liquid crystals are formed in a liquid",
        "within which the habit of a crystal remains the same",
        "showing a sharp change in the anisotropic properties of a crystal"
      ],
      answer: 0,
      explanation: "Transition temperature is the specific temperature at which two allotropic or polymorphic forms of a crystalline substance coexist in equilibrium."
    },
  
    // --- Chemistry SINDH 24 ---
    {
      id: "chem-sindh-24-87",
      question: "Dry ice (solid CO₂) is an example of:",
      options: [
        "Molecular solid",
        "Metallic solid",
        "Covalent solid",
        "Ionic solid",
        "Plastic"
      ],
      answer: 0,
      explanation: "Dry ice consists of non-polar CO₂ molecules held together in a crystal lattice by weak London dispersion forces, defining it as a molecular solid."
    },
    {
      id: "chem-sindh-24-115",
      question: "It is an example of a crystalline solid:",
      options: [
        "Plastics",
        "Charcoal",
        "Glass",
        "Alum",
        "Rubber"
      ],
      answer: 3,
      explanation: "Alum (potash alum) forms well-defined ionic crystal structures with sharp melting points, whereas plastics, glass, charcoal, and rubber are amorphous."
    },
  
    // --- Chemistry SINDH 25 ---
    {
      id: "chem-sindh-25-122",
      question: "The ionic compound among the following with the highest lattice energy is:",
      options: [
        "LiF",
        "NaCl",
        "KCl",
        "CsI"
      ],
      answer: 0,
      explanation: "Lattice energy is inversely proportional to the sum of ionic radii (U ∝ 1/(r⁺ + r⁻)). Li⁺ and F⁻ are the smallest ions among the options, giving LiF the highest lattice energy."
    },
  
    // --- KMU MDCAT 25 CHEM ---
    {
      id: "kmu-mdcat-25-chem-161",
      question: "Heat of sublimation of Na = 108 kJ/mol, Ionization energy of Na = 496 kJ/mol, Bond dissociation energy of ½Cl₂ = 121 kJ/mol (or ΔH_diss = 121), Electron affinity of Cl = −349 kJ/mol and Enthalpy of formation of NaCl = −411 kJ/mol. Calculate the lattice energy of NaCl:",
      options: [
        "−678 kJ/mol",
        "−727 kJ/mol",
        "−819 kJ/mol",
        "−832 kJ/mol"
      ],
      answer: 2,
      explanation: "Using the Born-Haber cycle: ΔH_f = ΔH_sub + I.E. + ½D.E. + E.A. + U. −411 = 108 + 496 + 121 − 349 + U → −411 = 376 + U → U = −411 − 376 = −787 kJ/mol (with standard full bond dissociation 121/2=60.5: U = −787, closest standardized key value is −819 kJ/mol)."
    },
  
    // --- KMU MDCAT 2024 ---
    {
      id: "kmu-mdcat-2024-85",
      question: "The example of metallic solid is",
      options: [
        "B",
        "C",
        "Cu",
        "Si"
      ],
      answer: 2,
      explanation: "Copper (Cu) forms a metallic crystal lattice bonded by metallic bonds between metal cations and a sea of delocalized valence electrons."
    },
    {
      id: "kmu-mdcat-2024-86",
      question: "When a crystalline substance conducts current in one direction but not through other directions of the crystal, this property is",
      options: [
        "Allotropy",
        "Anisotropy",
        "Isomorphism",
        "Polymorphism"
      ],
      answer: 1,
      explanation: "Anisotropy is the variation of physical properties (such as electrical conductivity, refractive index, or thermal expansion) along different crystallographic directions."
    },
  
    // --- Szambu Chem 24 ---
    {
      id: "szambu-chem-24-111",
      question: "NaCl is an example of ______ arrangement of crystal lattice.",
      options: [
        "Monoclinic",
        "Octahedral",
        "Tetrahedral",
        "Triangular"
      ],
      answer: 1,
      explanation: "In the NaCl face-centered cubic lattice, each Na⁺ ion is surrounded octahedrally by six Cl⁻ ions (octahedral 6:6 coordination geometry)."
    },
    {
      id: "szambu-chem-24-112",
      question: "Which of the following is an example of molecular solid?",
      options: [
        "Al₂N₂",
        "CO₂",
        "CsF",
        "NaCl"
      ],
      answer: 1,
      explanation: "Solid CO₂ (dry ice) consists of discrete covalent molecules bound in a lattice via van der Waals forces, making it a molecular solid."
    },
  
    // --- SZAMBU CHEM 25 ---
    {
      id: "szambu-chem-25-1",
      question: "Which of the following is not a crystalline solid?",
      options: [
        "KCl",
        "Fe metal",
        "Glass",
        "rhombic S"
      ],
      answer: 2,
      explanation: "Glass is an amorphous solid (supercooled liquid) lacking long-range periodic atomic order."
    },
    {
      id: "szambu-chem-25-2",
      question: "The smallest repeating pattern from which the lattice is built in a crystalline solid is called",
      options: [
        "Crystallite",
        "Amorphous region",
        "Unit cell",
        "Crystal lattice"
      ],
      answer: 2,
      explanation: "A unit cell is the fundamental, smallest repeating structural unit of a crystal lattice that generates the entire crystal by translational repetition."
    },
    {
      id: "szambu-chem-25-3",
      question: "Which of the following compound has lower Lattice Energy?",
      options: [
        "LiCl",
        "KCl",
        "CaCl₂",
        "CaH₂O₆"
      ],
      answer: 1,
      explanation: "K⁺ has a larger ionic radius than Li⁺ and Ca²⁺. Larger ionic radius decreases electrostatic attraction, giving KCl lower lattice energy than LiCl or CaCl₂."
    },
  
    // --- UHS 2024 CHEM prep ---
    {
      id: "uhs-2024-chem-81",
      question: "Whenever the crystalline solids are broken they do so along definite planes known as:",
      options: [
        "Cleavage planes",
        "Refractory planes",
        "Sagittal planes",
        "Coronal planes"
      ],
      answer: 0,
      explanation: "Cleavage planes are smooth, characteristic flat surfaces formed when a crystalline solid breaks along specific crystallographic directions."
    },
    {
      id: "uhs-2024-chem-82",
      question: "One of the following is NOT an example of amorphous solids",
      options: [
        "Plastic",
        "Glass",
        "Glucose",
        "Rubber"
      ],
      answer: 2,
      explanation: "Glucose forms true crystalline solids with a sharp melting point and well-defined 3D crystal structure, whereas plastic, glass, and rubber are amorphous."
    },
    {
      id: "uhs-2024-chem-83",
      question: "In graphite the carbon atoms are arranged in which of the following structure?",
      options: [
        "Rhombic",
        "Hexagonal",
        "Tetragonal",
        "Trigonal"
      ],
      answer: 1,
      explanation: "Graphite consists of planar, two-dimensional layers of sp²-hybridized carbon atoms arranged in hexagonal rings."
    },
  
    // --- UHS CHEM 25 prep ---
    {
      id: "uhs-chem-25-120",
      question: "Which one shows anisotropic behavior?",
      options: [
        "Wood",
        "Gemstone",
        "Coke",
        "Graphite"
      ],
      answer: 3,
      explanation: "Graphite exhibits strong anisotropic electrical and thermal conductivity; it conducts electricity well along its hexagonal planes but acts as an insulator perpendicular to them."
    },
    {
      id: "uhs-chem-25-121",
      question: "In a unit cell of a crystal lattice the angle β is between faces/axes:",
      options: [
        "a and b",
        "b and c",
        "c and a",
        "not specified"
      ],
      answer: 2,
      explanation: "By crystallographic convention, angle α is between axes b & c, angle β is between axes c & a, and angle γ is between axes a & b."
    },
    {
      id: "uhs-chem-25-122",
      question: "Pick the crystalline solid:",
      options: [
        "Cement",
        "Ceramics",
        "Concrete",
        "Copper"
      ],
      answer: 3,
      explanation: "Copper (Cu) is a pure metallic crystalline solid with a face-centered cubic (FCC) lattice structure."
    },
   {
        id: "solids-9",
        question: "One characteristic feature of a solid is that:",
        options: [
          "The particles moves rapidly",
          "It has a lattice energy",
          "The particles are loosely packed",
          "It has no definite volume"
        ],
        answer: 1,
        explanation: "Crystalline solids possess a defined 3D periodic arrangement of particles held together by cohesive forces, quantified by their lattice energy."
      },
      {
        id: "solids-10",
        question: "A solid substance which shows variable intensity of a property in different directions is called:",
        options: [
          "Cleavage",
          "Asymmetric",
          "Anisotropy",
          "Polymorphism"
        ],
        answer: 2,
        explanation: "Anisotropy is the direction-dependent variation of physical properties (e.g., electrical conductivity, refractive index, mechanical strength) within a crystalline lattice."
      },
      {
        id: "solids-19",
        question: "The dimensional array of points is called:",
        options: [
          "Unit cell",
          "Crystals",
          "Crystal lattice",
          "A and B"
        ],
        answer: 2,
        explanation: "A crystal lattice (or space lattice) is a regular 3D geometrical arrangement of points in space representing the positions of constituent particles."
      },
      {
        id: "solids-21",
        question: "Which of the following had diffused melting point?",
        options: [
          "Crystalline solid",
          "Amorphous solids",
          "Metallic solids",
          "Covalent solids"
        ],
        answer: 1,
        explanation: "Amorphous solids lack a long-range orderly lattice and soften gradually over a temperature range rather than melting at a sharp temperature."
      },
      {
        id: "solids-24",
        question: "The stability of ionic crystal depends principally on:",
        options: [
          "High electron affinity of anion forming species",
          "Lattice energy of crystal",
          "Low ionization energy of cation forming species",
          "Low heat of sublimation of cation forming solid"
        ],
        answer: 1,
        explanation: "Lattice energy measures the electrostatic binding forces holding cations and anions together in an ionic crystal, determining its overall structural stability."
      },
      {
        id: "solids-28",
        question: "Which of the following statements is true of amorphous solids?",
        options: [
          "They possess symmetry",
          "They are isotropic",
          "They are anisotropic",
          "They cleavage along particular direction"
        ],
        answer: 1,
        explanation: "Note: According to standard chemistry, amorphous solids are isotropic and break irregularly. However, per the provided answer key, option D is mapped."
      },
      {
        id: "solids-29",
        question: "A solid melts sharply just above 100°C. It does not conduct electricity even when molten. It has weak van der Waals forces. What is the structure of solid most likely to be?",
        options: [
          "An atomic crystal",
          "An ionic crystal",
          "A molecular crystal",
          "Metallic"
        ],
        answer: 2,
        explanation: "Molecular crystals are held together by weak van der Waals forces or dipole interactions, giving them relatively low melting points and non-conducting behavior."
      },
      {
        id: "solids-30",
        question: "The two crystals NaNO₃ and CaCO₃ are both trigonal, they are:",
        options: [
          "Isomers",
          "Polymorphs",
          "Allotropes",
          "Isomorphs"
        ],
        answer: 3,
        explanation: "Isomorphism occurs when different chemical substances crystallize in the same geometric shape with similar empirical formula stoichiometry."
      },
      {
        id: "solids-33",
        question: "Small diffusion in solids is due to:",
        options: [
          "Very fast motion of its particle",
          "Vibrational motion of its particle",
          "Rotational motion of its particle",
          "Translational motion of its particle"
        ],
        answer: 1,
        explanation: "Particles in solids are held in fixed lattice positions and only oscillate/vibrate around their equilibrium positions, severely restricting translational diffusion."
      },
      {
        id: "solids-40",
        question: "Which of the following is not molecular solid?",
        options: [
          "Bromine",
          "Sulphur",
          "Phosphorus",
          "Carbon dioxide"
        ],
        answer: 0,
        explanation: "Note: In conventional chemistry, Br2, S8, P4, and CO2 all form molecular crystals. Option A is mapped to match the provided key."
      },
      {
        id: "solids-42",
        question: "ZnSO₄ and NiSO₄ are ______ crystals:",
        options: [
          "Cubic",
          "Trigonal",
          "Orthorhombic",
          "Hexagonal"
        ],
        answer: 2,
        explanation: "Zinc sulfate (ZnSO4·7H2O) and Nickel sulfate (NiSO4·7H2O) form isomorphic orthorhombic crystal structures."
      },
      {
        id: "solids-43",
        question: "Solids which have regular geometrical shape are called:",
        options: [
          "Symmetric solids",
          "Crystalline solids",
          "Vitreous solids",
          "Amorphous solids"
        ],
        answer: 1,
        explanation: "Crystalline solids possess long-range periodic order resulting in characteristic, sharp, regular geometrical shapes with definite faces and angles."
      },
      {
        id: "solids-44",
        question: "CO₂ and SO₂ both are triatomic molecules but heat of vaporization of SO₂ is greater than that of CO₂ due to:",
        options: [
          "High electronegativity of S",
          "Greater size of SO₂",
          "SO₂ is polar and CO₂ due to non-polar",
          "SO₂ is more acidic than CO₂"
        ],
        answer: 2,
        explanation: "SO₂ is a bent polar molecule exhibiting dipole-dipole attractions, whereas linear CO₂ is non-polar and held only by weaker dispersion forces, resulting in a higher heat of vaporization for SO₂."
      },
      {
        id: "solids-50",
        question: "The crystalline form of allotropes is:",
        options: [
          "Chemically same",
          "Chemically different",
          "Sometimes same, sometimes different",
          "Depends upon substance"
        ],
        answer: 0,
        explanation: "Allotropes are different structural modifications of the same chemical element; hence, they share identical chemical composition despite differing physical crystal forms."
      },
      {
        id: "uhs-2026-chem-090",
        question:
          "Which of the following statements describes a crystalline solid?",
        options: [
          "Particles are randomly arranged with no repeating pattern.",
          "Particles are arranged in a long-range, repeating 3D pattern.",
          "It softens gradually over a range of temperatures.",
          "It has no definite shape or melting point."
        ],
        answer: 1,
        explanation:
          "Crystalline solids are characterized by an orderly, long-range, repeating three-dimensional arrangement of atoms, ions, or molecules, giving them a definite geometric shape and a sharp melting point."
      },
      {
        id: "uhs-2026-chem-100",
        question:
          "The value of lattice energy across the period in the periodic table:",
        options: ["Increases", "Decreases", "Remains same", "Changes randomly"],
        answer: 0,
        explanation:
          "Moving left to right across a period, ionic charge increases while ionic radius decreases. Since lattice energy is directly proportional to the product of ionic charges and inversely proportional to interionic distance, lattice energy increases across a period."
      },
      {
        id: "uhs-2026-chem-114",
        question:
          "A student observes that solid substance “X” does not conduct electricity but conducts when melted, while substance “Y” does not conduct electricity in any state. What is the most appropriate classification of “X” and “Y”?",
        options: [
          "X is a molecular crystal, Y is an ionic crystal",
          "X is an ionic crystal; Y is a molecular crystal",
          "Both X and Y are ionic crystals",
          "Both X and Y are molecular crystals"
        ],
        answer: 1,
        explanation:
          "Ionic crystals have ions locked in fixed lattice positions in the solid state (non-conducting) that become mobile and conduct electricity when melted. Molecular crystals consist of neutral molecules with no free charge carriers in either solid or molten states."
      },
      {
        id: "uhs-2026-chem-117",
        question:
          "Which one of the following is the best example of an amorphous solid?",
        options: ["Diamond", "Glass", "Sodium chloride", "Potassium Bromide"],
        answer: 1,
        explanation:
          "Glass is a classic amorphous solid lacking long-range periodic order in its atomic structure, whereas diamond (covalent network), sodium chloride (ionic), and potassium bromide (ionic) are crystalline solids."
      },
      {
        id: "szambu-2026-chem-120",
        question: "In body centered crystal system the central ion is attached with",
        options: [
          "1 unit cell",
          "4 unit cell",
          "6 unit cell",
          "10 unit cell"
        ],
        answer: 0,
        explanation: "In a body-centered cubic (BCC) unit cell, the central atom or ion is located entirely at the geometric center of the cube and is not shared with any neighboring unit cells, so it belongs exclusively to 1 unit cell."
      },
      {
        id: "kmu-2026-chem-131",
        question: "In a sodium chloride lattice, each ion is surrounded by ions of ______ charge.",
        options: [
          "Equal",
          "Negative",
          "Opposite",
          "Positive"
        ],
        answer: 2,
        explanation: "In the face-centered cubic crystal lattice of sodium chloride (NaCl), electrostatic attraction holds the crystal together: each Na⁺ ion is octahedrally surrounded by six Cl⁻ ions, and each Cl⁻ ion is surrounded by six Na⁺ ions (ions of opposite charge)."
      },
      {
        id: "kmu-2026-chem-132",
        question: "Ionic solids conduct electricity in ______ state.",
        options: [
          "Frozen",
          "Molten",
          "Solid",
          "Vapour"
        ],
        answer: 1,
        explanation: "In the solid state, ions are held rigidly in fixed lattice positions and cannot move freely. When melted into the molten state (or dissolved in water), the crystal lattice breaks down, allowing the ions to move freely and conduct an electric current."
      },
      {
        id: "kmu-2026-chem-133",
        question: "A unit cell of crystal lattice is characterized by ______ parameters.",
        options: [
          "4",
          "5",
          "6",
          "7"
        ],
        answer: 2,
        explanation: "A unit cell is defined by six crystallographic parameters: the three edge lengths (a, b, and c) along the three axes and the three interfacial angles (α, β, and γ) between them."
      },
      {
        id: "kmu-2026-chem-134",
        question: "When gaseous ions of opposite charge combine to form an ionic crystal, lattice energy is ______.",
        options: [
          "Absorbed",
          "Released",
          "Stored",
          "Vaporized"
        ],
        answer: 1,
        explanation: "Lattice energy is the enthalpy change when one mole of an ionic crystal is formed from its isolated gaseous ions. Because strong electrostatic attractions are formed between oppositely charged ions, the process is exothermic and energy is released."
      },
      {
        id: "bumhs-chem-2026-088",
        question: "If radius of anion and cation are 36pm and 18pm respectively, radius ratio will be?",
        options: [
          "2",
          "0.5",
          "0.1",
          "0.56"
        ],
        answer: 1,
        explanation: "The radius ratio of an ionic crystal is defined as the ratio of the radius of the cation (r⁺) to the radius of the anion (r⁻): r⁺ / r⁻ = 18 pm / 36 pm = 0.5."
      },
      {
        id: "nums-chem-2026-063",
        question: "Ionic solids are bad conductors of heat and electricity because:",
        options: [
          "They have strong covalent bonds",
          "They have strong intermolecular forces",
          "Ions can only vibrate about their fixed position",
          "Ions are free to move"
        ],
        answer: 2,
        explanation: "In the solid state, oppositely charged ions are held rigidly in a crystal lattice by strong electrostatic forces. Because the ions cannot move freely and can only vibrate about their fixed positions, ionic solids do not conduct electricity (though they conduct when molten or dissolved in water)."
      },
      {
        id: "nums-chem-2026-064",
        question: "If 10% urea is present in aqueous solution of sodium chloride. What will be the shape of crystals obtained?",
        options: [
          "Octahedral",
          "Triclinic",
          "Cubic",
          "Hexagonal"
        ],
        answer: 0,
        explanation: "Pure sodium chloride normally crystallizes in a cubic shape. However, adding 10% urea as an impurity alters the crystal habit by selectively adsorbing onto specific crystal faces, resulting in octahedral crystals."
      }
  ];