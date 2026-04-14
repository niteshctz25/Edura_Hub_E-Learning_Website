/*---------------------------------------------------------------------
    File Name: custom.js
---------------------------------------------------------------------*/

// Educational Content Database
const educationalContent = {
	class12: {
		physics: [
			{ name: "Chapter 1: Electric Charges and Fields", notes: "https://ncert.nic.in/textbook/pdf/keph101.pdf", video: "https://www.youtube.com/results?search_query=class+12+physics+chapter+1+electric+charges+fields+Coulomb+CBSE" },
			{ name: "Chapter 2: Electrostatic Potential and Capacitance", notes: "https://ncerthelp.com/download/N/11863/class+12+Mathematics+note+Chapters+2+Inverse+Trigonometry+Functions", video: "https://www.youtube.com/results?search_query=class+12+physics+chapter+2+electrostatic+potential" },
			{ name: "Chapter 3: Current Electricity", notes: "https://ncerthelp.com/download/N/11864/class+12+Mathematics+note+Chapters+3+Matrix", video: "https://www.youtube.com/results?search_query=class+12+physics+chapter+3+current+electricity" },
			{ name: "Chapter 4: Magnetic Effects of Electric Current", notes: "https://ncerthelp.com/download/N/11865/class+12+Mathematics+note+Chapters+4+Determinants", video: "https://www.youtube.com/results?search_query=class+12+physics+magnetic+effects+current" },
			{ name: "Chapter 5: Magnetism and Matter", notes: "https://ncerthelp.com/download/N/11866/class+12+Mathematics+note+Chapters+5+Continuity+Differentiability", video: "https://www.youtube.com/results?search_query=class+12+physics+magnetism+matter" },
			{ name: "Chapter 6: Electromagnetic Induction", notes: "https://ncerthelp.com/download/N/11867/class+12+Mathematics+note+Chapters+6+Application+of+Derivative", video: "https://www.youtube.com/results?search_query=class+12+physics+electromagnetic+induction" },
			{ name: "Chapter 7: Alternating Current", notes: "https://ncerthelp.com/download/N/11868/class+12+Mathematics+note+Chapters+7+Integrals", video: "https://www.youtube.com/results?search_query=class+12+physics+chapter+7+alternating+current" },
			{ name: "Chapter 8: Electromagnetic Waves", notes: "https://ncerthelp.com/download/N/11869/class+12+Mathematics+note+Chapters+8+Application+of+Integrals", video: "https://www.youtube.com/results?search_query=class+12+physics+electromagnetic+waves" },
			{ name: "Chapter 9: Ray Optics and Optical Instruments", notes: "https://ncerthelp.com/download/N/11870/class+12+Mathematics+note+Chapters+9+Differential+Equations", video: "https://www.youtube.com/results?search_query=class+12+physics+optics+lenses" },
			{ name: "Chapter 10: Wave Optics", notes: "https://ncerthelp.com/download/N/11871/class+12+Mathematics+note+Chapters+10+Vector+Algebra", video: "https://www.youtube.com/results?search_query=class+12+physics+wave+optics" },
			{ name: "Chapter 11: Dual Nature of Light and Matter", notes: "https://ncerthelp.com/download/N/11872/class+12+Mathematics+note+Chapters+11+Three+Dimentianal+Geometry", video: "https://www.youtube.com/results?search_query=class+12+physics+dual+nature+light+matter" },
			{ name: "Chapter 12: Atoms", notes: "https://ncerthelp.com/download/N/11873/class+12+Mathematics+note+Chapters+12+Linear+Programming", video: "https://www.youtube.com/results?search_query=class+12+physics+chapter+12+atoms" },
			{ name: "Chapter 13: Nuclei", notes: "https://ncerthelp.com/download/N/11874/class+12+Mathematics+note+Chapters+13+Probability", video: "https://www.youtube.com/results?search_query=class+12+physics+chapter+13+nuclei" },
			{ name: "Chapter 14: Semiconductor Electronics", notes: "https://ncerthelp.com/download/N/11874/class+12+Mathematics+note+Chapters+13+Probability", video: "https://www.youtube.com/results?search_query=class+12+physics+semiconductors" }
		],
		chemistry: [
			{ name: "Chapter 1: The Solid State", notes: "https://ncert.nic.in/textbook/pdf/kech101.pdf", video: "https://www.youtube.com/results?search_query=class+12+chemistry+chapter+1+solid+state+crystalline+CBSE" },
			{ name: "Chapter 2: Solutions", notes: "https://ncerthelp.com/download/N/11863/class+12+Mathematics+note+Chapters+2+Inverse+Trigonometry+Functions", video: "https://www.youtube.com/results?search_query=class+12+chemistry+solutions" },
			{ name: "Chapter 3: Electrochemistry", notes: "https://ncerthelp.com/download/N/11864/class+12+Mathematics+note+Chapters+3+Matrix", video: "https://www.youtube.com/results?search_query=class+12+chemistry+electrochemistry" },
			{ name: "Chapter 4: Chemical Kinetics", notes: "https://ncerthelp.com/download/N/11865/class+12+Mathematics+note+Chapters+4+Determinants", video: "https://www.youtube.com/results?search_query=class+12+chemistry+chemical+kinetics" },
			{ name: "Chapter 5: Surface Chemistry", notes: "https://ncerthelp.com/download/N/11866/class+12+Mathematics+note+Chapters+5+Continuity+Differentiability", video: "https://www.youtube.com/results?search_query=class+12+chemistry+surface+chemistry" },
			{ name: "Chapter 6: General Principles and Processes of Isolation of Elements", notes: "https://ncerthelp.com/download/N/11867/class+12+Mathematics+note+Chapters+6+Application+of+Derivative", video: "https://www.youtube.com/results?search_query=class+12+chemistry+extraction+metals" },
			{ name: "Chapter 7: The p-Block Elements", notes: "https://ncerthelp.com/download/N/11868/class+12+Mathematics+note+Chapters+7+Integrals", video: "https://www.youtube.com/results?search_query=class+12+chemistry+p+block+elements" },
			{ name: "Chapter 8: The d and f Block Elements", notes: "https://ncerthelp.com/download/N/11869/class+12+Mathematics+note+Chapters+8+Application+of+Integrals", video: "https://www.youtube.com/results?search_query=class+12+chemistry+d+block+f+block" },
			{ name: "Chapter 9: Coordination Compounds", notes: "https://ncerthelp.com/download/N/11870/class+12+Mathematics+note+Chapters+9+Differential+Equations", video: "https://www.youtube.com/results?search_query=class+12+chemistry+coordination+compounds" },
			{ name: "Chapter 10: Haloalkanes and Haloarenes", notes: "https://ncerthelp.com/download/N/11871/class+12+Mathematics+note+Chapters+10+Vector+Algebra", video: "https://www.youtube.com/results?search_query=class+12+chemistry+haloalkanes+haloarenes" },
			{ name: "Chapter 11: Alcohols, Phenols and Ethers", notes: "https://ncerthelp.com/download/N/11872/class+12+Mathematics+note+Chapters+11+Three+Dimentianal+Geometry", video: "https://www.youtube.com/results?search_query=class+12+chemistry+alcohols+phenols+ethers" },
			{ name: "Chapter 12: Aldehydes, Ketones and Carboxylic Acids", notes: "https://ncerthelp.com/download/N/11873/class+12+Mathematics+note+Chapters+12+Linear+Programming", video: "https://www.youtube.com/results?search_query=class+12+chemistry+aldehydes+ketones+carboxylic+acids" },
			{ name: "Chapter 13: Amines", notes: "https://ncerthelp.com/download/N/11874/class+12+Mathematics+note+Chapters+13+Probability", video: "https://www.youtube.com/results?search_query=class+12+chemistry+amines" },
			{ name: "Chapter 14: Biomolecules", notes: "https://ncerthelp.com/download/N/11874/class+12+Mathematics+note+Chapters+13+Probability", video: "https://www.youtube.com/results?search_query=class+12+chemistry+biomolecules" }
		],
		maths: [
			{ name: "Chapter 1: Relations and Functions", notes: "https://ncerthelp.com/download/N/11862/class+12+Mathematics+note+Chapters+1+Relations+and+Functions+Part+1", video: "https://www.youtube.com/results?search_query=class+12+maths+relations+functions" },
			{ name: "Chapter 2: Inverse Trigonometric Functions", notes: "https://ncerthelp.com/download/N/11863/class+12+Mathematics+note+Chapters+2+Inverse+Trigonometry+Functions", video: "https://www.youtube.com/results?search_query=class+12+maths+inverse+trigonometric+functions" },
			{ name: "Chapter 3: Matrices", notes: "https://ncerthelp.com/download/N/11864/class+12+Mathematics+note+Chapters+3+Matrix", video: "https://www.youtube.com/results?search_query=class+12+maths+matrices" },
			{ name: "Chapter 4: Determinants", notes: "https://ncerthelp.com/download/N/11865/class+12+Mathematics+note+Chapters+4+Determinants", video: "https://www.youtube.com/results?search_query=class+12+maths+determinants" },
			{ name: "Chapter 5: Continuity and Differentiability", notes: "https://ncerthelp.com/download/N/11866/class+12+Mathematics+note+Chapters+5+Continuity+Differentiability", video: "https://www.youtube.com/results?search_query=class+12+maths+continuity+differentiability" },
			{ name: "Chapter 6: Application of Derivatives", notes: "https://ncerthelp.com/download/N/11867/class+12+Mathematics+note+Chapters+6+Application+of+Derivative", video: "https://www.youtube.com/results?search_query=class+12+maths+application+derivatives" },
			{ name: "Chapter 7: Integrals", notes: "https://ncerthelp.com/download/N/11868/class+12+Mathematics+note+Chapters+7+Integrals", video: "https://www.youtube.com/results?search_query=class+12+maths+integrals+integration" },
			{ name: "Chapter 8: Application of Integrals", notes: "https://ncerthelp.com/download/N/11869/class+12+Mathematics+note+Chapters+8+Application+of+Integrals", video: "https://www.youtube.com/results?search_query=class+12+maths+application+integrals" },
			{ name: "Chapter 9: Differential Equations", notes: "https://ncerthelp.com/download/N/11870/class+12+Mathematics+note+Chapters+9+Differential+Equations", video: "https://www.youtube.com/results?search_query=class+12+maths+differential+equations" },
			{ name: "Chapter 10: Vector Algebra", notes: "https://ncerthelp.com/download/N/11871/class+12+Mathematics+note+Chapters+10+Vector+Algebra", video: "https://www.youtube.com/results?search_query=class+12+maths+vector+algebra" },
			{ name: "Chapter 11: Three Dimensional Geometry", notes: "https://ncerthelp.com/download/N/11872/class+12+Mathematics+note+Chapters+11+Three+Dimentianal+Geometry", video: "https://www.youtube.com/results?search_query=class+12+maths+3d+geometry" },
			{ name: "Chapter 12: Linear Programming", notes: "https://ncerthelp.com/download/N/11873/class+12+Mathematics+note+Chapters+12+Linear+Programming", video: "https://www.youtube.com/results?search_query=class+12+maths+linear+programming" },
			{ name: "Chapter 13: Probability", notes: "https://ncerthelp.com/download/N/11874/class+12+Mathematics+note+Chapters+13+Probability", video: "https://www.youtube.com/results?search_query=class+12+maths+probability" }
		],
		eng: [
			{ name: "Flamingo - The Last Lesson", notes: "https://ncert.nic.in/textbook/pdf/keen101.pdf", video: "https://www.youtube.com/results?search_query=class+12+english+flamingo+last+lesson+summary+CBSE" },
			{ name: "Flamingo - Lost Spring", notes: "https://ncerthelp.com/download/N/11863/class+12+Mathematics+note+Chapters+2+Inverse+Trigonometry+Functions", video: "https://www.youtube.com/results?search_query=class+12+english+lost+spring" },
			{ name: "Flamingo - Deep Water", notes: "https://ncerthelp.com/download/N/11864/class+12+Mathematics+note+Chapters+3+Matrix", video: "https://www.youtube.com/results?search_query=class+12+english+deep+water" },
			{ name: "Vistas - The Third Level", notes: "https://ncerthelp.com/download/N/11865/class+12+Mathematics+note+Chapters+4+Determinants", video: "https://www.youtube.com/results?search_query=class+12+english+third+level" },
			{ name: "Vistas - The Tiger King", notes: "https://ncerthelp.com/download/N/11866/class+12+Mathematics+note+Chapters+5+Continuity+Differentiability", video: "https://www.youtube.com/results?search_query=class+12+english+tiger+king" }
		],
		cs: [
			{ name: "Unit 1: Functions in Python", notes: "https://ncert.nic.in/textbook/pdf/kecs101.pdf", video: "https://www.youtube.com/results?search_query=class+12+computer+science+python+functions+definition+CBSE" },
			{ name: "Unit 2: File Handling in Python", notes: "https://ncerthelp.com/download/N/11868/class+12+Mathematics+note+Chapters+7+Integrals", video: "https://www.youtube.com/results?search_query=class+12+python+file+handling" },
			{ name: "Unit 3: Data Structures", notes: "https://ncerthelp.com/download/N/11869/class+12+Mathematics+note+Chapters+8+Application+of+Integrals", video: "https://www.youtube.com/results?search_query=class+12+data+structures" },
			{ name: "Unit 4: Database Concepts", notes: "https://ncerthelp.com/download/N/11870/class+12+Mathematics+note+Chapters+9+Differential+Equations", video: "https://www.youtube.com/results?search_query=class+12+computer+science+databases+sql" },
			{ name: "Unit 5: SQL Queries", notes: "https://ncerthelp.com/download/N/11874/class+12+Mathematics+note+Chapters+13+Probability", video: "https://www.youtube.com/results?search_query=class+12+sql+queries+tutorial" }
		]
	},
	class11: {
		physics: [
			{ name: "Chapter 1: Physical World and Measurement", notes: "https://ncert.nic.in/textbook/pdf/keph101.pdf", video: "https://www.youtube.com/results?search_query=class+11+physics+chapter+1+physical+world+measurement+CBSE" },
			{ name: "Chapter 2: Kinematics", notes: "https://ncerthelp.com/download/N/12074/class+11+Mathematics+note+Chapters+2+Relations+and+Functions", video: "https://www.youtube.com/results?search_query=class+11+physics+kinematics+motion" },
			{ name: "Chapter 3: Laws of Motion", notes: "https://ncerthelp.com/download/N/12075/class+11+Mathematics+note+Chapters+3+Trigonometric+Functions", video: "https://www.youtube.com/results?search_query=class+11+physics+laws+of+motion" },
			{ name: "Chapter 4: Work, Energy and Power", notes: "https://ncerthelp.com/download/N/12076/class+11+Mathematics+note+Chapters+4+The+Principle+of+Mathematical+Induction", video: "https://www.youtube.com/results?search_query=class+11+physics+work+energy+power" },
			{ name: "Chapter 5: Rotational Motion", notes: "https://ncerthelp.com/download/N/12077/class+11+Mathematics+note+Chapters+5+Complex+Numbers+and+Quadratic+Equations", video: "https://www.youtube.com/results?search_query=class+11+physics+rotational+motion" },
			{ name: "Chapter 6: Gravitation", notes: "https://ncerthelp.com/download/N/12078/class+11+Mathematics+note+Chapters+6+Linear+Inequalities", video: "https://www.youtube.com/results?search_query=class+11+physics+gravitation+gravity" },
			{ name: "Chapter 7: Properties of Bulk Matter", notes: "https://ncerthelp.com/download/N/12079/class+11+Mathematics+note+Chapters+7+Permutations+and+Combinations", video: "https://www.youtube.com/results?search_query=class+11+physics+bulk+matter+elasticity" },
			{ name: "Chapter 8: Thermodynamics", notes: "https://ncerthelp.com/download/N/12080/class+11+Mathematics+note+Chapters+8+Binomial+Theorem", video: "https://www.youtube.com/results?search_query=class+11+physics+thermodynamics+laws" },
			{ name: "Chapter 9: Kinetic Theory", notes: "https://ncerthelp.com/download/N/12081/class+11+Mathematics+note+Chapters+9+Sequences+and+Series", video: "https://www.youtube.com/results?search_query=class+11+physics+kinetic+theory+gases" },
			{ name: "Chapter 10: Oscillations", notes: "https://ncerthelp.com/download/N/12082/class+11+Mathematics+note+Chapters+10Straight+Lines", video: "https://www.youtube.com/results?search_query=class+11+physics+oscillations+waves" },
			{ name: "Chapter 11: Waves", notes: "https://ncerthelp.com/download/N/12083/class+11+Mathematics+note+Chapters+11+Conic+Sections", video: "https://www.youtube.com/results?search_query=class+11+physics+sound+waves" }
		],
		chemistry: [
			{ name: "Chapter 1: Some Basic Concepts of Chemistry", notes: "https://ncert.nic.in/textbook/pdf/kech101.pdf", video: "https://www.youtube.com/results?search_query=class+11+chemistry+chapter+1+basic+concepts+mole+CBSE" },
			{ name: "Chapter 2: Structure of Atom", notes: "https://ncerthelp.com/download/N/12085/class+11+Mathematics+note+Chapters+13+Limits+and+Derivatives", video: "https://www.youtube.com/results?search_query=class+11+chemistry+structure+of+atom" },
			{ name: "Chapter 3: Classification of Elements and Periodicity", notes: "https://ncerthelp.com/download/N/12086/class+11+Mathematics+note+Chapters+14+Mathematical+Reasoning", video: "https://www.youtube.com/results?search_query=class+11+chemistry+periodic+table" },
			{ name: "Chapter 4: Chemical Bonding and Molecular Structure", notes: "https://ncerthelp.com/download/N/12087/class+11+Mathematics+note+Chapters+15+Statistics", video: "https://www.youtube.com/results?search_query=class+11+chemistry+chemical+bonding" },
			{ name: "Chapter 5: States of Matter", notes: "https://ncerthelp.com/download/N/12088/class+11+Mathematics+note+Chapters+16+Probability", video: "https://www.youtube.com/results?search_query=class+11+chemistry+states+of+matter+gases" },
			{ name: "Chapter 6: Thermodynamics", notes: "https://ncerthelp.com/download/N/12073/class+11+Mathematics+note+Chapters+1+Sets", video: "https://www.youtube.com/results?search_query=class+11+chemistry+thermodynamics" },
			{ name: "Chapter 7: Equilibrium", notes: "https://ncerthelp.com/download/N/12074/class+11+Mathematics+note+Chapters+2+Relations+and+Functions", video: "https://www.youtube.com/results?search_query=class+11+chemistry+chemical+equilibrium" },
			{ name: "Chapter 8: Redox Reactions", notes: "https://ncerthelp.com/download/N/12075/class+11+Mathematics+note+Chapters+3+Trigonometric+Functions", video: "https://www.youtube.com/results?search_query=class+11+chemistry+redox+reactions" },
			{ name: "Chapter 9: Hydrogen", notes: "https://ncerthelp.com/download/N/12076/class+11+Mathematics+note+Chapters+4+The+Principle+of+Mathematical+Induction", video: "https://www.youtube.com/results?search_query=class+11+chemistry+hydrogen" },
			{ name: "Chapter 10: The s-Block Elements", notes: "https://ncerthelp.com/download/N/12077/class+11+Mathematics+note+Chapters+5+Complex+Numbers+and+Quadratic+Equations", video: "https://www.youtube.com/results?search_query=class+11+chemistry+s+block+elements" },
			{ name: "Chapter 11: The p-Block Elements", notes: "https://ncerthelp.com/download/N/12078/class+11+Mathematics+note+Chapters+6+Linear+Inequalities", video: "https://www.youtube.com/results?search_query=class+11+chemistry+p+block+non+metals" },
			{ name: "Chapter 12: Organic Chemistry - Some Basic Principles", notes: "https://ncerthelp.com/download/N/12079/class+11+Mathematics+note+Chapters+7+Permutations+and+Combinations", video: "https://www.youtube.com/results?search_query=class+11+chemistry+organic+hydrocarbons" },
			{ name: "Chapter 13: Hydrocarbons", notes: "https://ncerthelp.com/download/N/12080/class+11+Mathematics+note+Chapters+8+Binomial+Theorem", video: "https://www.youtube.com/results?search_query=class+11+chemistry+alkanes+alkenes+alkynes" }
		],
		maths: [
			{ name: "Chapter 1: Sets", notes: "https://ncerthelp.com/download/N/12073/class+11+Mathematics+note+Chapters+1+Sets", video: "https://www.youtube.com/results?search_query=class+11+maths+sets" },
			{ name: "Chapter 2: Relations and Functions", notes: "https://ncerthelp.com/download/N/12074/class+11+Mathematics+note+Chapters+2+Relations+and+Functions", video: "https://www.youtube.com/results?search_query=class+11+maths+relations+functions" },
			{ name: "Chapter 3: Trigonometric Functions", notes: "https://ncerthelp.com/download/N/12075/class+11+Mathematics+note+Chapters+3+Trigonometric+Functions", video: "https://www.youtube.com/results?search_query=class+11+maths+trigonometry" },
			{ name: "Chapter 4: Principle of Mathematical Induction", notes: "https://ncerthelp.com/download/N/12076/class+11+Mathematics+note+Chapters+4+The+Principle+of+Mathematical+Induction", video: "https://www.youtube.com/results?search_query=class+11+maths+mathematical+induction" },
			{ name: "Chapter 5: Complex Numbers and Quadratic Equations", notes: "https://ncerthelp.com/download/N/12077/class+11+Mathematics+note+Chapters+5+Complex+Numbers+and+Quadratic+Equations", video: "https://www.youtube.com/results?search_query=class+11+maths+complex+numbers" },
			{ name: "Chapter 6: Linear Inequalities", notes: "https://ncerthelp.com/download/N/12078/class+11+Mathematics+note+Chapters+6+Linear+Inequalities", video: "https://www.youtube.com/results?search_query=class+11+maths+linear+inequalities" },
			{ name: "Chapter 7: Permutations and Combinations", notes: "https://ncerthelp.com/download/N/12079/class+11+Mathematics+note+Chapters+7+Permutations+and+Combinations", video: "https://www.youtube.com/results?search_query=class+11+maths+permutations+combinations" },
			{ name: "Chapter 8: Binomial Theorem", notes: "https://ncerthelp.com/download/N/12080/class+11+Mathematics+note+Chapters+8+Binomial+Theorem", video: "https://www.youtube.com/results?search_query=class+11+maths+binomial+theorem" },
			{ name: "Chapter 9: Sequences and Series", notes: "https://ncerthelp.com/download/N/12081/class+11+Mathematics+note+Chapters+9+Sequences+and+Series", video: "https://www.youtube.com/results?search_query=class+11+maths+sequences+series+AP+GP" },
			{ name: "Chapter 10: Straight Lines", notes: "https://ncerthelp.com/download/N/12082/class+11+Mathematics+note+Chapters+10Straight+Lines", video: "https://www.youtube.com/results?search_query=class+11+maths+straight+lines" },
			{ name: "Chapter 11: Conic Sections", notes: "https://ncerthelp.com/download/N/12083/class+11+Mathematics+note+Chapters+11+Conic+Sections", video: "https://www.youtube.com/results?search_query=class+11+maths+conic+sections+circle" },
			{ name: "Chapter 12: Introduction to Three Dimensional Geometry", notes: "https://ncerthelp.com/download/N/12084/class+11+Mathematics+note+Chapters+12+Introduction+to+Three+Dimensional+Geometry", video: "https://www.youtube.com/results?search_query=class+11+maths+3d+geometry" },
			{ name: "Chapter 13: Limits and Derivatives", notes: "https://ncerthelp.com/download/N/12085/class+11+Mathematics+note+Chapters+13+Limits+and+Derivatives", video: "https://www.youtube.com/results?search_query=class+11+maths+limits+derivatives" },
			{ name: "Chapter 14: Mathematical Reasoning", notes: "https://ncerthelp.com/download/N/12086/class+11+Mathematics+note+Chapters+14+Mathematical+Reasoning", video: "https://www.youtube.com/results?search_query=class+11+maths+mathematical+reasoning" },
			{ name: "Chapter 15: Statistics", notes: "https://ncerthelp.com/download/N/12087/class+11+Mathematics+note+Chapters+15+Statistics", video: "https://www.youtube.com/results?search_query=class+11+maths+statistics+mean+variance" },
			{ name: "Chapter 16: Probability", notes: "https://ncerthelp.com/download/N/12088/class+11+Mathematics+note+Chapters+16+Probability", video: "https://www.youtube.com/results?search_query=class+11+maths+probability" }
		],
		eng: [
			{ name: "Hornbill - The Portrait of a Lady", notes: "https://ncert.nic.in/textbook/pdf/keen101.pdf", video: "https://www.youtube.com/results?search_query=class+11+english+hornbill+portrait+of+lady+summary+CBSE" },
			{ name: "Hornbill - We're Not Really Strangers", notes: "https://ncerthelp.com/download/N/12074/class+11+Mathematics+note+Chapters+2+Relations+and+Functions", video: "https://www.youtube.com/results?search_query=class+11+english+hornbill" },
			{ name: "Woven Words - The Lament", notes: "https://ncerthelp.com/download/N/12075/class+11+Mathematics+note+Chapters+3+Trigonometric+Functions", video: "https://www.youtube.com/results?search_query=class+11+english+poetry" }
		],
		cs: [
			{ name: "Unit 1: Getting Started with Python", notes: "https://ncert.nic.in/textbook/pdf/kecs101.pdf", video: "https://www.youtube.com/results?search_query=class+11+computer+science+python+basics+introduction+CBSE" },
			{ name: "Unit 2: Data Types and Operators", notes: "https://ncerthelp.com/download/N/12077/class+11+Mathematics+note+Chapters+5+Complex+Numbers+and+Quadratic+Equations", video: "https://www.youtube.com/results?search_query=class+11+python+data+types+variables" },
			{ name: "Unit 3: Control Flow Statements", notes: "https://ncerthelp.com/download/N/12078/class+11+Mathematics+note+Chapters+6+Linear+Inequalities", video: "https://www.youtube.com/results?search_query=class+11+python+if+else+loops" },
			{ name: "Unit 4: Functions", notes: "https://ncerthelp.com/download/N/12079/class+11+Mathematics+note+Chapters+7+Permutations+and+Combinations", video: "https://www.youtube.com/results?search_query=class+11+python+functions+definition" },
			{ name: "Unit 5: Lists and Strings", notes: "https://ncerthelp.com/download/N/12080/class+11+Mathematics+note+Chapters+8+Binomial+Theorem", video: "https://www.youtube.com/results?search_query=class+11+python+lists+strings" }
		]
	},
	class10: {
		physics: [
			{ name: "Chapter 1: Chemical Reactions and Equations", notes: "https://ncerthelp.com/download/N/12178/class+10+Science+note+Chapters+1+Chemical+Reactions+and+Equations", video: "https://www.youtube.com/results?search_query=class+10+physics+light+reflection+refraction+mirrors+lenses+CBSE" },
			{ name: "Chapter 2: Acids, Bases and Salts", notes: "https://ncerthelp.com/download/N/12179/class+10+Science+note+Chapters+2+Acids+Bases+and+Salts", video: "https://www.youtube.com/results?search_query=class+10+physics+human+eye+color+rainbow+CBSE" },
			{ name: "Chapter 3: Metals and Non-metals", notes: "https://ncerthelp.com/download/N/12180/class+10+Science+note+Chapters+3+Metals+and+Non+metals", video: "https://www.youtube.com/results?search_query=class+10+physics+electricity+circuit+ohm+current+CBSE" },
			{ name: "Chapter 4: Carbon and its Compounds", notes: "https://ncerthelp.com/download/N/12181/class+10+Science+note+Chapters+4+Carbon+and+its+Compounds", video: "https://www.youtube.com/results?search_query=class+10+physics+magnetic+field+force+electromagnet+CBSE" },
			{ name: "Chapter 5: Periodic Classification of Elements", notes: "https://ncerthelp.com/download/N/12182/class+10+Science+note+Chapters+5+Periodic+Classification+of+Elements", video: "https://www.youtube.com/results?search_query=class+10+physics+energy+sources+conservation+CBSE" }
		],
		chemistry: [
			{ name: "Chapter 6: Life Processes", notes: "https://ncerthelp.com/download/N/12183/class+10+Science+note+Chapters+6+Life+Processes", video: "https://www.youtube.com/results?search_query=class+10+chemistry+chemical+reactions+equations+balancing+CBSE" },
			{ name: "Chapter 7: Control & Coordination", notes: "https://ncerthelp.com/download/N/12184/class+10+Science+note+Chapters+7+Control+Coordination", video: "https://www.youtube.com/results?search_query=class+10+chemistry+acids+bases+salts+pH+CBSE" },
			{ name: "Chapter 8: Diversity in Living Organisms", notes: "https://ncerthelp.com/download/N/12185/class+10+Science+note+Chapters+8Diversity+in+living+Organisms", video: "https://www.youtube.com/results?search_query=class+10+chemistry+metals+nonmetals+properties+CBSE" },
			{ name: "Chapter 9: Heredity and Evolution", notes: "https://ncerthelp.com/download/N/12186/class+10+Science+note+Chapters+9+Heredity+and+Evolution", video: "https://www.youtube.com/results?search_query=class+10+chemistry+carbon+organic+compounds+hydrocarbons+CBSE" },
			{ name: "Chapter 10: Light - Reflection and Refraction", notes: "https://ncerthelp.com/download/N/12187/class+10+Science+note+Chapters+10+Light+Reflection+and+Refraction", video: "https://www.youtube.com/results?search_query=class+10+chemistry+periodic+table+elements+mendeleev+CBSE" }
		],
		maths: [
			{ name: "Chapter 1: Real Numbers", notes: "https://ncerthelp.com/download/N/12163/class+10+Mathematics+note+Chapters+1+Real+Numbers", video: "https://www.youtube.com/results?search_query=class+10+maths+real+numbers+euclid+algorithm+HCF+LCM+CBSE" },
			{ name: "Chapter 2: Polynomials", notes: "https://ncerthelp.com/download/N/12164/class+10+Mathematics+note+Chapters+2+Polynomials", video: "https://www.youtube.com/results?search_query=class+10+maths+polynomials+zeros+remainder+factor+theorem+CBSE" },
			{ name: "Chapter 3: Pair Of Linear Equations In Two Variables", notes: "https://ncerthelp.com/download/N/12165/class+10+Mathematics+note+Chapters+3+Pair+Of+Linear+Equations+In+Two+Variables", video: "https://www.youtube.com/results?search_query=class+10+maths+linear+equations+two+variables+substitution+elimination+CBSE" },
			{ name: "Chapter 4: Quadratic Equations", notes: "https://ncerthelp.com/download/N/12166/class+10+Mathematics+note+Chapters+4+Quadratic+Equations", video: "https://www.youtube.com/results?search_query=class+10+maths+quadratic+equations+formula+roots+CBSE" },
			{ name: "Chapter 5: Arithmetic Progressions", notes: "https://ncerthelp.com/download/N/12167/class+10+Mathematics+note+Chapters+5+Arithematic+Progressions", video: "https://www.youtube.com/results?search_query=class+10+maths+arithmetic+progression+AP+common+difference+CBSE" },
			{ name: "Chapter 6: Triangles", notes: "https://ncerthelp.com/download/N/12168/class+10+Mathematics+note+Chapters+6+Triangles", video: "https://www.youtube.com/results?search_query=class+10+maths+triangles+similarity+congruence+properties+CBSE" },
			{ name: "Chapter 7: Co-ordinate Geometry", notes: "https://ncerthelp.com/download/N/12169/class+10+Mathematics+note+Chapters+7+Co+ordinate+Geometry", video: "https://www.youtube.com/results?search_query=class+10+maths+coordinate+geometry+distance+formula+section+CBSE" },
			{ name: "Chapter 8: Introduction to Trigonometry", notes: "https://ncerthelp.com/download/N/12170/class+10+Mathematics+note+Chapters+8+Introduction+to+Trigonometry", video: "https://www.youtube.com/results?search_query=class+10+maths+trigonometry+sin+cos+tan+ratios+CBSE" },
			{ name: "Chapter 9: Some Applications of Trigonometry", notes: "https://ncerthelp.com/download/N/12171/class+10+Mathematics+note+Chapters+9+Some+Applications+of+Trigonometry", video: "https://www.youtube.com/results?search_query=class+10+maths+trigonometry+height+distance+angle+elevation+CBSE" },
			{ name: "Chapter 10: Circles", notes: "https://ncerthelp.com/download/N/12172/class+10+Mathematics+note+Chapters+10+Circles", video: "https://www.youtube.com/results?search_query=class+10+maths+circles+tangent+chord+properties+CBSE" },
			{ name: "Chapter 11: Constructions", notes: "https://ncerthelp.com/download/N/12173/class+10+Mathematics+note+Chapters+11+Constructions", video: "https://www.youtube.com/results?search_query=class+10+maths+area+circle+sector+segment+CBSE" },
			{ name: "Chapter 12: Areas Related to Circles", notes: "https://ncerthelp.com/download/N/12174/class+10+Mathematics+note+Chapters+12+Areas+Related+to+Circles", video: "https://www.youtube.com/results?search_query=class+10+maths+surface+area+volume+cube+cylinder+cone+CBSE" },
			{ name: "Chapter 13: Surface Areas and Volumes", notes: "https://ncerthelp.com/download/N/12175/class+10+Mathematics+note+Chapters+13+Surface+Areas+and+Volumes", video: "https://www.youtube.com/results?search_query=class+10+maths+statistics+mean+median+mode+frequency+CBSE" },
			{ name: "Chapter 14: Statistics", notes: "https://ncerthelp.com/download/N/12176/class+10+Mathematics+note+Chapters+14+Statistics", video: "https://www.youtube.com/results?search_query=class+10+maths+probability+events+favorable+outcomes+CBSE" },
			{ name: "Chapter 15: Probability", notes: "https://ncerthelp.com/download/N/12177/class+10+Mathematics+note+Chapters+15+Probability", video: "https://www.youtube.com/results?search_query=class+10+maths+probability+events+favorable+outcomes+CBSE" }
		],
		eng: [
			{ name: "Drama - Julius Caesar", notes: "https://ncerthelp.com/download/N/12194/class+10+English+note+Chapters+Drama+Julius+Caesar", video: "https://www.youtube.com/results?search_query=class+10+english+first+flight+hundred+dresses+summary+CBSE" },
			{ name: "Drama - The Dear Departed", notes: "https://ncerthelp.com/download/N/12195/class+10+English+note+Chapters+Drama+The+Dear+Departed", video: "https://www.youtube.com/results?search_query=class+10+english+lion+and+jewel+wole+soyinka+CBSE" },
			{ name: "Fiction - A Shady Plot", notes: "https://ncerthelp.com/download/N/12196/class+10+English+note+Chapters+Fiction+A+Shady+Plot", video: "https://www.youtube.com/results?search_query=class+10+english+dust+of+snow+poem+robert+frost+CBSE" },
			{ name: "Fiction - Mrs. Packletide's Tiger", notes: "https://ncerthelp.com/download/N/12197/class+10+English+note+Chapters+Fiction+Mrs+Packletide39s+Tiger", video: "https://www.youtube.com/results?search_query=class+10+english+fire+and+ice+poem+CBSE+analysis" },
			{ name: "Fiction - Patol Babu, Film Star", notes: "https://ncerthelp.com/download/N/12198/class+10+English+note+Chapters+Fiction+Patol+Babu+Film+Star", video: "https://www.youtube.com/results?search_query=class+10+english+the+lost+child+mulk+raj+anand+CBSE" }
		],
		hindi: [
			{ name: "पाठ 1 - पद", notes: "https://ncerthelp.com/download/N/12988/class+10+Kshitij+note+Chapters+paath+1+pad", video: "https://www.youtube.com/results?search_query=class+10+hindi+kshitij+chapter+1+CBSE" },
			{ name: "पाठ 2 - राम-लक्ष्मण-परशुराम संवाद", notes: "https://ncerthelp.com/download/N/12989/class+10+Kshitij+note+Chapters+paath+2+raam+lakshman+parashuraam+sanvaad", video: "https://www.youtube.com/results?search_query=class+10+hindi+kshitij+chapter+2+CBSE" },
			{ name: "पाठ 3 - सवैया और कवित्त", notes: "https://ncerthelp.com/download/N/12990/class+10+Kshitij+note+Chapters+paath+3+savaiya+aur+kavitt", video: "https://www.youtube.com/results?search_query=class+10+hindi+kshitij+chapter+3+CBSE" },
			{ name: "पाठ 4 - आत्मकथ्य", notes: "https://ncerthelp.com/download/N/12991/class+10+Kshitij+note+Chapters+paath+4+aatmakathy", video: "https://www.youtube.com/results?search_query=class+10+hindi+kshitij+chapter+4+CBSE" },
			{ name: "पाठ 5 - उत्साह और अट नहीं रही", notes: "https://ncerthelp.com/download/N/12992/class+10+Kshitij+note+Chapters+paath+5+utsaah+aur+at+nahin+rahee", video: "https://www.youtube.com/results?search_query=class+10+hindi+kshitij+chapter+5+CBSE" }
		],
		socsc: [
			{ name: "Chapter 1.HIS: The Rise of Nationalism in Europe", notes: "https://ncerthelp.com/download/N/12214/class+10+Social+Science+note+Chapters+1HIS+The+Rise+of+Nationalism+in+Europe", video: "https://www.youtube.com/results?search_query=class+10+history+nationalism+europe+CBSE+french+revolution" },
			{ name: "Chapter 2.HIS: Nationalism in India", notes: "https://ncerthelp.com/download/N/12215/class+10+Social+Science+note+Chapters+2HIS+Nationalism+in+India", video: "https://www.youtube.com/results?search_query=class+10+history+nationalism+india+independence+struggle+CBSE" },
			{ name: "Chapter 3.HIS: The Making of a Global World", notes: "https://ncerthelp.com/download/N/12216/class+10+Social+Science+note+Chapters+3HIS+The+Making+of+a+Global+World", video: "https://www.youtube.com/results?search_query=class+10+geography+resources+development+sustainable+CBSE" },
			{ name: "Chapter 4.HIS: The Age of Industrialisation", notes: "https://ncerthelp.com/download/N/12217/class+10+Social+Science+note+Chapters+4HIS+The+Age+of+Industrialisation", video: "https://www.youtube.com/results?search_query=class+10+geography+forest+wildlife+conservation+biodiversity+CBSE" },
			{ name: "Chapter 5.HIS: Print Culture and the Modern World", notes: "https://ncerthelp.com/download/N/12218/class+10+Social+Science+note+Chapters+5HIS+Print+Culture+and+the+Modern+World", video: "https://www.youtube.com/results?search_query=class+10+civics+power+sharing+federalism+CBSE" },
			{ name: "Chapter 6.GEO: Resources and Development", notes: "https://ncerthelp.com/download/N/12219/class+10+Social+Science+note+Chapters+6GEO+Resources+and+Development", video: "https://www.youtube.com/results?search_query=class+10+civics+federalism+union+states+CBSE" },
			{ name: "Chapter 7.GEO: Water Resources", notes: "https://ncerthelp.com/download/N/12220/class+10+Social+Science+note+Chapters+7GEO+Water+Resources", video: "https://www.youtube.com/results?search_query=class+10+economics+development+HDI+CBSE" },
			{ name: "Chapter 8.GEO: Agriculture", notes: "https://ncerthelp.com/download/N/12221/class+10+Social+Science+note+Chapters+8GEO+Agriculture", video: "https://www.youtube.com/results?search_query=class+10+economics+sectors+agriculture+industry+services+CBSE" }
		],
		cs: [
			{ name: "Unit 1: Introduction to Web Technology", notes: "https://ncerthelp.com/download/N/12214/class+10+Social+Science+note+Chapters+1HIS+The+Rise+of+Nationalism+in+Europe", video: "https://www.youtube.com/results?search_query=class+10+IT+web+technology+basics+CBSE" },
			{ name: "Unit 2: HTML - Structure and Tags", notes: "https://ncerthelp.com/download/N/12215/class+10+Social+Science+note+Chapters+2HIS+Nationalism+in+India", video: "https://www.youtube.com/results?search_query=class+10+HTML+tags+structure+paragraphs+CBSE+tutorial" },
			{ name: "Unit 3: CSS - Styling Web Pages", notes: "https://ncerthelp.com/download/N/12216/class+10+Social+Science+note+Chapters+3HIS+The+Making+of+a+Global+World", video: "https://www.youtube.com/results?search_query=class+10+CSS+styling+colors+fonts+layout+CBSE" },
			{ name: "Unit 4: Database and SQL Basics", notes: "https://ncerthelp.com/download/N/12217/class+10+Social+Science+note+Chapters+4HIS+The+Age+of+Industrialisation", video: "https://www.youtube.com/results?search_query=class+10+database+SQL+select+insert+queries+CBSE" }
		]
	}
};

// Function to populate tables
function populateTable(tableId, data) {
	const tbody = document.getElementById(tableId);
	if (!tbody) return;
	
	tbody.innerHTML = '';
	data.forEach(item => {
		const row = document.createElement('tr');
		row.innerHTML = `
			<td>${item.name}</td>
			<td><a href="${item.notes}" target="_blank" class="btn btn-info btn-sm">Notes</a></td>
			<td><a href="${item.video}" target="_blank" class="btn btn-primary btn-sm">Videos</a></td>
		`;
		tbody.appendChild(row);
	});
}

// Detect class and populate accordingly
function initializeContent() {
	const currentPage = window.location.pathname;
	
	if (currentPage.includes('class12')) {
		populateTable('physics', educationalContent.class12.physics);
		populateTable('chem', educationalContent.class12.chemistry);
		populateTable('math', educationalContent.class12.maths);
		populateTable('eng', educationalContent.class12.eng);
		populateTable('cs', educationalContent.class12.cs);
	} else if (currentPage.includes('class11')) {
		populateTable('physics', educationalContent.class11.physics);
		populateTable('chem', educationalContent.class11.chemistry);
		populateTable('math', educationalContent.class11.maths);
		populateTable('eng', educationalContent.class11.eng);
		populateTable('cs', educationalContent.class11.cs);
	} else if (currentPage.includes('class10')) {
		populateTable('physics', educationalContent.class10.physics);
		populateTable('chem', educationalContent.class10.chemistry);
		populateTable('math', educationalContent.class10.maths);
		populateTable('eng', educationalContent.class10.eng);
		populateTable('hindi', educationalContent.class10.hindi);
		populateTable('socsc', educationalContent.class10.socsc);
		populateTable('cs', educationalContent.class10.cs);
	}
}

// Initialize on DOM ready
$(document).ready(function() {
	initializeContent();
});

$(function () {

	"use strict";

	/* Preloader
	-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- */

	setTimeout(function () {
		$('.loader_bg').fadeToggle();
	}, 1500);

	/* JQuery Menu
	-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- */

	$(document).ready(function () {
		$('header nav').meanmenu();
	});

	/* Tooltip
	-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- */

	$(document).ready(function () {
		$('[data-toggle="tooltip"]').tooltip();
	});

	/* sticky
	-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- */

	$(document).ready(function () {
		$(".sticky-wrapper-header").sticky({ topSpacing: 0 });
	});

	/* Mouseover
	-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- */

	$(document).ready(function () {
		$(".main-menu ul li.megamenu").mouseover(function () {
			if (!$(this).parent().hasClass("#wrapper")) {
				$("#wrapper").addClass('overlay');
			}
		});
		$(".main-menu ul li.megamenu").mouseleave(function () {
			$("#wrapper").removeClass('overlay');
		});
	});

	/* NiceScroll
	-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- */

	$(".brand-box").niceScroll({
		cursorcolor: "#9b9b9c",
	});


	
	/* NiceSelect
	-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- */

	$(document).ready(function () {
		$('select').niceSelect();
	});

	/* OwlCarousel - Blog Post slider
	-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- */

	$(document).ready(function () {
		var owl = $('.carousel-slider-post');
		owl.owlCarousel({
			items: 1,
			loop: true,
			margin: 10,
			autoplay: true,
			autoplayTimeout: 3000,
			autoplayHoverPause: true
		});
	});

	/* OwlCarousel - Banner Rotator Slider
	-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- */

	$(document).ready(function () {
		var owl = $('.banner-rotator-slider');
		owl.owlCarousel({
			items: 1,
			loop: true,
			margin: 10,
			nav: true,
			dots: false,
			navText: ["<i class='fa fa-angle-left'></i>", "<i class='fa fa-angle-right'></i>"],
			autoplay: true,
			autoplayTimeout: 3000,
			autoplayHoverPause: true
		});
	});

	/* OwlCarousel - Product Slider
	-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- */

	$(document).ready(function () {
		var owl = $('#product-in-slider');
		owl.owlCarousel({
			loop: true,
			nav: true,
			margin: 10,
			navText: ["<i class='fa fa-angle-left'></i>", "<i class='fa fa-angle-right'></i>"],
			responsive: {
				0: {
					items: 1
				},
				600: {
					items: 2
				},
				960: {
					items: 3
				},
				1200: {
					items: 4
				}
			}
		});
		owl.on('mousewheel', '.owl-stage', function (e) {
			if (e.deltaY > 0) {
				owl.trigger('next.owl');
			} else {
				owl.trigger('prev.owl');
			}
			e.preventDefault();
		});
	});

	/* Scroll to Top
	-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- */

	$(window).on('scroll', function () {
		scroll = $(window).scrollTop();
		if (scroll >= 100) {
			$("#back-to-top").addClass('b-show_scrollBut')
		} else {
			$("#back-to-top").removeClass('b-show_scrollBut')
		}
	});
	$("#back-to-top").on("click", function () {
		$('body,html').animate({
			scrollTop: 0
		}, 1000);
	});

	/* Contact-form
	-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- */
	$.validator.setDefaults({
		submitHandler: function () {
			alert("submitted!");
		}
	});

	$(document).ready(function () {
		$("#contact-form").validate({
			rules: {
				firstname: "required",
				email: {
					required: true,
					email: true
				},
				lastname: "required",
				message: "required",
				agree: "required"
			},
			messages: {
				firstname: "Please enter your firstname",
				email: "Please enter a valid email address",
				lastname: "Please enter your lastname",
				username: {
					required: "Please enter a username",
					minlength: "Your username must consist of at least 2 characters"
				},
				message: "Please enter your Message",
				agree: "Please accept our policy"
			},
			errorElement: "div",
			errorPlacement: function (error, element) {
				// Add the `help-block` class to the error element
				error.addClass("help-block");

				if (element.prop("type") === "checkbox") {
					error.insertAfter(element.parent("input"));
				} else {
					error.insertAfter(element);
				}
			},
			highlight: function (element, errorClass, validClass) {
				$(element).parents(".col-md-4, .col-md-12").addClass("has-error").removeClass("has-success");
			},
			unhighlight: function (element, errorClass, validClass) {
				$(element).parents(".col-md-4, .col-md-12").addClass("has-success").removeClass("has-error");
			}
		});
	});

	/* heroslider
	-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- */

	var swiper = new Swiper('.heroslider', {
		spaceBetween: 30,
		centeredSlides: true,
		slidesPerView: 'auto',
		paginationClickable: true,
		loop: true,
		autoplay: {
			delay: 2500,
			disableOnInteraction: false,
		},
		pagination: {
			el: '.swiper-pagination',
			clickable: true,
			dynamicBullets: true
		},
	});


	/* Product Filters
	-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- */

	var swiper = new Swiper('.swiper-product-filters', {
		slidesPerView: 3,
		slidesPerColumn: 2,
		spaceBetween: 30,
		breakpoints: {
			1024: {
				slidesPerView: 3,
				spaceBetween: 30,
			},
			768: {
				slidesPerView: 2,
				spaceBetween: 30,
				slidesPerColumn: 1,
			},
			640: {
				slidesPerView: 2,
				spaceBetween: 20,
				slidesPerColumn: 1,
			},
			480: {
				slidesPerView: 1,
				spaceBetween: 10,
				slidesPerColumn: 1,
			}
		},
		pagination: {
			el: '.swiper-pagination',
			clickable: true,
			dynamicBullets: true
		}
	});

	/* Countdown
	-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- */

	$('[data-countdown]').each(function () {
		var $this = $(this),
			finalDate = $(this).data('countdown');
		$this.countdown(finalDate, function (event) {
			var $this = $(this).html(event.strftime(''
				+ '<div class="time-bar"><span class="time-box">%w</span> <span class="line-b">weeks</span></div> '
				+ '<div class="time-bar"><span class="time-box">%d</span> <span class="line-b">days</span></div> '
				+ '<div class="time-bar"><span class="time-box">%H</span> <span class="line-b">hr</span></div> '
				+ '<div class="time-bar"><span class="time-box">%M</span> <span class="line-b">min</span></div> '
				+ '<div class="time-bar"><span class="time-box">%S</span> <span class="line-b">sec</span></div>'));
		});
	});

	/* Deal Slider
	-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- */

	$('.deal-slider').slick({
		dots: false,
		infinite: false,
		prevArrow: '.previous-deal',
		nextArrow: '.next-deal',
		speed: 500,
		slidesToShow: 3,
		slidesToScroll: 3,
		infinite: false,
		responsive: [{
			breakpoint: 1024,
			settings: {
				slidesToShow: 3,
				slidesToScroll: 2,
				infinite: true,
				dots: false
			}
		}, {
			breakpoint: 768,
			settings: {
				slidesToShow: 2,
				slidesToScroll: 2
			}
		}, {
			breakpoint: 480,
			settings: {
				slidesToShow: 1,
				slidesToScroll: 1
			}
		}]
	});

	/* News Slider
	-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- */

	$('#news-slider').slick({
		dots: false,
		infinite: false,
		prevArrow: '.previous',
		nextArrow: '.next',
		speed: 500,
		slidesToShow: 1,
		slidesToScroll: 1,
		responsive: [{
			breakpoint: 1024,
			settings: {
				slidesToShow: 1,
				slidesToScroll: 1,
				infinite: true,
				dots: false
			}
		}, {
			breakpoint: 600,
			settings: {
				slidesToShow: 1,
				slidesToScroll: 1
			}
		}, {
			breakpoint: 480,
			settings: {
				slidesToShow: 1,
				slidesToScroll: 1
			}
		}]
	});

	/* Fancybox
	-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- */

	$(".fancybox").fancybox({
		maxWidth: 1200,
		maxHeight: 600,
		width: '70%',
		height: '70%',
	});

	/* Toggle sidebar
	-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- */

	$(document).ready(function () {
		$('#sidebarCollapse').on('click', function () {
			$('#sidebar').toggleClass('active');
			$(this).toggleClass('active');
		});
	});

	/* Product slider 
	-- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- -- */
	// optional
	$('#blogCarousel').carousel({
		interval: 5000
	});


});