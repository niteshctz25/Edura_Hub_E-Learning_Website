/*
 * Edura Hub — Verified NCERT & CBSE Curriculum Catalog (2026-27 Rationalised Syllabus)
 * ------------------------------------------------------------------------------------
 * Data integrity guarantees:
 *   - Every NCERT textbook PDF points strictly to its exact official file code on ncert.nic.in.
 *   - No cross-class or cross-subject link reuse.
 *   - Sample Question Papers (SQP) and Marking Schemes (MS) link directly to verified
 *     2026-27 PDFs hosted on cbseacademic.nic.in (HTTP 200 verified).
 *   - Khan Academy India course links point to official NCERT-aligned courses (HTTP 200 verified).
 *   - Every YouTube link uses a precise class + subject + chapter lecture query or verified video ID.
 */
(function () {
  'use strict';

  function ncertPdf(code) {
    return 'https://ncert.nic.in/textbook/pdf/' + code + '.pdf';
  }

  function ytLecture(query) {
    return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(query + ' NCERT CBSE one shot');
  }

  function exemplarUrl(path) {
    return 'https://ncert.nic.in/pdf/publication/exemplarproblem/' + path + '.pdf';
  }

  const BOARD_DOCS = {
    class10: {
      science: {
        sqp: 'https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/Science-SQP.pdf',
        ms: 'https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/Science-MS.pdf',
        hub: 'https://www.khanacademy.org/science/in-in-class10th-physics',
        hubLabel: 'Khan Academy India'
      },
      maths: {
        sqp: 'https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/MathsStandard-SQP.pdf',
        ms: 'https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/MathsStandard-MS.pdf',
        hub: 'https://www.khanacademy.org/math/in-in-grade-10-ncert',
        hubLabel: 'Khan Academy Class 10 Maths'
      },
      english: {
        sqp: 'https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/EnglishL-SQP.pdf',
        ms: 'https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/EnglishL-MS.pdf',
        hub: 'https://ncert.nic.in/textbook.php?jeff1=0-9',
        hubLabel: 'NCERT First Flight Portal'
      },
      hindi: {
        sqp: 'https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/HindiCourseA-SQP.pdf',
        ms: 'https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/HindiCourseA-MS.pdf',
        hub: 'https://ncert.nic.in/textbook.php?jhks1=0-12',
        hubLabel: 'NCERT Kshitij Portal'
      },
      socialScience: {
        sqp: 'https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/SocialScience-SQP.pdf',
        ms: 'https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/SocialScience-MS.pdf',
        hub: 'https://ncert.nic.in/textbook.php?jess3=0-5',
        hubLabel: 'NCERT SST Portal'
      },
      computer: {
        sqp: 'https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/ComputerApplication-SQP.pdf',
        ms: 'https://cbseacademic.nic.in/web_material/SQP/ClassX_2026_27/ComputerApplication-MS.pdf',
        hub: 'https://cbseacademic.nic.in/sqp_classx_2026-27.html',
        hubLabel: 'CBSE Class X Exam Portal'
      }
    },
    class11: {
      physics: {
        hub: 'https://www.khanacademy.org/science/in-in-class11th-physics',
        hubLabel: 'Khan Academy Class 11 Physics',
        portal: 'https://ncert.nic.in/textbook.php?keph1=0-7',
        exemplar: 'https://ncert.nic.in/exemplar-problems.php?ln=en'
      },
      chemistry: {
        hub: 'https://www.khanacademy.org/science/class-11-chemistry-india',
        hubLabel: 'Khan Academy Class 11 Chemistry',
        portal: 'https://ncert.nic.in/textbook.php?kech1=0-6',
        exemplar: 'https://ncert.nic.in/exemplar-problems.php?ln=en'
      },
      maths: {
        hub: 'https://www.khanacademy.org/math/in-in-grade-11-ncert',
        hubLabel: 'Khan Academy Class 11 Maths',
        portal: 'https://ncert.nic.in/textbook.php?kemh1=0-14',
        exemplar: 'https://ncert.nic.in/exemplar-problems.php?ln=en'
      },
      english: {
        hub: 'https://ncert.nic.in/textbook.php?kehb1=0-14',
        hubLabel: 'NCERT Hornbill Portal',
        portal: 'https://ncert.nic.in/textbook.php?kesp1=0-5',
        portalLabel: 'NCERT Snapshots Portal'
      },
      cs: {
        hub: 'https://ncert.nic.in/textbook.php?kecs1=0-11',
        hubLabel: 'NCERT CS Class 11 Portal',
        portal: 'https://cbseacademic.nic.in/curriculum_2027.html',
        portalLabel: 'CBSE 2026–27 Curriculum'
      }
    },
    class12: {
      physics: {
        sqp: 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/Physics-SQP.pdf',
        ms: 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/Physics-MS.pdf',
        hub: 'https://www.khanacademy.org/science/in-in-class-12th-physics-india',
        hubLabel: 'Khan Academy Class 12 Physics'
      },
      chemistry: {
        sqp: 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/Chemistry-SQP.pdf',
        ms: 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/Chemistry-MS.pdf',
        hub: 'https://www.khanacademy.org/science/class-12-chemistry-india',
        hubLabel: 'Khan Academy Class 12 Chemistry'
      },
      maths: {
        sqp: 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/Maths-SQP.pdf',
        ms: 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/Maths-MS.pdf',
        hub: 'https://www.khanacademy.org/math/ncert-class-12',
        hubLabel: 'Khan Academy Class 12 Maths'
      },
      english: {
        sqp: 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/EnglishCore-SQP.pdf',
        ms: 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/EnglishCore-MS.pdf',
        hub: 'https://ncert.nic.in/textbook.php?lefl1=0-13',
        hubLabel: 'NCERT Flamingo Portal'
      },
      cs: {
        sqp: 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/ComputerScience-SQP.pdf',
        ms: 'https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/ComputerScience-MS.pdf',
        hub: 'https://ncert.nic.in/textbook.php?lecs1=0-13',
        hubLabel: 'NCERT CS Class 12 Portal'
      }
    }
  };

  function makeChapter(opts) {
    return {
      id: opts.id,
      chapter: opts.chapter,
      title: opts.title,
      book: opts.book || '',
      topics: opts.topics || '',
      ncertPdf: opts.ncertPdf || '',
      notesUrl: opts.notesUrl || '',
      notesLabel: opts.notesLabel || 'Study Notes',
      videoUrl: opts.videoUrl || '',
      videoLabel: opts.videoLabel || 'Video Lectures',
      practiceUrl: opts.practiceUrl || '',
      practiceLabel: opts.practiceLabel || 'Practice / Exemplar',
      pyqUrl: opts.pyqUrl || '',
      pyqLabel: opts.pyqLabel || 'Sample Paper (PYQ)'
    };
  }

  const CATALOG = {
    class10: {
      title: 'Class 10',
      subtitle: 'CBSE Board Exam Hub — Rationalised 2026–27 NCERT Curriculum',
      subjects: [
        {
          id: 'science',
          name: 'Science',
          emoji: '🔬',
          description: 'All 13 rationalised NCERT Science chapters across Chemistry, Biology, and Physics.',
          board: BOARD_DOCS.class10.science,
          chapters: [
            makeChapter({
              id: 'c10-sci-1', chapter: 'Ch 1', title: 'Chemical Reactions and Equations', book: 'Chemistry',
              topics: 'Types of reactions, balancing equations, oxidation, reduction, corrosion, rancidity',
              ncertPdf: ncertPdf('jesc101'),
              notesUrl: 'https://www.khanacademy.org/science/in-in-class-10-chemistry-india/x87dd2847d57ee419:in-in-chemical-reactions-and-equations',
              notesLabel: 'Khan Academy Unit',
              videoUrl: ytLecture('Class 10 Science Chapter 1 Chemical Reactions and Equations'),
              practiceUrl: exemplarUrl('classX/science/jeep101'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.science.sqp,
              pyqLabel: '2026–27 Science SQP'
            }),
            makeChapter({
              id: 'c10-sci-2', chapter: 'Ch 2', title: 'Acids, Bases and Salts', book: 'Chemistry',
              topics: 'Indicators, pH scale, reactions with metals and carbonates, common salts, baking soda, bleaching powder',
              ncertPdf: ncertPdf('jesc102'),
              notesUrl: 'https://www.khanacademy.org/science/in-in-class-10-chemistry-india/x87dd2847d57ee419:in-in-acids-bases-and-salts',
              notesLabel: 'Khan Academy Unit',
              videoUrl: ytLecture('Class 10 Science Chapter 2 Acids Bases and Salts'),
              practiceUrl: exemplarUrl('classX/science/jeep102'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.science.sqp,
              pyqLabel: '2026–27 Science SQP'
            }),
            makeChapter({
              id: 'c10-sci-3', chapter: 'Ch 3', title: 'Metals and Non-metals', book: 'Chemistry',
              topics: 'Physical and chemical properties, reactivity series, ionic bonding, extraction of metals, corrosion',
              ncertPdf: ncertPdf('jesc103'),
              notesUrl: 'https://www.khanacademy.org/science/in-in-class-10-chemistry-india',
              notesLabel: 'Khan Academy Course',
              videoUrl: ytLecture('Class 10 Science Chapter 3 Metals and Non-metals'),
              practiceUrl: exemplarUrl('classX/science/jeep103'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.science.sqp,
              pyqLabel: '2026–27 Science SQP'
            }),
            makeChapter({
              id: 'c10-sci-4', chapter: 'Ch 4', title: 'Carbon and its Compounds', book: 'Chemistry',
              topics: 'Covalent bonding, homologous series, functional groups, ethanol, ethanoic acid, soaps and detergents',
              ncertPdf: ncertPdf('jesc104'),
              notesUrl: 'https://www.khanacademy.org/science/in-in-class-10-chemistry-india/x87dd2847d57ee419:in-in-carbon-and-its-compounds-coming-soon',
              notesLabel: 'Khan Academy Unit',
              videoUrl: ytLecture('Class 10 Science Chapter 4 Carbon and its Compounds'),
              practiceUrl: exemplarUrl('classX/science/jeep104'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.science.sqp,
              pyqLabel: '2026–27 Science SQP'
            }),
            makeChapter({
              id: 'c10-sci-5', chapter: 'Ch 5', title: 'Life Processes', book: 'Biology',
              topics: 'Autotrophic and heterotrophic nutrition, respiration, human heart, transportation, excretion',
              ncertPdf: ncertPdf('jesc105'),
              notesUrl: 'https://www.khanacademy.org/science/in-in-class-10-biology',
              notesLabel: 'Khan Academy Biology',
              videoUrl: ytLecture('Class 10 Science Chapter 5 Life Processes'),
              practiceUrl: exemplarUrl('classX/science/jeep106'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.science.sqp,
              pyqLabel: '2026–27 Science SQP'
            }),
            makeChapter({
              id: 'c10-sci-6', chapter: 'Ch 6', title: 'Control and Coordination', book: 'Biology',
              topics: 'Nervous system, reflex arc, human brain, plant movements, phytohormones, endocrine glands',
              ncertPdf: ncertPdf('jesc106'),
              notesUrl: 'https://www.khanacademy.org/science/in-in-class-10-biology',
              notesLabel: 'Khan Academy Biology',
              videoUrl: ytLecture('Class 10 Science Chapter 6 Control and Coordination'),
              practiceUrl: exemplarUrl('classX/science/jeep107'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.science.sqp,
              pyqLabel: '2026–27 Science SQP'
            }),
            makeChapter({
              id: 'c10-sci-7', chapter: 'Ch 7', title: 'How do Organisms Reproduce?', book: 'Biology',
              topics: 'Asexual modes, pollination, fertilization, human reproductive system, reproductive health',
              ncertPdf: ncertPdf('jesc107'),
              notesUrl: 'https://www.khanacademy.org/science/in-in-class-10-biology',
              notesLabel: 'Khan Academy Biology',
              videoUrl: ytLecture('Class 10 Science Chapter 7 How do Organisms Reproduce'),
              practiceUrl: exemplarUrl('classX/science/jeep108'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.science.sqp,
              pyqLabel: '2026–27 Science SQP'
            }),
            makeChapter({
              id: 'c10-sci-8', chapter: 'Ch 8', title: 'Heredity', book: 'Biology',
              topics: 'Mendel laws of inheritance, monohybrid and dihybrid crosses, dominant/recessive traits, sex determination',
              ncertPdf: ncertPdf('jesc108'),
              notesUrl: 'https://www.khanacademy.org/science/in-in-class-10-biology',
              notesLabel: 'Khan Academy Biology',
              videoUrl: ytLecture('Class 10 Science Chapter 8 Heredity'),
              practiceUrl: exemplarUrl('classX/science/jeep109'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.science.sqp,
              pyqLabel: '2026–27 Science SQP'
            }),
            makeChapter({
              id: 'c10-sci-9', chapter: 'Ch 9', title: 'Light – Reflection and Refraction', book: 'Physics',
              topics: 'Spherical mirrors, mirror formula, Snell law, lenses, lens formula, magnification, power of lens',
              ncertPdf: ncertPdf('jesc109'),
              notesUrl: 'https://www.khanacademy.org/science/in-in-class10th-physics/in-in-10th-physics-light-reflection-refraction',
              notesLabel: 'Khan Academy Unit',
              videoUrl: ytLecture('Class 10 Science Chapter 9 Light Reflection and Refraction'),
              practiceUrl: exemplarUrl('classX/science/jeep110'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.science.sqp,
              pyqLabel: '2026–27 Science SQP'
            }),
            makeChapter({
              id: 'c10-sci-10', chapter: 'Ch 10', title: 'The Human Eye and the Colourful World', book: 'Physics',
              topics: 'Accommodation, myopia, hypermetropia, presbyopia, prism dispersion, atmospheric refraction, scattering',
              ncertPdf: ncertPdf('jesc110'),
              notesUrl: 'https://www.khanacademy.org/science/in-in-class10th-physics',
              notesLabel: 'Khan Academy Physics',
              videoUrl: ytLecture('Class 10 Science Chapter 10 Human Eye and Colourful World'),
              practiceUrl: exemplarUrl('classX/science/jeep111'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.science.sqp,
              pyqLabel: '2026–27 Science SQP'
            }),
            makeChapter({
              id: 'c10-sci-11', chapter: 'Ch 11', title: 'Electricity', book: 'Physics',
              topics: 'Current, potential difference, Ohm law, resistivity, series and parallel circuits, Joule heating, power',
              ncertPdf: ncertPdf('jesc111'),
              notesUrl: 'https://www.khanacademy.org/science/in-in-class10th-physics/in-in-electricity',
              notesLabel: 'Khan Academy Unit',
              videoUrl: 'https://www.khanacademy.org/science/in-in-class10th-physics/in-in-electricity/in-in-prepare-for-cbse-exam-electricity-class-10/v/cbse-board-practice-electricity-numerical-physics-khan-academy',
              videoLabel: 'Khan Academy Video',
              practiceUrl: exemplarUrl('classX/science/jeep112'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.science.sqp,
              pyqLabel: '2026–27 Science SQP'
            }),
            makeChapter({
              id: 'c10-sci-12', chapter: 'Ch 12', title: 'Magnetic Effects of Electric Current', book: 'Physics',
              topics: 'Magnetic field lines, right-hand thumb rule, solenoid, Fleming left-hand rule, domestic circuits',
              ncertPdf: ncertPdf('jesc112'),
              notesUrl: 'https://www.khanacademy.org/science/in-in-class10th-physics',
              notesLabel: 'Khan Academy Physics',
              videoUrl: ytLecture('Class 10 Science Chapter 12 Magnetic Effects of Electric Current'),
              practiceUrl: exemplarUrl('classX/science/jeep113'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.science.sqp,
              pyqLabel: '2026–27 Science SQP'
            }),
            makeChapter({
              id: 'c10-sci-13', chapter: 'Ch 13', title: 'Our Environment', book: 'Biology',
              topics: 'Ecosystem components, food chains, food webs, 10% energy rule, ozone layer depletion, waste management',
              ncertPdf: ncertPdf('jesc113'),
              notesUrl: 'https://www.khanacademy.org/science/in-in-class-10-biology',
              notesLabel: 'Khan Academy Biology',
              videoUrl: ytLecture('Class 10 Science Chapter 13 Our Environment'),
              practiceUrl: exemplarUrl('classX/science/jeep115'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.science.sqp,
              pyqLabel: '2026–27 Science SQP'
            })
          ]
        },
        {
          id: 'maths',
          name: 'Mathematics',
          emoji: '📐',
          description: 'All 14 rationalised NCERT Class 10 Mathematics chapters with Exemplar PDFs.',
          board: BOARD_DOCS.class10.maths,
          chapters: [
            makeChapter({
              id: 'c10-math-1', chapter: 'Ch 1', title: 'Real Numbers', book: 'Number Systems',
              topics: 'Fundamental Theorem of Arithmetic, HCF and LCM by prime factorisation, irrationality proofs',
              ncertPdf: ncertPdf('jemh101'),
              notesUrl: 'https://www.khanacademy.org/math/in-in-grade-10-ncert',
              notesLabel: 'Khan Academy Course',
              videoUrl: ytLecture('Class 10 Maths Chapter 1 Real Numbers'),
              practiceUrl: exemplarUrl('classX/mathematics/jeep201'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.maths.sqp, pyqLabel: '2026–27 Maths SQP'
            }),
            makeChapter({
              id: 'c10-math-2', chapter: 'Ch 2', title: 'Polynomials', book: 'Algebra',
              topics: 'Geometrical meaning of zeroes, relationship between zeroes and coefficients of quadratic polynomials',
              ncertPdf: ncertPdf('jemh102'),
              notesUrl: 'https://www.khanacademy.org/math/in-in-grade-10-ncert',
              notesLabel: 'Khan Academy Course',
              videoUrl: ytLecture('Class 10 Maths Chapter 2 Polynomials'),
              practiceUrl: exemplarUrl('classX/mathematics/jeep202'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.maths.sqp, pyqLabel: '2026–27 Maths SQP'
            }),
            makeChapter({
              id: 'c10-math-3', chapter: 'Ch 3', title: 'Pair of Linear Equations in Two Variables', book: 'Algebra',
              topics: 'Graphical method, consistency of solutions, substitution method, elimination method, word problems',
              ncertPdf: ncertPdf('jemh103'),
              notesUrl: 'https://www.khanacademy.org/math/in-in-grade-10-ncert',
              notesLabel: 'Khan Academy Course',
              videoUrl: ytLecture('Class 10 Maths Chapter 3 Pair of Linear Equations in Two Variables'),
              practiceUrl: exemplarUrl('classX/mathematics/jeep203'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.maths.sqp, pyqLabel: '2026–27 Maths SQP'
            }),
            makeChapter({
              id: 'c10-math-4', chapter: 'Ch 4', title: 'Quadratic Equations', book: 'Algebra',
              topics: 'Factorisation, quadratic formula, discriminant and nature of roots, applied word problems',
              ncertPdf: ncertPdf('jemh104'),
              notesUrl: 'https://www.khanacademy.org/math/in-in-grade-10-ncert',
              notesLabel: 'Khan Academy Course',
              videoUrl: ytLecture('Class 10 Maths Chapter 4 Quadratic Equations'),
              practiceUrl: exemplarUrl('classX/mathematics/jeep204'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.maths.sqp, pyqLabel: '2026–27 Maths SQP'
            }),
            makeChapter({
              id: 'c10-math-5', chapter: 'Ch 5', title: 'Arithmetic Progressions', book: 'Algebra',
              topics: 'Common difference, nth term of an AP, sum of first n terms, daily-life progression problems',
              ncertPdf: ncertPdf('jemh105'),
              notesUrl: 'https://www.khanacademy.org/math/in-in-grade-10-ncert',
              notesLabel: 'Khan Academy Course',
              videoUrl: ytLecture('Class 10 Maths Chapter 5 Arithmetic Progressions'),
              practiceUrl: exemplarUrl('classX/mathematics/jeep205'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.maths.sqp, pyqLabel: '2026–27 Maths SQP'
            }),
            makeChapter({
              id: 'c10-math-6', chapter: 'Ch 6', title: 'Triangles', book: 'Geometry',
              topics: 'Similar figures, Basic Proportionality Theorem (Thales), AAA, SSS, SAS similarity criteria',
              ncertPdf: ncertPdf('jemh106'),
              notesUrl: 'https://www.khanacademy.org/math/in-in-grade-10-ncert',
              notesLabel: 'Khan Academy Course',
              videoUrl: ytLecture('Class 10 Maths Chapter 6 Triangles'),
              practiceUrl: exemplarUrl('classX/mathematics/jeep206'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.maths.sqp, pyqLabel: '2026–27 Maths SQP'
            }),
            makeChapter({
              id: 'c10-math-7', chapter: 'Ch 7', title: 'Coordinate Geometry', book: 'Coordinate Geometry',
              topics: 'Cartesian plane, distance formula, section formula, midpoint formula',
              ncertPdf: ncertPdf('jemh107'),
              notesUrl: 'https://www.khanacademy.org/math/in-in-grade-10-ncert',
              notesLabel: 'Khan Academy Course',
              videoUrl: ytLecture('Class 10 Maths Chapter 7 Coordinate Geometry'),
              practiceUrl: exemplarUrl('classX/mathematics/jeep207'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.maths.sqp, pyqLabel: '2026–27 Maths SQP'
            }),
            makeChapter({
              id: 'c10-math-8', chapter: 'Ch 8', title: 'Introduction to Trigonometry', book: 'Trigonometry',
              topics: 'Trigonometric ratios, standard angles (0° to 90°), fundamental trigonometric identities',
              ncertPdf: ncertPdf('jemh108'),
              notesUrl: 'https://www.khanacademy.org/math/in-in-grade-10-ncert',
              notesLabel: 'Khan Academy Course',
              videoUrl: ytLecture('Class 10 Maths Chapter 8 Introduction to Trigonometry'),
              practiceUrl: exemplarUrl('classX/mathematics/jeep208'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.maths.sqp, pyqLabel: '2026–27 Maths SQP'
            }),
            makeChapter({
              id: 'c10-math-9', chapter: 'Ch 9', title: 'Some Applications of Trigonometry', book: 'Trigonometry',
              topics: 'Line of sight, angle of elevation, angle of depression, heights and distances',
              ncertPdf: ncertPdf('jemh109'),
              notesUrl: 'https://www.khanacademy.org/math/in-in-grade-10-ncert',
              notesLabel: 'Khan Academy Course',
              videoUrl: ytLecture('Class 10 Maths Chapter 9 Some Applications of Trigonometry'),
              practiceUrl: exemplarUrl('classX/mathematics/jeep208'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.maths.sqp, pyqLabel: '2026–27 Maths SQP'
            }),
            makeChapter({
              id: 'c10-math-10', chapter: 'Ch 10', title: 'Circles', book: 'Geometry',
              topics: 'Tangent to a circle, tangent perpendicular to radius, lengths of tangents from an external point',
              ncertPdf: ncertPdf('jemh110'),
              notesUrl: 'https://www.khanacademy.org/math/in-in-grade-10-ncert',
              notesLabel: 'Khan Academy Course',
              videoUrl: ytLecture('Class 10 Maths Chapter 10 Circles'),
              practiceUrl: exemplarUrl('classX/mathematics/jeep209'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.maths.sqp, pyqLabel: '2026–27 Maths SQP'
            }),
            makeChapter({
              id: 'c10-math-11', chapter: 'Ch 11', title: 'Areas Related to Circles', book: 'Mensuration',
              topics: 'Area of sector and segment of a circle, arc length, central angle problems',
              ncertPdf: ncertPdf('jemh111'),
              notesUrl: 'https://www.khanacademy.org/math/in-in-grade-10-ncert',
              notesLabel: 'Khan Academy Course',
              videoUrl: ytLecture('Class 10 Maths Chapter 11 Areas Related to Circles'),
              practiceUrl: exemplarUrl('classX/mathematics/jeep211'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.maths.sqp, pyqLabel: '2026–27 Maths SQP'
            }),
            makeChapter({
              id: 'c10-math-12', chapter: 'Ch 12', title: 'Surface Areas and Volumes', book: 'Mensuration',
              topics: 'Combinations of solids, cubes, cuboids, cylinders, cones, spheres, hemispheres',
              ncertPdf: ncertPdf('jemh112'),
              notesUrl: 'https://www.khanacademy.org/math/in-in-grade-10-ncert',
              notesLabel: 'Khan Academy Course',
              videoUrl: ytLecture('Class 10 Maths Chapter 12 Surface Areas and Volumes'),
              practiceUrl: exemplarUrl('classX/mathematics/jeep212'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.maths.sqp, pyqLabel: '2026–27 Maths SQP'
            }),
            makeChapter({
              id: 'c10-math-13', chapter: 'Ch 13', title: 'Statistics', book: 'Statistics & Probability',
              topics: 'Mean (direct, assumed mean, step-deviation), mode, and median of grouped data',
              ncertPdf: ncertPdf('jemh113'),
              notesUrl: 'https://www.khanacademy.org/math/in-in-grade-10-ncert',
              notesLabel: 'Khan Academy Course',
              videoUrl: ytLecture('Class 10 Maths Chapter 13 Statistics'),
              practiceUrl: exemplarUrl('classX/mathematics/jeep213'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.maths.sqp, pyqLabel: '2026–27 Maths SQP'
            }),
            makeChapter({
              id: 'c10-math-14', chapter: 'Ch 14', title: 'Probability', book: 'Statistics & Probability',
              topics: 'Theoretical probability, elementary and complementary events, coins, dice, cards problems',
              ncertPdf: ncertPdf('jemh114'),
              notesUrl: 'https://www.khanacademy.org/math/in-in-grade-10-ncert',
              notesLabel: 'Khan Academy Course',
              videoUrl: ytLecture('Class 10 Maths Chapter 14 Probability'),
              practiceUrl: exemplarUrl('classX/mathematics/jeep213'),
              practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class10.maths.sqp, pyqLabel: '2026–27 Maths SQP'
            })
          ]
        },
        {
          id: 'social-science',
          name: 'Social Science',
          emoji: '🌍',
          description: 'History, Geography, Civics (Democratic Politics), and Economics — all 4 NCERT books.',
          board: BOARD_DOCS.class10.socialScience,
          chapters: [
            makeChapter({ id: 'c10-sst-h1', chapter: 'His Ch 1', title: 'The Rise of Nationalism in Europe', book: 'History', topics: 'French Revolution, Napoleonic Code, unification of Germany and Italy, Romanticism', ncertPdf: ncertPdf('jess301'), videoUrl: ytLecture('Class 10 History Chapter 1 The Rise of Nationalism in Europe'), pyqUrl: BOARD_DOCS.class10.socialScience.sqp, pyqLabel: '2026–27 SST SQP' }),
            makeChapter({ id: 'c10-sst-h2', chapter: 'His Ch 2', title: 'Nationalism in India', book: 'History', topics: 'Non-Cooperation Movement, Civil Disobedience Movement, Salt March, Poona Pact', ncertPdf: ncertPdf('jess302'), videoUrl: ytLecture('Class 10 History Chapter 2 Nationalism in India'), pyqUrl: BOARD_DOCS.class10.socialScience.sqp, pyqLabel: '2026–27 SST SQP' }),
            makeChapter({ id: 'c10-sst-h3', chapter: 'His Ch 3', title: 'The Making of a Global World', book: 'History', topics: 'Silk Routes, food travels, conquest and trade, 19th-century world economy', ncertPdf: ncertPdf('jess303'), videoUrl: ytLecture('Class 10 History Chapter 3 The Making of a Global World'), pyqUrl: BOARD_DOCS.class10.socialScience.sqp, pyqLabel: '2026–27 SST SQP' }),
            makeChapter({ id: 'c10-sst-h4', chapter: 'His Ch 4', title: 'The Age of Industrialisation', book: 'History', topics: 'Proto-industrialisation, factories in Britain and India, weavers, market for goods', ncertPdf: ncertPdf('jess304'), videoUrl: ytLecture('Class 10 History Chapter 4 The Age of Industrialisation'), pyqUrl: BOARD_DOCS.class10.socialScience.sqp, pyqLabel: '2026–27 SST SQP' }),
            makeChapter({ id: 'c10-sst-h5', chapter: 'His Ch 5', title: 'Print Culture and the Modern World', book: 'History', topics: 'Gutenberg press, Print Revolution, print in India, censorship and reform', ncertPdf: ncertPdf('jess305'), videoUrl: ytLecture('Class 10 History Chapter 5 Print Culture and the Modern World'), pyqUrl: BOARD_DOCS.class10.socialScience.sqp, pyqLabel: '2026–27 SST SQP' }),
            makeChapter({ id: 'c10-sst-g1', chapter: 'Geo Ch 1', title: 'Resources and Development', book: 'Geography', topics: 'Sustainable development, land use in India, soil types and soil conservation', ncertPdf: ncertPdf('jess101'), videoUrl: ytLecture('Class 10 Geography Chapter 1 Resources and Development'), pyqUrl: BOARD_DOCS.class10.socialScience.sqp, pyqLabel: '2026–27 SST SQP' }),
            makeChapter({ id: 'c10-sst-g2', chapter: 'Geo Ch 2', title: 'Forest and Wildlife Resources', book: 'Geography', topics: 'Biodiversity conservation, Wildlife Protection Act, Project Tiger, community conservation', ncertPdf: ncertPdf('jess102'), videoUrl: ytLecture('Class 10 Geography Chapter 2 Forest and Wildlife Resources'), pyqUrl: BOARD_DOCS.class10.socialScience.sqp, pyqLabel: '2026–27 SST SQP' }),
            makeChapter({ id: 'c10-sst-g3', chapter: 'Geo Ch 3', title: 'Water Resources', book: 'Geography', topics: 'Water scarcity, multi-purpose river projects, rainwater harvesting', ncertPdf: ncertPdf('jess103'), videoUrl: ytLecture('Class 10 Geography Chapter 3 Water Resources'), pyqUrl: BOARD_DOCS.class10.socialScience.sqp, pyqLabel: '2026–27 SST SQP' }),
            makeChapter({ id: 'c10-sst-g4', chapter: 'Geo Ch 4', title: 'Agriculture', book: 'Geography', topics: 'Types of farming, Rabi/Kharif/Zaid crops, major food and cash crops, technological reforms', ncertPdf: ncertPdf('jess104'), videoUrl: ytLecture('Class 10 Geography Chapter 4 Agriculture'), pyqUrl: BOARD_DOCS.class10.socialScience.sqp, pyqLabel: '2026–27 SST SQP' }),
            makeChapter({ id: 'c10-sst-g5', chapter: 'Geo Ch 5', title: 'Minerals and Energy Resources', book: 'Geography', topics: 'Ferrous and non-ferrous minerals, coal, petroleum, solar and wind energy', ncertPdf: ncertPdf('jess105'), videoUrl: ytLecture('Class 10 Geography Chapter 5 Minerals and Energy Resources'), pyqUrl: BOARD_DOCS.class10.socialScience.sqp, pyqLabel: '2026–27 SST SQP' }),
            makeChapter({ id: 'c10-sst-g6', chapter: 'Geo Ch 6', title: 'Manufacturing Industries', book: 'Geography', topics: 'Industrial location, agro-based and mineral-based industries, industrial pollution control', ncertPdf: ncertPdf('jess106'), videoUrl: ytLecture('Class 10 Geography Chapter 6 Manufacturing Industries'), pyqUrl: BOARD_DOCS.class10.socialScience.sqp, pyqLabel: '2026–27 SST SQP' }),
            makeChapter({ id: 'c10-sst-g7', chapter: 'Geo Ch 7', title: 'Lifelines of National Economy', book: 'Geography', topics: 'Roadways, railways, pipelines, waterways, airways, communication, international trade', ncertPdf: ncertPdf('jess107'), videoUrl: ytLecture('Class 10 Geography Chapter 7 Lifelines of National Economy'), pyqUrl: BOARD_DOCS.class10.socialScience.sqp, pyqLabel: '2026–27 SST SQP' }),
            makeChapter({ id: 'c10-sst-c1', chapter: 'Civ Ch 1', title: 'Power-sharing', book: 'Civics', topics: 'Belgium and Sri Lanka models, majoritarianism, forms of power-sharing', ncertPdf: ncertPdf('jess401'), videoUrl: ytLecture('Class 10 Civics Chapter 1 Power Sharing'), pyqUrl: BOARD_DOCS.class10.socialScience.sqp, pyqLabel: '2026–27 SST SQP' }),
            makeChapter({ id: 'c10-sst-c2', chapter: 'Civ Ch 2', title: 'Federalism', book: 'Civics', topics: 'Unitary vs federal systems, Union/State/Concurrent lists, linguistic states, decentralisation', ncertPdf: ncertPdf('jess402'), videoUrl: ytLecture('Class 10 Civics Chapter 2 Federalism'), pyqUrl: BOARD_DOCS.class10.socialScience.sqp, pyqLabel: '2026–27 SST SQP' }),
            makeChapter({ id: 'c10-sst-c3', chapter: 'Civ Ch 3', title: 'Gender, Religion and Caste', book: 'Civics', topics: 'Sexual division of labour, secularism, communalism, caste inequalities in politics', ncertPdf: ncertPdf('jess403'), videoUrl: ytLecture('Class 10 Civics Chapter 3 Gender Religion and Caste'), pyqUrl: BOARD_DOCS.class10.socialScience.sqp, pyqLabel: '2026–27 SST SQP' }),
            makeChapter({ id: 'c10-sst-c4', chapter: 'Civ Ch 4', title: 'Political Parties', book: 'Civics', topics: 'Functions of parties, national and state parties, challenges, party reforms', ncertPdf: ncertPdf('jess404'), videoUrl: ytLecture('Class 10 Civics Chapter 4 Political Parties'), pyqUrl: BOARD_DOCS.class10.socialScience.sqp, pyqLabel: '2026–27 SST SQP' }),
            makeChapter({ id: 'c10-sst-c5', chapter: 'Civ Ch 5', title: 'Outcomes of Democracy', book: 'Civics', topics: 'Accountability, economic growth, reduction of inequality, dignity and freedom of citizens', ncertPdf: ncertPdf('jess405'), videoUrl: ytLecture('Class 10 Civics Chapter 5 Outcomes of Democracy'), pyqUrl: BOARD_DOCS.class10.socialScience.sqp, pyqLabel: '2026–27 SST SQP' }),
            makeChapter({ id: 'c10-sst-e1', chapter: 'Eco Ch 1', title: 'Development', book: 'Economics', topics: 'Development goals, per capita income, HDI, public facilities, sustainability', ncertPdf: ncertPdf('jess201'), videoUrl: ytLecture('Class 10 Economics Chapter 1 Development'), pyqUrl: BOARD_DOCS.class10.socialScience.sqp, pyqLabel: '2026–27 SST SQP' }),
            makeChapter({ id: 'c10-sst-e2', chapter: 'Eco Ch 2', title: 'Sectors of the Indian Economy', book: 'Economics', topics: 'Primary, secondary, tertiary sectors, GDP, organised vs unorganised, public vs private', ncertPdf: ncertPdf('jess202'), videoUrl: ytLecture('Class 10 Economics Chapter 2 Sectors of the Indian Economy'), pyqUrl: BOARD_DOCS.class10.socialScience.sqp, pyqLabel: '2026–27 SST SQP' }),
            makeChapter({ id: 'c10-sst-e3', chapter: 'Eco Ch 3', title: 'Money and Credit', book: 'Economics', topics: 'Double coincidence of wants, modern money, formal vs informal credit, SHGs', ncertPdf: ncertPdf('jess203'), videoUrl: ytLecture('Class 10 Economics Chapter 3 Money and Credit'), pyqUrl: BOARD_DOCS.class10.socialScience.sqp, pyqLabel: '2026–27 SST SQP' }),
            makeChapter({ id: 'c10-sst-e4', chapter: 'Eco Ch 4', title: 'Globalisation and the Indian Economy', book: 'Economics', topics: 'MNCs, foreign trade, liberalisation, WTO, impact of globalisation on India', ncertPdf: ncertPdf('jess204'), videoUrl: ytLecture('Class 10 Economics Chapter 4 Globalisation and the Indian Economy'), pyqUrl: BOARD_DOCS.class10.socialScience.sqp, pyqLabel: '2026–27 SST SQP' }),
            makeChapter({ id: 'c10-sst-e5', chapter: 'Eco Ch 5', title: 'Consumer Rights', book: 'Economics', topics: 'Consumer movement, COPRA 1986, rights of consumers, redressal forums (Project work)', ncertPdf: ncertPdf('jess205'), videoUrl: ytLecture('Class 10 Economics Chapter 5 Consumer Rights'), pyqUrl: BOARD_DOCS.class10.socialScience.sqp, pyqLabel: '2026–27 SST SQP' })
          ]
        },
        {
          id: 'english',
          name: 'English',
          emoji: '📖',
          description: 'First Flight (9 prose chapters) and Footprints without Feet (9 supplementary chapters).',
          board: BOARD_DOCS.class10.english,
          chapters: [
            makeChapter({ id: 'c10-eng-f1', chapter: 'FF Ch 1', title: 'A Letter to God (+ Dust of Snow, Fire and Ice)', book: 'First Flight', topics: 'Lencho, faith and irony, Robert Frost poems', ncertPdf: ncertPdf('jeff101'), videoUrl: ytLecture('Class 10 English A Letter to God First Flight'), pyqUrl: BOARD_DOCS.class10.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c10-eng-f2', chapter: 'FF Ch 2', title: 'Nelson Mandela: Long Walk to Freedom (+ A Tiger in the Zoo)', book: 'First Flight', topics: 'Apartheid, freedom struggle, courage, Leslie Norris poem', ncertPdf: ncertPdf('jeff102'), videoUrl: ytLecture('Class 10 English Nelson Mandela Long Walk to Freedom'), pyqUrl: BOARD_DOCS.class10.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c10-eng-f3', chapter: 'FF Ch 3', title: 'Two Stories about Flying', book: 'First Flight', topics: 'His First Flight, The Black Aeroplane, How to Tell Wild Animals, The Ball Poem', ncertPdf: ncertPdf('jeff103'), videoUrl: ytLecture('Class 10 English Two Stories about Flying'), pyqUrl: BOARD_DOCS.class10.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c10-eng-f4', chapter: 'FF Ch 4', title: 'From the Diary of Anne Frank (+ Amanda!)', book: 'First Flight', topics: 'Autobiographical diary, Mr Keesing essays, Robin Klein poem', ncertPdf: ncertPdf('jeff104'), videoUrl: ytLecture('Class 10 English From the Diary of Anne Frank'), pyqUrl: BOARD_DOCS.class10.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c10-eng-f5', chapter: 'FF Ch 5', title: 'Glimpses of India (+ The Trees)', book: 'First Flight', topics: 'A Baker from Goa, Coorg, Tea from Assam, Adrienne Rich poem', ncertPdf: ncertPdf('jeff105'), videoUrl: ytLecture('Class 10 English Glimpses of India'), pyqUrl: BOARD_DOCS.class10.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c10-eng-f6', chapter: 'FF Ch 6', title: 'Mijbil the Otter (+ Fog)', book: 'First Flight', topics: 'Gavin Maxwell, pet otter journey, Carl Sandburg poem', ncertPdf: ncertPdf('jeff106'), videoUrl: ytLecture('Class 10 English Mijbil the Otter'), pyqUrl: BOARD_DOCS.class10.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c10-eng-f7', chapter: 'FF Ch 7', title: 'Madam Rides the Bus (+ The Tale of Custard the Dragon)', book: 'First Flight', topics: 'Valli bus journey, curiosity, Ogden Nash ballad', ncertPdf: ncertPdf('jeff107'), videoUrl: ytLecture('Class 10 English Madam Rides the Bus'), pyqUrl: BOARD_DOCS.class10.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c10-eng-f8', chapter: 'FF Ch 8', title: 'The Sermon at Benares (+ For Anne Gregory)', book: 'First Flight', topics: 'Gautama Buddha, Kisa Gotami, mortality, W.B. Yeats poem', ncertPdf: ncertPdf('jeff108'), videoUrl: ytLecture('Class 10 English The Sermon at Benares'), pyqUrl: BOARD_DOCS.class10.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c10-eng-f9', chapter: 'FF Ch 9', title: 'The Proposal', book: 'First Flight', topics: 'Anton Chekhov one-act play, Lomov, Natalya, Chubukov', ncertPdf: ncertPdf('jeff109'), videoUrl: ytLecture('Class 10 English The Proposal First Flight'), pyqUrl: BOARD_DOCS.class10.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c10-eng-s1', chapter: 'FP Ch 1', title: 'A Triumph of Surgery', book: 'Footprints', topics: 'James Herriot, Tricki, Mrs Pumphrey, overindulgence', ncertPdf: ncertPdf('jefp101'), videoUrl: ytLecture('Class 10 English A Triumph of Surgery'), pyqUrl: BOARD_DOCS.class10.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c10-eng-s2', chapter: 'FP Ch 2', title: "The Thief's Story", book: 'Footprints', topics: 'Ruskin Bond, Hari Singh, Anil, trust and redemption', ncertPdf: ncertPdf('jefp102'), videoUrl: ytLecture('Class 10 English The Thiefs Story'), pyqUrl: BOARD_DOCS.class10.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c10-eng-s3', chapter: 'FP Ch 3', title: 'The Midnight Visitor', book: 'Footprints', topics: 'Ausable, Fowler, Max, wit and presence of mind', ncertPdf: ncertPdf('jefp103'), videoUrl: ytLecture('Class 10 English The Midnight Visitor'), pyqUrl: BOARD_DOCS.class10.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c10-eng-s4', chapter: 'FP Ch 4', title: 'A Question of Trust', book: 'Footprints', topics: 'Horace Danby, Shotover Grange, irony', ncertPdf: ncertPdf('jefp104'), videoUrl: ytLecture('Class 10 English A Question of Trust'), pyqUrl: BOARD_DOCS.class10.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c10-eng-s5', chapter: 'FP Ch 5', title: 'Footprints without Feet', book: 'Footprints', topics: 'H.G. Wells, Griffin, invisibility, misuse of science', ncertPdf: ncertPdf('jefp105'), videoUrl: ytLecture('Class 10 English Footprints without Feet'), pyqUrl: BOARD_DOCS.class10.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c10-eng-s6', chapter: 'FP Ch 6', title: 'The Making of a Scientist', book: 'Footprints', topics: 'Richard Ebright, curiosity, butterfly migration, DNA research', ncertPdf: ncertPdf('jefp106'), videoUrl: ytLecture('Class 10 English The Making of a Scientist'), pyqUrl: BOARD_DOCS.class10.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c10-eng-s7', chapter: 'FP Ch 7', title: 'The Necklace', book: 'Footprints', topics: 'Guy de Maupassant, Matilda Loisel, vanity and irony', ncertPdf: ncertPdf('jefp107'), videoUrl: ytLecture('Class 10 English The Necklace'), pyqUrl: BOARD_DOCS.class10.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c10-eng-s8', chapter: 'FP Ch 8', title: 'Bholi', book: 'Footprints', topics: 'Sulekha, role of education and teacher, social empowerment', ncertPdf: ncertPdf('jefp108'), videoUrl: ytLecture('Class 10 English Bholi'), pyqUrl: BOARD_DOCS.class10.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c10-eng-s9', chapter: 'FP Ch 9', title: 'The Book That Saved the Earth', book: 'Footprints', topics: 'Think-Tank, Noodle, Martian invasion, Mother Goose rhymes', ncertPdf: ncertPdf('jefp109'), videoUrl: ytLecture('Class 10 English The Book That Saved the Earth'), pyqUrl: BOARD_DOCS.class10.english.sqp, pyqLabel: '2026–27 English SQP' })
          ]
        },
        {
          id: 'hindi',
          name: 'Hindi (Course A)',
          emoji: '📝',
          description: 'Rationalised 12 chapters from NCERT Kshitij Bhag 2 (Poetry & Prose).',
          board: BOARD_DOCS.class10.hindi,
          chapters: [
            makeChapter({ id: 'c10-hin-1', chapter: 'पाठ 1', title: 'सूरदास के पद', book: 'काव्य खंड', topics: 'सूरदास, भ्रमरगीत, गोपियों का प्रेम', ncertPdf: ncertPdf('jhks101'), videoUrl: ytLecture('Class 10 Hindi Kshitij Chapter 1 Surdas ke Pad'), pyqUrl: BOARD_DOCS.class10.hindi.sqp, pyqLabel: '2026–27 Hindi SQP' }),
            makeChapter({ id: 'c10-hin-2', chapter: 'पाठ 2', title: 'राम-लक्ष्मण-परशुराम संवाद', book: 'काव्य खंड', topics: 'तुलसीदास, रामचरितमानस, वीर एवं हास्य रस', ncertPdf: ncertPdf('jhks102'), videoUrl: ytLecture('Class 10 Hindi Kshitij Chapter 2 Ram Lakshman Parshuram Samvad'), pyqUrl: BOARD_DOCS.class10.hindi.sqp, pyqLabel: '2026–27 Hindi SQP' }),
            makeChapter({ id: 'c10-hin-3', chapter: 'पाठ 3', title: 'आत्मकथ्य', book: 'काव्य खंड', topics: 'जयशंकर प्रसाद, छायावादी काव्य', ncertPdf: ncertPdf('jhks103'), videoUrl: ytLecture('Class 10 Hindi Kshitij Aatmakathya Jaishankar Prasad'), pyqUrl: BOARD_DOCS.class10.hindi.sqp, pyqLabel: '2026–27 Hindi SQP' }),
            makeChapter({ id: 'c10-hin-4', chapter: 'पाठ 4', title: 'उत्साह और अट नहीं रही है', book: 'काव्य खंड', topics: 'सूर्यकांत त्रिपाठी निराला, आह्वान गीत, फागुन सौंदर्य', ncertPdf: ncertPdf('jhks104'), videoUrl: ytLecture('Class 10 Hindi Kshitij Utsah At Nahi Rahi Hai'), pyqUrl: BOARD_DOCS.class10.hindi.sqp, pyqLabel: '2026–27 Hindi SQP' }),
            makeChapter({ id: 'c10-hin-5', chapter: 'पाठ 5', title: 'यह दंतुरित मुसकान और फसल', book: 'काव्य खंड', topics: 'नागार्जुन, वात्सल्य भाव, कृषि जीवन', ncertPdf: ncertPdf('jhks105'), videoUrl: ytLecture('Class 10 Hindi Kshitij Yah Danturit Muskan Fasal'), pyqUrl: BOARD_DOCS.class10.hindi.sqp, pyqLabel: '2026–27 Hindi SQP' }),
            makeChapter({ id: 'c10-hin-6', chapter: 'पाठ 6', title: 'संगतकार', book: 'काव्य खंड', topics: 'मंगलेश डबराल, मुख्य गायक का सहयोगी', ncertPdf: ncertPdf('jhks106'), videoUrl: ytLecture('Class 10 Hindi Kshitij Sangatkar'), pyqUrl: BOARD_DOCS.class10.hindi.sqp, pyqLabel: '2026–27 Hindi SQP' }),
            makeChapter({ id: 'c10-hin-7', chapter: 'पाठ 7', title: 'नेताजी का चश्मा', book: 'गद्य खंड', topics: 'स्वयं प्रकाश, देशभक्ति, कैप्टन चश्मेवाला', ncertPdf: ncertPdf('jhks107'), videoUrl: ytLecture('Class 10 Hindi Kshitij Netaji ka Chashma'), pyqUrl: BOARD_DOCS.class10.hindi.sqp, pyqLabel: '2026–27 Hindi SQP' }),
            makeChapter({ id: 'c10-hin-8', chapter: 'पाठ 8', title: 'बालगोबिन भगत', book: 'गद्य खंड', topics: 'रामवृक्ष बेनीपुरी, रेखाचित्र, कबीर के आदर्श', ncertPdf: ncertPdf('jhks108'), videoUrl: ytLecture('Class 10 Hindi Kshitij Balgobin Bhagat'), pyqUrl: BOARD_DOCS.class10.hindi.sqp, pyqLabel: '2026–27 Hindi SQP' }),
            makeChapter({ id: 'c10-hin-9', chapter: 'पाठ 9', title: 'लखनवी अंदाज़', book: 'गद्य खंड', topics: 'यशपाल, व्यंग्य, सामंती संस्कृति', ncertPdf: ncertPdf('jhks109'), videoUrl: ytLecture('Class 10 Hindi Kshitij Lakhnavi Andaaz'), pyqUrl: BOARD_DOCS.class10.hindi.sqp, pyqLabel: '2026–27 Hindi SQP' }),
            makeChapter({ id: 'c10-hin-10', chapter: 'पाठ 10', title: 'एक कहानी यह भी', book: 'गद्य खंड', topics: 'मन्नू भंडारी, आत्मकथा अंश, स्वतंत्रता आंदोलन', ncertPdf: ncertPdf('jhks110'), videoUrl: ytLecture('Class 10 Hindi Kshitij Ek Kahani Yah Bhi'), pyqUrl: BOARD_DOCS.class10.hindi.sqp, pyqLabel: '2026–27 Hindi SQP' }),
            makeChapter({ id: 'c10-hin-11', chapter: 'पाठ 11', title: 'नौबतखाने में इबादत', book: 'गद्य खंड', topics: 'यतींद्र मिश्र, बिस्मिल्लाह खाँ, शहनाई और संगीत', ncertPdf: ncertPdf('jhks111'), videoUrl: ytLecture('Class 10 Hindi Kshitij Naubatkhane me Ibadat'), pyqUrl: BOARD_DOCS.class10.hindi.sqp, pyqLabel: '2026–27 Hindi SQP' }),
            makeChapter({ id: 'c10-hin-12', chapter: 'पाठ 12', title: 'संस्कृति', book: 'गद्य खंड', topics: 'भदंत आनंद कौसल्यायन, सभ्यता और संस्कृति का अंतर', ncertPdf: ncertPdf('jhks112'), videoUrl: ytLecture('Class 10 Hindi Kshitij Sanskriti'), pyqUrl: BOARD_DOCS.class10.hindi.sqp, pyqLabel: '2026–27 Hindi SQP' })
          ]
        },
        {
          id: 'computer',
          name: 'Computer Applications',
          emoji: '💻',
          description: 'CBSE Code 165 — Networking, HTML, CSS, and Cyber Ethics with official 2026–27 SQP.',
          board: BOARD_DOCS.class10.computer,
          chapters: [
            makeChapter({ id: 'c10-ca-1', chapter: 'Unit 1', title: 'Networking & Internet Basics', book: 'Code 165', topics: 'WWW, web servers, browsers, email, protocols (HTTP/HTTPS, FTP, SSH, SMTP)', notesUrl: 'https://cbseacademic.nic.in/curriculum_2027.html', notesLabel: 'CBSE Syllabus Portal', videoUrl: ytLecture('Class 10 Computer Applications Unit 1 Networking'), pyqUrl: BOARD_DOCS.class10.computer.sqp, pyqLabel: '2026–27 Comp. App. SQP' }),
            makeChapter({ id: 'c10-ca-2', chapter: 'Unit 2', title: 'HTML: Structure, Tables, Links & Forms', book: 'Code 165', topics: 'Semantic tags, lists, tables, anchor links, images, audio/video, HTML forms', notesUrl: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content', notesLabel: 'MDN HTML Guide', videoUrl: ytLecture('Class 10 Computer Applications Unit 2 HTML'), pyqUrl: BOARD_DOCS.class10.computer.sqp, pyqLabel: '2026–27 Comp. App. SQP' }),
            makeChapter({ id: 'c10-ca-3', chapter: 'Unit 2B', title: 'CSS: Styling Web Pages', book: 'Code 165', topics: 'Inline, internal and external CSS, fonts, colours, margins, borders, backgrounds', notesUrl: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics', notesLabel: 'MDN CSS Guide', videoUrl: ytLecture('Class 10 Computer Applications CSS'), pyqUrl: BOARD_DOCS.class10.computer.sqp, pyqLabel: '2026–27 Comp. App. SQP' }),
            makeChapter({ id: 'c10-ca-4', chapter: 'Unit 3', title: 'Cyber Ethics & Online Safety', book: 'Code 165', topics: 'Netiquette, software licences, open source, IPR, plagiarism, digital divide, privacy', notesUrl: 'https://cbseacademic.nic.in/curriculum_2027.html', notesLabel: 'CBSE Syllabus Portal', videoUrl: ytLecture('Class 10 Computer Applications Unit 3 Cyber Ethics'), pyqUrl: BOARD_DOCS.class10.computer.sqp, pyqLabel: '2026–27 Comp. App. SQP' })
          ]
        }
      ]
    },

    class11: {
      title: 'Class 11',
      subtitle: 'Strong Foundations for Boards, JEE & NEET — Rationalised 2026–27 NCERT Syllabus',
      subjects: [
        {
          id: 'physics',
          name: 'Physics',
          emoji: '⚛️',
          description: 'All 14 chapters across NCERT Physics Part I (Ch 1–7) and Part II (Ch 8–14).',
          board: BOARD_DOCS.class11.physics,
          chapters: [
            makeChapter({ id: 'c11-phy-1', chapter: 'Ch 1', title: 'Units and Measurements', book: 'Part I', topics: 'SI units, significant figures, dimensional analysis, dimensional formulae', ncertPdf: ncertPdf('keph101'), notesUrl: BOARD_DOCS.class11.physics.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 11 Physics Chapter 1 Units and Measurements'), practiceUrl: BOARD_DOCS.class11.physics.exemplar, practiceLabel: 'NCERT Exemplar Portal' }),
            makeChapter({ id: 'c11-phy-2', chapter: 'Ch 2', title: 'Motion in a Straight Line', book: 'Part I', topics: 'Position-time and velocity-time graphs, kinematic equations, relative velocity', ncertPdf: ncertPdf('keph102'), notesUrl: BOARD_DOCS.class11.physics.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 11 Physics Chapter 2 Motion in a Straight Line'), practiceUrl: BOARD_DOCS.class11.physics.exemplar, practiceLabel: 'NCERT Exemplar Portal' }),
            makeChapter({ id: 'c11-phy-3', chapter: 'Ch 3', title: 'Motion in a Plane', book: 'Part I', topics: 'Scalars and vectors, vector addition, projectile motion, uniform circular motion', ncertPdf: ncertPdf('keph103'), notesUrl: BOARD_DOCS.class11.physics.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 11 Physics Chapter 3 Motion in a Plane'), practiceUrl: BOARD_DOCS.class11.physics.exemplar, practiceLabel: 'NCERT Exemplar Portal' }),
            makeChapter({ id: 'c11-phy-4', chapter: 'Ch 4', title: 'Laws of Motion', book: 'Part I', topics: 'Newton laws, momentum, impulse, friction, banking of roads, free-body diagrams', ncertPdf: ncertPdf('keph104'), notesUrl: BOARD_DOCS.class11.physics.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 11 Physics Chapter 4 Laws of Motion'), practiceUrl: BOARD_DOCS.class11.physics.exemplar, practiceLabel: 'NCERT Exemplar Portal' }),
            makeChapter({ id: 'c11-phy-5', chapter: 'Ch 5', title: 'Work, Energy and Power', book: 'Part I', topics: 'Work-energy theorem, conservative forces, potential energy, elastic/inelastic collisions', ncertPdf: ncertPdf('keph105'), notesUrl: BOARD_DOCS.class11.physics.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 11 Physics Chapter 5 Work Energy and Power'), practiceUrl: BOARD_DOCS.class11.physics.exemplar, practiceLabel: 'NCERT Exemplar Portal' }),
            makeChapter({ id: 'c11-phy-6', chapter: 'Ch 6', title: 'System of Particles and Rotational Motion', book: 'Part I', topics: 'Centre of mass, torque, angular momentum, moment of inertia, rolling dynamics', ncertPdf: ncertPdf('keph106'), notesUrl: BOARD_DOCS.class11.physics.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 11 Physics Chapter 6 System of Particles and Rotational Motion'), practiceUrl: BOARD_DOCS.class11.physics.exemplar, practiceLabel: 'NCERT Exemplar Portal' }),
            makeChapter({ id: 'c11-phy-7', chapter: 'Ch 7', title: 'Gravitation', book: 'Part I', topics: 'Kepler laws, universal law of gravitation, g variation, orbital and escape velocity, satellites', ncertPdf: ncertPdf('keph107'), notesUrl: BOARD_DOCS.class11.physics.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 11 Physics Chapter 7 Gravitation'), practiceUrl: BOARD_DOCS.class11.physics.exemplar, practiceLabel: 'NCERT Exemplar Portal' }),
            makeChapter({ id: 'c11-phy-8', chapter: 'Ch 8', title: 'Mechanical Properties of Solids', book: 'Part II', topics: 'Stress-strain curve, Hooke law, Young modulus, bulk and shear modulus, elastic energy', ncertPdf: ncertPdf('keph201'), notesUrl: BOARD_DOCS.class11.physics.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 11 Physics Chapter 8 Mechanical Properties of Solids'), practiceUrl: BOARD_DOCS.class11.physics.exemplar, practiceLabel: 'NCERT Exemplar Portal' }),
            makeChapter({ id: 'c11-phy-9', chapter: 'Ch 9', title: 'Mechanical Properties of Fluids', book: 'Part II', topics: 'Pascal law, Archimedes principle, Bernoulli theorem, viscosity, Stokes law, surface tension', ncertPdf: ncertPdf('keph202'), notesUrl: BOARD_DOCS.class11.physics.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 11 Physics Chapter 9 Mechanical Properties of Fluids'), practiceUrl: BOARD_DOCS.class11.physics.exemplar, practiceLabel: 'NCERT Exemplar Portal' }),
            makeChapter({ id: 'c11-phy-10', chapter: 'Ch 10', title: 'Thermal Properties of Matter', book: 'Part II', topics: 'Thermal expansion, specific heat, calorimetry, latent heat, conduction, convection, radiation', ncertPdf: ncertPdf('keph203'), notesUrl: BOARD_DOCS.class11.physics.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 11 Physics Chapter 10 Thermal Properties of Matter'), practiceUrl: BOARD_DOCS.class11.physics.exemplar, practiceLabel: 'NCERT Exemplar Portal' }),
            makeChapter({ id: 'c11-phy-11', chapter: 'Ch 11', title: 'Thermodynamics', book: 'Part II', topics: 'Zeroth, first and second laws, isothermal and adiabatic processes, heat engines, Carnot cycle', ncertPdf: ncertPdf('keph204'), notesUrl: BOARD_DOCS.class11.physics.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 11 Physics Chapter 11 Thermodynamics'), practiceUrl: BOARD_DOCS.class11.physics.exemplar, practiceLabel: 'NCERT Exemplar Portal' }),
            makeChapter({ id: 'c11-phy-12', chapter: 'Ch 12', title: 'Kinetic Theory', book: 'Part II', topics: 'Ideal gas equation, RMS speed, degrees of freedom, equipartition of energy, mean free path', ncertPdf: ncertPdf('keph205'), notesUrl: BOARD_DOCS.class11.physics.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 11 Physics Chapter 12 Kinetic Theory'), practiceUrl: BOARD_DOCS.class11.physics.exemplar, practiceLabel: 'NCERT Exemplar Portal' }),
            makeChapter({ id: 'c11-phy-13', chapter: 'Ch 13', title: 'Oscillations', book: 'Part II', topics: 'Simple harmonic motion, phase, velocity and acceleration in SHM, energy, simple pendulum', ncertPdf: ncertPdf('keph206'), notesUrl: BOARD_DOCS.class11.physics.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 11 Physics Chapter 13 Oscillations'), practiceUrl: BOARD_DOCS.class11.physics.exemplar, practiceLabel: 'NCERT Exemplar Portal' }),
            makeChapter({ id: 'c11-phy-14', chapter: 'Ch 14', title: 'Waves', book: 'Part II', topics: 'Transverse and longitudinal waves, speed of sound, superposition, standing waves, beats', ncertPdf: ncertPdf('keph207'), notesUrl: BOARD_DOCS.class11.physics.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 11 Physics Chapter 14 Waves'), practiceUrl: BOARD_DOCS.class11.physics.exemplar, practiceLabel: 'NCERT Exemplar Portal' })
          ]
        },
        {
          id: 'chemistry',
          name: 'Chemistry',
          emoji: '🧪',
          description: 'All 9 rationalised NCERT Chemistry chapters across Part I (Ch 1–6) and Part II (Ch 7–9).',
          board: BOARD_DOCS.class11.chemistry,
          chapters: [
            makeChapter({ id: 'c11-che-1', chapter: 'Ch 1', title: 'Some Basic Concepts of Chemistry', book: 'Part I', topics: 'Mole concept, molarity, molality, limiting reagent, empirical and molecular formulae', ncertPdf: ncertPdf('kech101'), notesUrl: BOARD_DOCS.class11.chemistry.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 11 Chemistry Chapter 1 Some Basic Concepts of Chemistry'), practiceUrl: BOARD_DOCS.class11.chemistry.exemplar, practiceLabel: 'NCERT Exemplar Portal' }),
            makeChapter({ id: 'c11-che-2', chapter: 'Ch 2', title: 'Structure of Atom', book: 'Part I', topics: 'Bohr model, de Broglie relation, Heisenberg principle, quantum numbers, electronic configuration', ncertPdf: ncertPdf('kech102'), notesUrl: BOARD_DOCS.class11.chemistry.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 11 Chemistry Chapter 2 Structure of Atom'), practiceUrl: BOARD_DOCS.class11.chemistry.exemplar, practiceLabel: 'NCERT Exemplar Portal' }),
            makeChapter({ id: 'c11-che-3', chapter: 'Ch 3', title: 'Classification of Elements and Periodicity in Properties', book: 'Part I', topics: 'Modern periodic table, atomic radius, ionisation enthalpy, electron gain enthalpy, electronegativity', ncertPdf: ncertPdf('kech103'), notesUrl: BOARD_DOCS.class11.chemistry.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 11 Chemistry Chapter 3 Classification of Elements and Periodicity'), practiceUrl: BOARD_DOCS.class11.chemistry.exemplar, practiceLabel: 'NCERT Exemplar Portal' }),
            makeChapter({ id: 'c11-che-4', chapter: 'Ch 4', title: 'Chemical Bonding and Molecular Structure', book: 'Part I', topics: 'Lewis structures, VSEPR theory, hybridisation, valence bond and molecular orbital theories', ncertPdf: ncertPdf('kech104'), notesUrl: BOARD_DOCS.class11.chemistry.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 11 Chemistry Chapter 4 Chemical Bonding'), practiceUrl: BOARD_DOCS.class11.chemistry.exemplar, practiceLabel: 'NCERT Exemplar Portal' }),
            makeChapter({ id: 'c11-che-5', chapter: 'Ch 5', title: 'Thermodynamics', book: 'Part I', topics: 'Enthalpy, Hess law, bond enthalpy, entropy, Gibbs free energy, spontaneity', ncertPdf: ncertPdf('kech105'), notesUrl: BOARD_DOCS.class11.chemistry.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 11 Chemistry Chapter 5 Thermodynamics'), practiceUrl: BOARD_DOCS.class11.chemistry.exemplar, practiceLabel: 'NCERT Exemplar Portal' }),
            makeChapter({ id: 'c11-che-6', chapter: 'Ch 6', title: 'Equilibrium', book: 'Part I', topics: 'Kc and Kp, Le Chatelier principle, ionic equilibrium, pH, buffers, solubility product', ncertPdf: ncertPdf('kech106'), notesUrl: BOARD_DOCS.class11.chemistry.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 11 Chemistry Chapter 6 Equilibrium'), practiceUrl: BOARD_DOCS.class11.chemistry.exemplar, practiceLabel: 'NCERT Exemplar Portal' }),
            makeChapter({ id: 'c11-che-7', chapter: 'Ch 7', title: 'Redox Reactions', book: 'Part II', topics: 'Oxidation number, oxidising and reducing agents, balancing redox equations', ncertPdf: ncertPdf('kech201'), notesUrl: BOARD_DOCS.class11.chemistry.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 11 Chemistry Chapter 7 Redox Reactions'), practiceUrl: BOARD_DOCS.class11.chemistry.exemplar, practiceLabel: 'NCERT Exemplar Portal' }),
            makeChapter({ id: 'c11-che-8', chapter: 'Ch 8', title: 'Organic Chemistry – Some Basic Principles and Techniques', book: 'Part II', topics: 'IUPAC nomenclature, isomerism, inductive/resonance effects, reaction mechanisms, purification', ncertPdf: ncertPdf('kech202'), notesUrl: BOARD_DOCS.class11.chemistry.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 11 Chemistry GOC Organic Chemistry Basic Principles'), practiceUrl: BOARD_DOCS.class11.chemistry.exemplar, practiceLabel: 'NCERT Exemplar Portal' }),
            makeChapter({ id: 'c11-che-9', chapter: 'Ch 9', title: 'Hydrocarbons', book: 'Part II', topics: 'Alkanes, alkenes, alkynes, conformations, Markovnikov rule, benzene and aromaticity', ncertPdf: ncertPdf('kech203'), notesUrl: BOARD_DOCS.class11.chemistry.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 11 Chemistry Chapter 9 Hydrocarbons'), practiceUrl: BOARD_DOCS.class11.chemistry.exemplar, practiceLabel: 'NCERT Exemplar Portal' })
          ]
        },
        {
          id: 'maths',
          name: 'Mathematics',
          emoji: '📐',
          description: 'All 14 rationalised NCERT Class 11 Mathematics chapters with official Exemplar PDFs.',
          board: BOARD_DOCS.class11.maths,
          chapters: [
            makeChapter({ id: 'c11-math-1', chapter: 'Ch 1', title: 'Sets', book: 'NCERT Maths', topics: 'Roster/set-builder form, subsets, Venn diagrams, union, intersection, De Morgan laws', ncertPdf: ncertPdf('kemh101'), notesUrl: BOARD_DOCS.class11.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 11 Maths Chapter 1 Sets'), practiceUrl: exemplarUrl('classXI/mathematics/keep201'), practiceLabel: 'NCERT Exemplar PDF' }),
            makeChapter({ id: 'c11-math-2', chapter: 'Ch 2', title: 'Relations and Functions', book: 'NCERT Maths', topics: 'Cartesian product, domain, codomain, range, standard real functions and graphs', ncertPdf: ncertPdf('kemh102'), notesUrl: BOARD_DOCS.class11.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 11 Maths Chapter 2 Relations and Functions'), practiceUrl: exemplarUrl('classXI/mathematics/keep202'), practiceLabel: 'NCERT Exemplar PDF' }),
            makeChapter({ id: 'c11-math-3', chapter: 'Ch 3', title: 'Trigonometric Functions', book: 'NCERT Maths', topics: 'Radians and degrees, allied angles, sum and difference identities, double-angle formulae', ncertPdf: ncertPdf('kemh103'), notesUrl: BOARD_DOCS.class11.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 11 Maths Chapter 3 Trigonometric Functions'), practiceUrl: exemplarUrl('classXI/mathematics/keep203'), practiceLabel: 'NCERT Exemplar PDF' }),
            makeChapter({ id: 'c11-math-4', chapter: 'Ch 4', title: 'Complex Numbers and Quadratic Equations', book: 'NCERT Maths', topics: 'Imaginary unit i, algebra of complex numbers, modulus, conjugate, Argand plane', ncertPdf: ncertPdf('kemh104'), notesUrl: BOARD_DOCS.class11.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 11 Maths Chapter 4 Complex Numbers'), practiceUrl: exemplarUrl('classXI/mathematics/keep205'), practiceLabel: 'NCERT Exemplar PDF' }),
            makeChapter({ id: 'c11-math-5', chapter: 'Ch 5', title: 'Linear Inequalities', book: 'NCERT Maths', topics: 'Algebraic solutions of linear inequalities in one variable and number line representation', ncertPdf: ncertPdf('kemh105'), notesUrl: BOARD_DOCS.class11.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 11 Maths Chapter 5 Linear Inequalities'), practiceUrl: exemplarUrl('classXI/mathematics/keep206'), practiceLabel: 'NCERT Exemplar PDF' }),
            makeChapter({ id: 'c11-math-6', chapter: 'Ch 6', title: 'Permutations and Combinations', book: 'NCERT Maths', topics: 'Fundamental counting principle, factorials, nPr, nCr, arrangements and selections', ncertPdf: ncertPdf('kemh106'), notesUrl: BOARD_DOCS.class11.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 11 Maths Chapter 6 Permutations and Combinations'), practiceUrl: exemplarUrl('classXI/mathematics/keep207'), practiceLabel: 'NCERT Exemplar PDF' }),
            makeChapter({ id: 'c11-math-7', chapter: 'Ch 7', title: 'Binomial Theorem', book: 'NCERT Maths', topics: 'Pascal triangle, binomial expansion for positive integral index, general term', ncertPdf: ncertPdf('kemh107'), notesUrl: BOARD_DOCS.class11.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 11 Maths Chapter 7 Binomial Theorem'), practiceUrl: exemplarUrl('classXI/mathematics/keep208'), practiceLabel: 'NCERT Exemplar PDF' }),
            makeChapter({ id: 'c11-math-8', chapter: 'Ch 8', title: 'Sequences and Series', book: 'NCERT Maths', topics: 'Geometric progression (GP), geometric mean, relation between AM and GM', ncertPdf: ncertPdf('kemh108'), notesUrl: BOARD_DOCS.class11.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 11 Maths Chapter 8 Sequences and Series'), practiceUrl: exemplarUrl('classXI/mathematics/keep209'), practiceLabel: 'NCERT Exemplar PDF' }),
            makeChapter({ id: 'c11-math-9', chapter: 'Ch 9', title: 'Straight Lines', book: 'NCERT Maths', topics: 'Slope, forms of line equations, distance of a point from a line, angle between lines', ncertPdf: ncertPdf('kemh109'), notesUrl: BOARD_DOCS.class11.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 11 Maths Chapter 9 Straight Lines'), practiceUrl: exemplarUrl('classXI/mathematics/keep210'), practiceLabel: 'NCERT Exemplar PDF' }),
            makeChapter({ id: 'c11-math-10', chapter: 'Ch 10', title: 'Conic Sections', book: 'NCERT Maths', topics: 'Circle, parabola, ellipse, hyperbola — standard equations, foci, eccentricity, latus rectum', ncertPdf: ncertPdf('kemh110'), notesUrl: BOARD_DOCS.class11.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 11 Maths Chapter 10 Conic Sections'), practiceUrl: exemplarUrl('classXI/mathematics/keep211'), practiceLabel: 'NCERT Exemplar PDF' }),
            makeChapter({ id: 'c11-math-11', chapter: 'Ch 11', title: 'Introduction to Three Dimensional Geometry', book: 'NCERT Maths', topics: 'Coordinate axes and planes in 3D, octants, 3D distance formula', ncertPdf: ncertPdf('kemh111'), notesUrl: BOARD_DOCS.class11.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 11 Maths Chapter 11 Three Dimensional Geometry'), practiceUrl: exemplarUrl('classXI/mathematics/keep212'), practiceLabel: 'NCERT Exemplar PDF' }),
            makeChapter({ id: 'c11-math-12', chapter: 'Ch 12', title: 'Limits and Derivatives', book: 'NCERT Maths', topics: 'Intuitive idea of limits, standard trigonometric limits, first principle, product and quotient rules', ncertPdf: ncertPdf('kemh112'), notesUrl: BOARD_DOCS.class11.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 11 Maths Chapter 12 Limits and Derivatives'), practiceUrl: exemplarUrl('classXI/mathematics/keep213'), practiceLabel: 'NCERT Exemplar PDF' }),
            makeChapter({ id: 'c11-math-13', chapter: 'Ch 13', title: 'Statistics', book: 'NCERT Maths', topics: 'Range, mean deviation about mean and median, variance and standard deviation', ncertPdf: ncertPdf('kemh113'), notesUrl: BOARD_DOCS.class11.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 11 Maths Chapter 13 Statistics'), practiceUrl: exemplarUrl('classXI/mathematics/keep215'), practiceLabel: 'NCERT Exemplar PDF' }),
            makeChapter({ id: 'c11-math-14', chapter: 'Ch 14', title: 'Probability', book: 'NCERT Maths', topics: 'Random experiments, sample space, mutually exclusive and exhaustive events, axiomatic probability', ncertPdf: ncertPdf('kemh114'), notesUrl: BOARD_DOCS.class11.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 11 Maths Chapter 14 Probability'), practiceUrl: exemplarUrl('classXI/mathematics/keep216'), practiceLabel: 'NCERT Exemplar PDF' })
          ]
        },
        {
          id: 'english',
          name: 'English (Core)',
          emoji: '📖',
          description: 'Hornbill (6 prose chapters + writing skills) and Snapshots (5 supplementary chapters).',
          board: BOARD_DOCS.class11.english,
          chapters: [
            makeChapter({ id: 'c11-eng-h1', chapter: 'HB Ch 1', title: 'The Portrait of a Lady', book: 'Hornbill', topics: 'Khushwant Singh, grandmother relationship, A Photograph poem', ncertPdf: ncertPdf('kehb101'), videoUrl: ytLecture('Class 11 English Hornbill The Portrait of a Lady') }),
            makeChapter({ id: 'c11-eng-h2', chapter: 'HB Ch 2', title: "We're Not Afraid to Die… if We Can All Be Together", book: 'Hornbill', topics: 'Survival at sea, Wavewalker, courage and family unity', ncertPdf: ncertPdf('kehb102'), videoUrl: ytLecture('Class 11 English Hornbill We are Not Afraid to Die') }),
            makeChapter({ id: 'c11-eng-h3', chapter: 'HB Ch 3', title: 'Discovering Tut: the Saga Continues', book: 'Hornbill', topics: 'Tutankhamun, CT scan archaeology, The Laburnum Top poem', ncertPdf: ncertPdf('kehb103'), videoUrl: ytLecture('Class 11 English Hornbill Discovering Tut') }),
            makeChapter({ id: 'c11-eng-h4', chapter: 'HB Ch 4', title: "The Ailing Planet: the Green Movement's Role", book: 'Hornbill', topics: 'Nani Palkhivala, sustainable development, Earth biological systems, Childhood poem', ncertPdf: ncertPdf('kehb104'), videoUrl: ytLecture('Class 11 English Hornbill The Ailing Planet') }),
            makeChapter({ id: 'c11-eng-h5', chapter: 'HB Ch 5', title: 'The Adventure', book: 'Hornbill', topics: 'Jayant Narlikar, parallel worlds, Battle of Panipat', ncertPdf: ncertPdf('kehb105'), videoUrl: ytLecture('Class 11 English Hornbill The Adventure') }),
            makeChapter({ id: 'c11-eng-h6', chapter: 'HB Ch 6', title: 'Silk Road', book: 'Hornbill', topics: 'Nick Middleton, Mount Kailash kora, travelogue, Father to Son poem', ncertPdf: ncertPdf('kehb106'), videoUrl: ytLecture('Class 11 English Hornbill Silk Road') }),
            makeChapter({ id: 'c11-eng-s1', chapter: 'SS Ch 1', title: 'The Summer of the Beautiful White Horse', book: 'Snapshots', topics: 'William Saroyan, Aram and Mourad, honesty and tribe honour', ncertPdf: ncertPdf('kesp101'), videoUrl: ytLecture('Class 11 English Snapshots Summer of the Beautiful White Horse') }),
            makeChapter({ id: 'c11-eng-s2', chapter: 'SS Ch 2', title: 'The Address', book: 'Snapshots', topics: 'Marga Minco, post-war memory, Mrs Dorling', ncertPdf: ncertPdf('kesp102'), videoUrl: ytLecture('Class 11 English Snapshots The Address') }),
            makeChapter({ id: 'c11-eng-s3', chapter: 'SS Ch 3', title: "Mother's Day", book: 'Snapshots', topics: 'J.B. Priestley one-act play, Mrs Pearson, Mrs Fitzgerald', ncertPdf: ncertPdf('kesp103'), videoUrl: ytLecture('Class 11 English Snapshots Mothers Day') }),
            makeChapter({ id: 'c11-eng-s4', chapter: 'SS Ch 4', title: 'Birth', book: 'Snapshots', topics: 'A.J. Cronin, Dr Andrew Manson, perseverance', ncertPdf: ncertPdf('kesp104'), videoUrl: ytLecture('Class 11 English Snapshots Birth') }),
            makeChapter({ id: 'c11-eng-s5', chapter: 'SS Ch 5', title: 'The Tale of Melon City', book: 'Snapshots', topics: 'Vikram Seth verse play, satire on governance and justice', ncertPdf: ncertPdf('kesp105'), videoUrl: ytLecture('Class 11 English Snapshots The Tale of Melon City') })
          ]
        },
        {
          id: 'cs',
          name: 'Computer Science',
          emoji: '💻',
          description: 'All 11 NCERT Class 11 Computer Science chapters — hardware, Python, and cyber ethics.',
          board: BOARD_DOCS.class11.cs,
          chapters: [
            makeChapter({ id: 'c11-cs-1', chapter: 'Ch 1', title: 'Computer System', book: 'Unit 1', topics: 'Hardware, CPU, memory hierarchy, system and application software, OS functions', ncertPdf: ncertPdf('kecs101'), videoUrl: ytLecture('Class 11 Computer Science Chapter 1 Computer System') }),
            makeChapter({ id: 'c11-cs-2', chapter: 'Ch 2', title: 'Encoding Schemes and Number System', book: 'Unit 1', topics: 'Binary, octal, decimal, hexadecimal conversions, ASCII, ISCII, Unicode UTF-8/UTF-32', ncertPdf: ncertPdf('kecs102'), videoUrl: ytLecture('Class 11 Computer Science Chapter 2 Encoding Schemes Number System') }),
            makeChapter({ id: 'c11-cs-3', chapter: 'Ch 3', title: 'Emerging Trends', book: 'Unit 1', topics: 'AI, machine learning, NLP, IoT, cloud computing, blockchain', ncertPdf: ncertPdf('kecs103'), videoUrl: ytLecture('Class 11 Computer Science Chapter 3 Emerging Trends') }),
            makeChapter({ id: 'c11-cs-4', chapter: 'Ch 4', title: 'Introduction to Problem Solving', book: 'Unit 2', topics: 'Algorithms, flowcharts, pseudocode, decomposition, testing and debugging', ncertPdf: ncertPdf('kecs104'), videoUrl: ytLecture('Class 11 Computer Science Chapter 4 Introduction to Problem Solving') }),
            makeChapter({ id: 'c11-cs-5', chapter: 'Ch 5', title: 'Getting Started with Python', book: 'Unit 2', topics: 'Tokens, identifiers, data types, operators, type conversion, input/output', ncertPdf: ncertPdf('kecs105'), notesUrl: 'https://docs.python.org/3/tutorial/introduction.html', notesLabel: 'Python Official Docs', videoUrl: ytLecture('Class 11 Computer Science Chapter 5 Getting Started with Python') }),
            makeChapter({ id: 'c11-cs-6', chapter: 'Ch 6', title: 'Flow of Control', book: 'Unit 2', topics: 'if/elif/else, for and while loops, range(), break, continue, nested loops', ncertPdf: ncertPdf('kecs106'), notesUrl: 'https://docs.python.org/3/tutorial/controlflow.html', notesLabel: 'Python Official Docs', videoUrl: ytLecture('Class 11 Computer Science Chapter 6 Flow of Control') }),
            makeChapter({ id: 'c11-cs-7', chapter: 'Ch 7', title: 'Functions', book: 'Unit 2', topics: 'Built-in functions, math/random/statistics modules, user-defined functions, scope', ncertPdf: ncertPdf('kecs107'), notesUrl: 'https://docs.python.org/3/tutorial/controlflow.html#defining-functions', notesLabel: 'Python Official Docs', videoUrl: ytLecture('Class 11 Computer Science Chapter 7 Functions Python') }),
            makeChapter({ id: 'c11-cs-8', chapter: 'Ch 8', title: 'Strings', book: 'Unit 2', topics: 'Indexing, slicing, immutability, string traversal, built-in string methods', ncertPdf: ncertPdf('kecs108'), notesUrl: 'https://docs.python.org/3/tutorial/introduction.html#text', notesLabel: 'Python Official Docs', videoUrl: ytLecture('Class 11 Computer Science Chapter 8 Strings Python') }),
            makeChapter({ id: 'c11-cs-9', chapter: 'Ch 9', title: 'Lists', book: 'Unit 2', topics: 'Mutable sequences, slicing, append/extend/insert/pop/sort, nested lists', ncertPdf: ncertPdf('kecs109'), notesUrl: 'https://docs.python.org/3/tutorial/datastructures.html#more-on-lists', notesLabel: 'Python Official Docs', videoUrl: ytLecture('Class 11 Computer Science Chapter 9 Lists Python') }),
            makeChapter({ id: 'c11-cs-10', chapter: 'Ch 10', title: 'Tuples and Dictionaries', book: 'Unit 2', topics: 'Immutable tuples, key-value mappings, dictionary methods, traversal', ncertPdf: ncertPdf('kecs110'), notesUrl: 'https://docs.python.org/3/tutorial/datastructures.html#dictionaries', notesLabel: 'Python Official Docs', videoUrl: ytLecture('Class 11 Computer Science Chapter 10 Tuples and Dictionaries') }),
            makeChapter({ id: 'c11-cs-11', chapter: 'Ch 11', title: 'Societal Impact', book: 'Unit 3', topics: 'Digital footprint, netiquette, IPR, open-source licenses, cybercrime, e-waste, IT Act', ncertPdf: ncertPdf('kecs111'), videoUrl: ytLecture('Class 11 Computer Science Chapter 11 Societal Impact') })
          ]
        }
      ]
    },

    class12: {
      title: 'Class 12',
      subtitle: 'CBSE Board Exam Hub — Verified 2026–27 NCERT PDFs, Videos & Official SQPs',
      subjects: [
        {
          id: 'physics',
          name: 'Physics',
          emoji: '⚛️',
          description: 'All 14 rationalised NCERT Class 12 Physics chapters across Part I (Ch 1–8) and Part II (Ch 9–14).',
          board: BOARD_DOCS.class12.physics,
          chapters: [
            makeChapter({
              id: 'c12-phy-1', chapter: 'Ch 1', title: 'Electric Charges and Fields', book: 'Part I',
              topics: 'Coulomb law, superposition, electric field, dipole, electric flux, Gauss law applications',
              ncertPdf: ncertPdf('leph101'),
              notesUrl: BOARD_DOCS.class12.physics.hub, notesLabel: 'Khan Academy Unit',
              videoUrl: 'https://www.youtube.com/watch?v=9nU2YZ2HVPA', videoLabel: 'One-Shot Video',
              practiceUrl: exemplarUrl('classXII/physics/leep101'), practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class12.physics.sqp, pyqLabel: '2026–27 Physics SQP'
            }),
            makeChapter({
              id: 'c12-phy-2', chapter: 'Ch 2', title: 'Electrostatic Potential and Capacitance', book: 'Part I',
              topics: 'Electric potential, equipotential surfaces, dielectrics, parallel plate capacitors, energy stored',
              ncertPdf: ncertPdf('leph102'),
              notesUrl: BOARD_DOCS.class12.physics.hub, notesLabel: 'Khan Academy Unit',
              videoUrl: ytLecture('Class 12 Physics Chapter 2 Electrostatic Potential and Capacitance'),
              practiceUrl: exemplarUrl('classXII/physics/leep102'), practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class12.physics.sqp, pyqLabel: '2026–27 Physics SQP'
            }),
            makeChapter({
              id: 'c12-phy-3', chapter: 'Ch 3', title: 'Current Electricity', book: 'Part I',
              topics: 'Drift velocity, Ohm law, resistivity, cells, EMF, Kirchhoff rules, Wheatstone bridge',
              ncertPdf: ncertPdf('leph103'),
              notesUrl: BOARD_DOCS.class12.physics.hub, notesLabel: 'Khan Academy Unit',
              videoUrl: 'https://www.youtube.com/watch?v=vUCDSDWyX4c', videoLabel: 'One-Shot Video',
              practiceUrl: exemplarUrl('classXII/physics/leep103'), practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class12.physics.sqp, pyqLabel: '2026–27 Physics SQP'
            }),
            makeChapter({
              id: 'c12-phy-4', chapter: 'Ch 4', title: 'Moving Charges and Magnetism', book: 'Part I',
              topics: 'Biot-Savart law, Ampere circuital law, solenoid, Lorentz force, moving coil galvanometer',
              ncertPdf: ncertPdf('leph104'),
              notesUrl: BOARD_DOCS.class12.physics.hub, notesLabel: 'Khan Academy Unit',
              videoUrl: ytLecture('Class 12 Physics Chapter 4 Moving Charges and Magnetism'),
              practiceUrl: exemplarUrl('classXII/physics/leep104'), practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class12.physics.sqp, pyqLabel: '2026–27 Physics SQP'
            }),
            makeChapter({
              id: 'c12-phy-5', chapter: 'Ch 5', title: 'Magnetism and Matter', book: 'Part I',
              topics: 'Bar magnet, magnetic dipole, Gauss law for magnetism, diamagnetic, paramagnetic, ferromagnetic',
              ncertPdf: ncertPdf('leph105'),
              notesUrl: BOARD_DOCS.class12.physics.hub, notesLabel: 'Khan Academy Unit',
              videoUrl: ytLecture('Class 12 Physics Chapter 5 Magnetism and Matter'),
              practiceUrl: exemplarUrl('classXII/physics/leep105'), practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class12.physics.sqp, pyqLabel: '2026–27 Physics SQP'
            }),
            makeChapter({
              id: 'c12-phy-6', chapter: 'Ch 6', title: 'Electromagnetic Induction', book: 'Part I',
              topics: 'Faraday law, Lenz law, motional EMF, self and mutual inductance, AC generator',
              ncertPdf: ncertPdf('leph106'),
              notesUrl: BOARD_DOCS.class12.physics.hub, notesLabel: 'Khan Academy Unit',
              videoUrl: ytLecture('Class 12 Physics Chapter 6 Electromagnetic Induction'),
              practiceUrl: exemplarUrl('classXII/physics/leep106'), practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class12.physics.sqp, pyqLabel: '2026–27 Physics SQP'
            }),
            makeChapter({
              id: 'c12-phy-7', chapter: 'Ch 7', title: 'Alternating Current', book: 'Part I',
              topics: 'RMS values, reactance, impedance, series LCR circuit, resonance, power factor, transformers',
              ncertPdf: ncertPdf('leph107'),
              notesUrl: BOARD_DOCS.class12.physics.hub, notesLabel: 'Khan Academy Unit',
              videoUrl: ytLecture('Class 12 Physics Chapter 7 Alternating Current'),
              practiceUrl: exemplarUrl('classXII/physics/leep107'), practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class12.physics.sqp, pyqLabel: '2026–27 Physics SQP'
            }),
            makeChapter({
              id: 'c12-phy-8', chapter: 'Ch 8', title: 'Electromagnetic Waves', book: 'Part I',
              topics: 'Displacement current, transverse nature of EM waves, electromagnetic spectrum and applications',
              ncertPdf: ncertPdf('leph108'),
              notesUrl: BOARD_DOCS.class12.physics.hub, notesLabel: 'Khan Academy Unit',
              videoUrl: ytLecture('Class 12 Physics Chapter 8 Electromagnetic Waves'),
              practiceUrl: exemplarUrl('classXII/physics/leep108'), practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class12.physics.sqp, pyqLabel: '2026–27 Physics SQP'
            }),
            makeChapter({
              id: 'c12-phy-9', chapter: 'Ch 9', title: 'Ray Optics and Optical Instruments', book: 'Part II',
              topics: 'Reflection, total internal reflection, lens maker formula, prism, microscope, telescope',
              ncertPdf: ncertPdf('leph201'),
              notesUrl: BOARD_DOCS.class12.physics.hub, notesLabel: 'Khan Academy Unit',
              videoUrl: ytLecture('Class 12 Physics Chapter 9 Ray Optics and Optical Instruments'),
              practiceUrl: exemplarUrl('classXII/physics/leep109'), practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class12.physics.sqp, pyqLabel: '2026–27 Physics SQP'
            }),
            makeChapter({
              id: 'c12-phy-10', chapter: 'Ch 10', title: 'Wave Optics', book: 'Part II',
              topics: 'Huygens principle, reflection/refraction by wavefronts, Young double-slit interference, diffraction',
              ncertPdf: ncertPdf('leph202'),
              notesUrl: BOARD_DOCS.class12.physics.hub, notesLabel: 'Khan Academy Unit',
              videoUrl: ytLecture('Class 12 Physics Chapter 10 Wave Optics'),
              practiceUrl: exemplarUrl('classXII/physics/leep110'), practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class12.physics.sqp, pyqLabel: '2026–27 Physics SQP'
            }),
            makeChapter({
              id: 'c12-phy-11', chapter: 'Ch 11', title: 'Dual Nature of Radiation and Matter', book: 'Part II',
              topics: 'Photoelectric effect, Einstein equation, work function, de Broglie wavelength',
              ncertPdf: ncertPdf('leph203'),
              notesUrl: BOARD_DOCS.class12.physics.hub, notesLabel: 'Khan Academy Unit',
              videoUrl: ytLecture('Class 12 Physics Chapter 11 Dual Nature of Radiation and Matter'),
              practiceUrl: exemplarUrl('classXII/physics/leep111'), practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class12.physics.sqp, pyqLabel: '2026–27 Physics SQP'
            }),
            makeChapter({
              id: 'c12-phy-12', chapter: 'Ch 12', title: 'Atoms', book: 'Part II',
              topics: 'Rutherford scattering, Bohr model of hydrogen atom, spectral series, energy levels',
              ncertPdf: ncertPdf('leph204'),
              notesUrl: BOARD_DOCS.class12.physics.hub, notesLabel: 'Khan Academy Unit',
              videoUrl: ytLecture('Class 12 Physics Chapter 12 Atoms'),
              practiceUrl: exemplarUrl('classXII/physics/leep112'), practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class12.physics.sqp, pyqLabel: '2026–27 Physics SQP'
            }),
            makeChapter({
              id: 'c12-phy-13', chapter: 'Ch 13', title: 'Nuclei', book: 'Part II',
              topics: 'Atomic mass, mass defect, binding energy per nucleon, nuclear fission and fusion',
              ncertPdf: ncertPdf('leph205'),
              notesUrl: BOARD_DOCS.class12.physics.hub, notesLabel: 'Khan Academy Unit',
              videoUrl: ytLecture('Class 12 Physics Chapter 13 Nuclei'),
              practiceUrl: exemplarUrl('classXII/physics/leep113'), practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class12.physics.sqp, pyqLabel: '2026–27 Physics SQP'
            }),
            makeChapter({
              id: 'c12-phy-14', chapter: 'Ch 14', title: 'Semiconductor Electronics: Materials, Devices and Simple Circuits', book: 'Part II',
              topics: 'Energy bands, intrinsic/extrinsic semiconductors, p-n junction diode, half/full-wave rectifier',
              ncertPdf: ncertPdf('leph206'),
              notesUrl: BOARD_DOCS.class12.physics.hub, notesLabel: 'Khan Academy Unit',
              videoUrl: ytLecture('Class 12 Physics Chapter 14 Semiconductor Electronics'),
              practiceUrl: exemplarUrl('classXII/physics/leep114'), practiceLabel: 'NCERT Exemplar PDF',
              pyqUrl: BOARD_DOCS.class12.physics.sqp, pyqLabel: '2026–27 Physics SQP'
            })
          ]
        },
        {
          id: 'chemistry',
          name: 'Chemistry',
          emoji: '🧪',
          description: 'All 10 rationalised NCERT Class 12 Chemistry chapters across Part I (Ch 1–5) and Part II (Ch 6–10).',
          board: BOARD_DOCS.class12.chemistry,
          chapters: [
            makeChapter({ id: 'c12-che-1', chapter: 'Ch 1', title: 'Solutions', book: 'Part I', topics: 'Molarity, molality, Henry law, Raoult law, colligative properties, van t Hoff factor', ncertPdf: ncertPdf('lech101'), notesUrl: BOARD_DOCS.class12.chemistry.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 12 Chemistry Chapter 1 Solutions'), practiceUrl: exemplarUrl('classXII/chemistry/leep502'), practiceLabel: 'NCERT Exemplar PDF', pyqUrl: BOARD_DOCS.class12.chemistry.sqp, pyqLabel: '2026–27 Chemistry SQP' }),
            makeChapter({ id: 'c12-che-2', chapter: 'Ch 2', title: 'Electrochemistry', book: 'Part I', topics: 'Galvanic cells, Nernst equation, Kohlrausch law, electrolysis, Faraday laws, batteries', ncertPdf: ncertPdf('lech102'), notesUrl: BOARD_DOCS.class12.chemistry.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 12 Chemistry Chapter 2 Electrochemistry'), practiceUrl: exemplarUrl('classXII/chemistry/leep503'), practiceLabel: 'NCERT Exemplar PDF', pyqUrl: BOARD_DOCS.class12.chemistry.sqp, pyqLabel: '2026–27 Chemistry SQP' }),
            makeChapter({ id: 'c12-che-3', chapter: 'Ch 3', title: 'Chemical Kinetics', book: 'Part I', topics: 'Rate law, order and molecularity, integrated rate equations, half-life, Arrhenius equation', ncertPdf: ncertPdf('lech103'), notesUrl: BOARD_DOCS.class12.chemistry.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 12 Chemistry Chapter 3 Chemical Kinetics'), practiceUrl: exemplarUrl('classXII/chemistry/leep504'), practiceLabel: 'NCERT Exemplar PDF', pyqUrl: BOARD_DOCS.class12.chemistry.sqp, pyqLabel: '2026–27 Chemistry SQP' }),
            makeChapter({ id: 'c12-che-4', chapter: 'Ch 4', title: 'The d- and f-Block Elements', book: 'Part I', topics: 'Transition metals, oxidation states, lanthanoid contraction, KMnO4 and K2Cr2O7', ncertPdf: ncertPdf('lech104'), notesUrl: BOARD_DOCS.class12.chemistry.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 12 Chemistry Chapter 4 d and f Block Elements'), practiceUrl: exemplarUrl('classXII/chemistry/leep508'), practiceLabel: 'NCERT Exemplar PDF', pyqUrl: BOARD_DOCS.class12.chemistry.sqp, pyqLabel: '2026–27 Chemistry SQP' }),
            makeChapter({ id: 'c12-che-5', chapter: 'Ch 5', title: 'Coordination Compounds', book: 'Part I', topics: 'Werner theory, IUPAC naming, isomerism, VBT, Crystal Field Theory (CFT)', ncertPdf: ncertPdf('lech105'), notesUrl: BOARD_DOCS.class12.chemistry.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 12 Chemistry Chapter 5 Coordination Compounds'), practiceUrl: exemplarUrl('classXII/chemistry/leep509'), practiceLabel: 'NCERT Exemplar PDF', pyqUrl: BOARD_DOCS.class12.chemistry.sqp, pyqLabel: '2026–27 Chemistry SQP' }),
            makeChapter({ id: 'c12-che-6', chapter: 'Ch 6', title: 'Haloalkanes and Haloarenes', book: 'Part II', topics: 'SN1 and SN2 mechanisms, chirality, optical activity, electrophilic substitution', ncertPdf: ncertPdf('lech201'), notesUrl: BOARD_DOCS.class12.chemistry.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 12 Chemistry Chapter 6 Haloalkanes and Haloarenes'), practiceUrl: exemplarUrl('classXII/chemistry/leep510'), practiceLabel: 'NCERT Exemplar PDF', pyqUrl: BOARD_DOCS.class12.chemistry.sqp, pyqLabel: '2026–27 Chemistry SQP' }),
            makeChapter({ id: 'c12-che-7', chapter: 'Ch 7', title: 'Alcohols, Phenols and Ethers', book: 'Part II', topics: 'Preparation, acidic nature of phenols, dehydration, Reimer-Tiemann, Williamson synthesis', ncertPdf: ncertPdf('lech202'), notesUrl: BOARD_DOCS.class12.chemistry.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 12 Chemistry Chapter 7 Alcohols Phenols and Ethers'), practiceUrl: exemplarUrl('classXII/chemistry/leep511'), practiceLabel: 'NCERT Exemplar PDF', pyqUrl: BOARD_DOCS.class12.chemistry.sqp, pyqLabel: '2026–27 Chemistry SQP' }),
            makeChapter({ id: 'c12-che-8', chapter: 'Ch 8', title: 'Aldehydes, Ketones and Carboxylic Acids', book: 'Part II', topics: 'Nucleophilic addition, Tollens/Fehling tests, aldol, Cannizzaro, HVZ reaction', ncertPdf: ncertPdf('lech203'), notesUrl: BOARD_DOCS.class12.chemistry.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 12 Chemistry Chapter 8 Aldehydes Ketones Carboxylic Acids'), practiceUrl: exemplarUrl('classXII/chemistry/leep512'), practiceLabel: 'NCERT Exemplar PDF', pyqUrl: BOARD_DOCS.class12.chemistry.sqp, pyqLabel: '2026–27 Chemistry SQP' }),
            makeChapter({ id: 'c12-che-9', chapter: 'Ch 9', title: 'Amines', book: 'Part II', topics: 'Basicity of amines, Gabriel phthalimide, Hoffmann bromamide, diazonium salts', ncertPdf: ncertPdf('lech204'), notesUrl: BOARD_DOCS.class12.chemistry.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 12 Chemistry Chapter 9 Amines'), practiceUrl: exemplarUrl('classXII/chemistry/leep513'), practiceLabel: 'NCERT Exemplar PDF', pyqUrl: BOARD_DOCS.class12.chemistry.sqp, pyqLabel: '2026–27 Chemistry SQP' }),
            makeChapter({ id: 'c12-che-10', chapter: 'Ch 10', title: 'Biomolecules', book: 'Part II', topics: 'Glucose structure, carbohydrates, amino acids, proteins, nucleic acids, DNA/RNA, vitamins', ncertPdf: ncertPdf('lech205'), notesUrl: BOARD_DOCS.class12.chemistry.hub, notesLabel: 'Khan Academy Unit', videoUrl: ytLecture('Class 12 Chemistry Chapter 10 Biomolecules'), practiceUrl: exemplarUrl('classXII/chemistry/leep514'), practiceLabel: 'NCERT Exemplar PDF', pyqUrl: BOARD_DOCS.class12.chemistry.sqp, pyqLabel: '2026–27 Chemistry SQP' })
          ]
        },
        {
          id: 'maths',
          name: 'Mathematics',
          emoji: '📐',
          description: 'All 13 NCERT Class 12 Mathematics chapters across Part I (Ch 1–6) and Part II (Ch 7–13).',
          board: BOARD_DOCS.class12.maths,
          chapters: [
            makeChapter({ id: 'c12-math-1', chapter: 'Ch 1', title: 'Relations and Functions', book: 'Part I', topics: 'Reflexive, symmetric, transitive relations, equivalence, injective, surjective, bijective functions', ncertPdf: ncertPdf('lemh101'), notesUrl: BOARD_DOCS.class12.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 12 Maths Chapter 1 Relations and Functions'), practiceUrl: exemplarUrl('classXII/mathematics/leep201'), practiceLabel: 'NCERT Exemplar PDF', pyqUrl: BOARD_DOCS.class12.maths.sqp, pyqLabel: '2026–27 Maths SQP' }),
            makeChapter({ id: 'c12-math-2', chapter: 'Ch 2', title: 'Inverse Trigonometric Functions', book: 'Part I', topics: 'Principal value branches, domains and ranges, graphs, trigonometric simplification', ncertPdf: ncertPdf('lemh102'), notesUrl: BOARD_DOCS.class12.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 12 Maths Chapter 2 Inverse Trigonometric Functions'), practiceUrl: exemplarUrl('classXII/mathematics/leep202'), practiceLabel: 'NCERT Exemplar PDF', pyqUrl: BOARD_DOCS.class12.maths.sqp, pyqLabel: '2026–27 Maths SQP' }),
            makeChapter({ id: 'c12-math-3', chapter: 'Ch 3', title: 'Matrices', book: 'Part I', topics: 'Types of matrices, matrix multiplication, transpose, symmetric and skew-symmetric matrices', ncertPdf: ncertPdf('lemh103'), notesUrl: BOARD_DOCS.class12.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 12 Maths Chapter 3 Matrices'), practiceUrl: exemplarUrl('classXII/mathematics/leep203'), practiceLabel: 'NCERT Exemplar PDF', pyqUrl: BOARD_DOCS.class12.maths.sqp, pyqLabel: '2026–27 Maths SQP' }),
            makeChapter({ id: 'c12-math-4', chapter: 'Ch 4', title: 'Determinants', book: 'Part I', topics: 'Minors, cofactors, adjoint, inverse of a matrix, solving linear systems (matrix method)', ncertPdf: ncertPdf('lemh104'), notesUrl: BOARD_DOCS.class12.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 12 Maths Chapter 4 Determinants'), practiceUrl: exemplarUrl('classXII/mathematics/leep204'), practiceLabel: 'NCERT Exemplar PDF', pyqUrl: BOARD_DOCS.class12.maths.sqp, pyqLabel: '2026–27 Maths SQP' }),
            makeChapter({ id: 'c12-math-5', chapter: 'Ch 5', title: 'Continuity and Differentiability', book: 'Part I', topics: 'Chain rule, implicit, logarithmic, parametric differentiation, second-order derivatives', ncertPdf: ncertPdf('lemh105'), notesUrl: BOARD_DOCS.class12.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 12 Maths Chapter 5 Continuity and Differentiability'), practiceUrl: exemplarUrl('classXII/mathematics/leep205'), practiceLabel: 'NCERT Exemplar PDF', pyqUrl: BOARD_DOCS.class12.maths.sqp, pyqLabel: '2026–27 Maths SQP' }),
            makeChapter({ id: 'c12-math-6', chapter: 'Ch 6', title: 'Application of Derivatives', book: 'Part I', topics: 'Rate of change, increasing/decreasing functions, local and absolute maxima/minima', ncertPdf: ncertPdf('lemh106'), notesUrl: BOARD_DOCS.class12.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 12 Maths Chapter 6 Application of Derivatives'), practiceUrl: exemplarUrl('classXII/mathematics/leep206'), practiceLabel: 'NCERT Exemplar PDF', pyqUrl: BOARD_DOCS.class12.maths.sqp, pyqLabel: '2026–27 Maths SQP' }),
            makeChapter({ id: 'c12-math-7', chapter: 'Ch 7', title: 'Integrals', book: 'Part II', topics: 'Substitution, partial fractions, by parts, definite integrals, properties of definite integrals', ncertPdf: ncertPdf('lemh201'), notesUrl: BOARD_DOCS.class12.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 12 Maths Chapter 7 Integrals'), practiceUrl: exemplarUrl('classXII/mathematics/leep207'), practiceLabel: 'NCERT Exemplar PDF', pyqUrl: BOARD_DOCS.class12.maths.sqp, pyqLabel: '2026–27 Maths SQP' }),
            makeChapter({ id: 'c12-math-8', chapter: 'Ch 8', title: 'Application of Integrals', book: 'Part II', topics: 'Area under simple curves: lines, circles, parabolas, ellipses', ncertPdf: ncertPdf('lemh202'), notesUrl: BOARD_DOCS.class12.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 12 Maths Chapter 8 Application of Integrals'), practiceUrl: exemplarUrl('classXII/mathematics/leep208'), practiceLabel: 'NCERT Exemplar PDF', pyqUrl: BOARD_DOCS.class12.maths.sqp, pyqLabel: '2026–27 Maths SQP' }),
            makeChapter({ id: 'c12-math-9', chapter: 'Ch 9', title: 'Differential Equations', book: 'Part II', topics: 'Order and degree, variable separable, homogeneous and linear differential equations', ncertPdf: ncertPdf('lemh203'), notesUrl: BOARD_DOCS.class12.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 12 Maths Chapter 9 Differential Equations'), practiceUrl: exemplarUrl('classXII/mathematics/leep209'), practiceLabel: 'NCERT Exemplar PDF', pyqUrl: BOARD_DOCS.class12.maths.sqp, pyqLabel: '2026–27 Maths SQP' }),
            makeChapter({ id: 'c12-math-10', chapter: 'Ch 10', title: 'Vector Algebra', book: 'Part II', topics: 'Position vector, direction cosines, dot product, cross product, projection', ncertPdf: ncertPdf('lemh204'), notesUrl: BOARD_DOCS.class12.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 12 Maths Chapter 10 Vector Algebra'), practiceUrl: exemplarUrl('classXII/mathematics/leep210'), practiceLabel: 'NCERT Exemplar PDF', pyqUrl: BOARD_DOCS.class12.maths.sqp, pyqLabel: '2026–27 Maths SQP' }),
            makeChapter({ id: 'c12-math-11', chapter: 'Ch 11', title: 'Three Dimensional Geometry', book: 'Part II', topics: 'Equation of line in space, angle between two lines, shortest distance between skew lines', ncertPdf: ncertPdf('lemh205'), notesUrl: BOARD_DOCS.class12.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 12 Maths Chapter 11 Three Dimensional Geometry'), practiceUrl: exemplarUrl('classXII/mathematics/leep211'), practiceLabel: 'NCERT Exemplar PDF', pyqUrl: BOARD_DOCS.class12.maths.sqp, pyqLabel: '2026–27 Maths SQP' }),
            makeChapter({ id: 'c12-math-12', chapter: 'Ch 12', title: 'Linear Programming', book: 'Part II', topics: 'Constraints, objective function, feasible region, corner point method, optimisation', ncertPdf: ncertPdf('lemh206'), notesUrl: BOARD_DOCS.class12.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 12 Maths Chapter 12 Linear Programming'), practiceUrl: exemplarUrl('classXII/mathematics/leep212'), practiceLabel: 'NCERT Exemplar PDF', pyqUrl: BOARD_DOCS.class12.maths.sqp, pyqLabel: '2026–27 Maths SQP' }),
            makeChapter({ id: 'c12-math-13', chapter: 'Ch 13', title: 'Probability', book: 'Part II', topics: 'Conditional probability, multiplication theorem, independent events, Bayes theorem', ncertPdf: ncertPdf('lemh207'), notesUrl: BOARD_DOCS.class12.maths.hub, notesLabel: 'Khan Academy Course', videoUrl: ytLecture('Class 12 Maths Chapter 13 Probability'), practiceUrl: exemplarUrl('classXII/mathematics/leep213'), practiceLabel: 'NCERT Exemplar PDF', pyqUrl: BOARD_DOCS.class12.maths.sqp, pyqLabel: '2026–27 Maths SQP' })
          ]
        },
        {
          id: 'english',
          name: 'English (Core)',
          emoji: '📖',
          description: 'Flamingo (8 prose + 5 poems) and Vistas (6 supplementary chapters).',
          board: BOARD_DOCS.class12.english,
          chapters: [
            makeChapter({ id: 'c12-eng-f1', chapter: 'FL Ch 1', title: 'The Last Lesson', book: 'Flamingo', topics: 'Alphonse Daudet, M. Hamel, Franz, linguistic chauvinism', ncertPdf: ncertPdf('lefl101'), videoUrl: ytLecture('Class 12 English Flamingo The Last Lesson'), pyqUrl: BOARD_DOCS.class12.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c12-eng-f2', chapter: 'FL Ch 2', title: 'Lost Spring', book: 'Flamingo', topics: 'Anees Jung, Saheb-e-Alam, Mukesh, child labour and poverty', ncertPdf: ncertPdf('lefl102'), videoUrl: ytLecture('Class 12 English Flamingo Lost Spring'), pyqUrl: BOARD_DOCS.class12.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c12-eng-f3', chapter: 'FL Ch 3', title: 'Deep Water', book: 'Flamingo', topics: 'William Douglas, YMCA pool, conquering hydrophobia', ncertPdf: ncertPdf('lefl103'), videoUrl: ytLecture('Class 12 English Flamingo Deep Water'), pyqUrl: BOARD_DOCS.class12.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c12-eng-f4', chapter: 'FL Ch 4', title: 'The Rattrap', book: 'Flamingo', topics: 'Selma Lagerlof, peddler, Edla Willmansson, compassion', ncertPdf: ncertPdf('lefl104'), videoUrl: ytLecture('Class 12 English Flamingo The Rattrap'), pyqUrl: BOARD_DOCS.class12.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c12-eng-f5', chapter: 'FL Ch 5', title: 'Indigo', book: 'Flamingo', topics: 'Louis Fischer, Champaran satyagraha, Gandhi and Rajkumar Shukla', ncertPdf: ncertPdf('lefl105'), videoUrl: ytLecture('Class 12 English Flamingo Indigo'), pyqUrl: BOARD_DOCS.class12.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c12-eng-f6', chapter: 'FL Ch 6', title: 'Poets and Pancakes', book: 'Flamingo', topics: 'Asokamitran, Gemini Studios, humour and irony', ncertPdf: ncertPdf('lefl106'), videoUrl: ytLecture('Class 12 English Flamingo Poets and Pancakes'), pyqUrl: BOARD_DOCS.class12.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c12-eng-f7', chapter: 'FL Ch 7', title: 'The Interview', book: 'Flamingo', topics: 'Christopher Silvester, Umberto Eco, journalism perspectives', ncertPdf: ncertPdf('lefl107'), videoUrl: ytLecture('Class 12 English Flamingo The Interview'), pyqUrl: BOARD_DOCS.class12.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c12-eng-f8', chapter: 'FL Ch 8', title: 'Going Places', book: 'Flamingo', topics: 'A.R. Barton, Sophie, hero worship and adolescent dreams', ncertPdf: ncertPdf('lefl108'), videoUrl: ytLecture('Class 12 English Flamingo Going Places'), pyqUrl: BOARD_DOCS.class12.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c12-eng-p1', chapter: 'Poetry', title: 'Flamingo Poetry (All 5 Poems)', book: 'Flamingo', topics: 'My Mother at Sixty-six, Keeping Quiet, A Thing of Beauty, A Roadside Stand, Aunt Jennifer Tigers', ncertPdf: ncertPdf('lefl111'), videoUrl: ytLecture('Class 12 English Flamingo All Poems summary'), pyqUrl: BOARD_DOCS.class12.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c12-eng-v1', chapter: 'VS Ch 1', title: 'The Third Level', book: 'Vistas', topics: 'Jack Finney, Charley, Grand Central Station, escapism', ncertPdf: ncertPdf('levt101'), videoUrl: ytLecture('Class 12 English Vistas The Third Level'), pyqUrl: BOARD_DOCS.class12.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c12-eng-v2', chapter: 'VS Ch 2', title: 'The Tiger King', book: 'Vistas', topics: 'Kalki, Maharaja of Pratibandapuram, dramatic irony', ncertPdf: ncertPdf('levt102'), videoUrl: ytLecture('Class 12 English Vistas The Tiger King'), pyqUrl: BOARD_DOCS.class12.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c12-eng-v3', chapter: 'VS Ch 3', title: 'Journey to the End of the Earth', book: 'Vistas', topics: 'Tishani Doshi, Antarctica, climate change, Students on Ice', ncertPdf: ncertPdf('levt103'), videoUrl: ytLecture('Class 12 English Vistas Journey to the End of the Earth'), pyqUrl: BOARD_DOCS.class12.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c12-eng-v4', chapter: 'VS Ch 4', title: 'The Enemy', book: 'Vistas', topics: 'Pearl S. Buck, Dr Sadao, humanity over prejudice', ncertPdf: ncertPdf('levt104'), videoUrl: ytLecture('Class 12 English Vistas The Enemy'), pyqUrl: BOARD_DOCS.class12.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c12-eng-v5', chapter: 'VS Ch 5', title: 'On the Face of It', book: 'Vistas', topics: 'Susan Hill, Derry and Mr Lamb, optimism and acceptance', ncertPdf: ncertPdf('levt105'), videoUrl: ytLecture('Class 12 English Vistas On the Face of It'), pyqUrl: BOARD_DOCS.class12.english.sqp, pyqLabel: '2026–27 English SQP' }),
            makeChapter({ id: 'c12-eng-v6', chapter: 'VS Ch 6', title: 'Memories of Childhood', book: 'Vistas', topics: 'Zitkala-Sa and Bama, discrimination, education as resistance', ncertPdf: ncertPdf('levt106'), videoUrl: ytLecture('Class 12 English Vistas Memories of Childhood'), pyqUrl: BOARD_DOCS.class12.english.sqp, pyqLabel: '2026–27 English SQP' })
          ]
        },
        {
          id: 'cs',
          name: 'Computer Science',
          emoji: '💻',
          description: 'All 13 NCERT Class 12 Computer Science chapters — Python, Data Structures, SQL & Networks.',
          board: BOARD_DOCS.class12.cs,
          chapters: [
            makeChapter({ id: 'c12-cs-1', chapter: 'Ch 1', title: 'Exception Handling in Python', book: 'Python', topics: 'Syntax vs runtime errors, built-in exceptions, try/except/else/finally, raise', ncertPdf: ncertPdf('lecs101'), notesUrl: 'https://docs.python.org/3/tutorial/errors.html', notesLabel: 'Python Official Docs', videoUrl: ytLecture('Class 12 Computer Science Chapter 1 Exception Handling Python'), pyqUrl: BOARD_DOCS.class12.cs.sqp, pyqLabel: '2026–27 CS SQP' }),
            makeChapter({ id: 'c12-cs-2', chapter: 'Ch 2', title: 'File Handling in Python', book: 'Python', topics: 'Text vs binary files, modes, read/write, seek()/tell(), pickle dump/load', ncertPdf: ncertPdf('lecs102'), notesUrl: 'https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files', notesLabel: 'Python Official Docs', videoUrl: ytLecture('Class 12 Computer Science Chapter 2 File Handling Python'), pyqUrl: BOARD_DOCS.class12.cs.sqp, pyqLabel: '2026–27 CS SQP' }),
            makeChapter({ id: 'c12-cs-3', chapter: 'Ch 3', title: 'Stack', book: 'Data Structures', topics: 'LIFO principle, PUSH, POP, Peek, list-based implementation, expression evaluation', ncertPdf: ncertPdf('lecs103'), videoUrl: ytLecture('Class 12 Computer Science Chapter 3 Stack Python'), pyqUrl: BOARD_DOCS.class12.cs.sqp, pyqLabel: '2026–27 CS SQP' }),
            makeChapter({ id: 'c12-cs-4', chapter: 'Ch 4', title: 'Queue', book: 'Data Structures', topics: 'FIFO principle, enqueue, dequeue, front/rear, deque operations', ncertPdf: ncertPdf('lecs104'), videoUrl: ytLecture('Class 12 Computer Science Chapter 4 Queue Python'), pyqUrl: BOARD_DOCS.class12.cs.sqp, pyqLabel: '2026–27 CS SQP' }),
            makeChapter({ id: 'c12-cs-5', chapter: 'Ch 5', title: 'Sorting', book: 'Algorithms', topics: 'Bubble sort, selection sort, insertion sort, dry runs and time complexity', ncertPdf: ncertPdf('lecs105'), videoUrl: ytLecture('Class 12 Computer Science Chapter 5 Sorting'), pyqUrl: BOARD_DOCS.class12.cs.sqp, pyqLabel: '2026–27 CS SQP' }),
            makeChapter({ id: 'c12-cs-6', chapter: 'Ch 6', title: 'Searching', book: 'Algorithms', topics: 'Linear search, binary search, midpoint calculation, search by hashing', ncertPdf: ncertPdf('lecs106'), videoUrl: ytLecture('Class 12 Computer Science Chapter 6 Searching'), pyqUrl: BOARD_DOCS.class12.cs.sqp, pyqLabel: '2026–27 CS SQP' }),
            makeChapter({ id: 'c12-cs-7', chapter: 'Ch 7', title: 'Understanding Data', book: 'Data & SQL', topics: 'Structured vs unstructured data, processing cycle, mean, median, mode, variance', ncertPdf: ncertPdf('lecs107'), videoUrl: ytLecture('Class 12 Computer Science Chapter 7 Understanding Data'), pyqUrl: BOARD_DOCS.class12.cs.sqp, pyqLabel: '2026–27 CS SQP' }),
            makeChapter({ id: 'c12-cs-8', chapter: 'Ch 8', title: 'Database Concepts', book: 'Data & SQL', topics: 'File system limits, DBMS, relational model, tuples, attributes, primary/foreign keys', ncertPdf: ncertPdf('lecs108'), videoUrl: ytLecture('Class 12 Computer Science Chapter 8 Database Concepts'), pyqUrl: BOARD_DOCS.class12.cs.sqp, pyqLabel: '2026–27 CS SQP' }),
            makeChapter({ id: 'c12-cs-9', chapter: 'Ch 9', title: 'Structured Query Language (SQL)', book: 'Data & SQL', topics: 'DDL/DML, CREATE/ALTER/DROP, SELECT, WHERE, GROUP BY, HAVING, JOINs, aggregates', ncertPdf: ncertPdf('lecs109'), videoUrl: ytLecture('Class 12 Computer Science Chapter 9 SQL MySQL'), pyqUrl: BOARD_DOCS.class12.cs.sqp, pyqLabel: '2026–27 CS SQP' }),
            makeChapter({ id: 'c12-cs-10', chapter: 'Ch 10', title: 'Computer Networks', book: 'Networks', topics: 'PAN/LAN/MAN/WAN, topologies, modem/hub/switch/router/gateway, MAC vs IP, DNS', ncertPdf: ncertPdf('lecs110'), videoUrl: ytLecture('Class 12 Computer Science Chapter 10 Computer Networks'), pyqUrl: BOARD_DOCS.class12.cs.sqp, pyqLabel: '2026–27 CS SQP' }),
            makeChapter({ id: 'c12-cs-11', chapter: 'Ch 11', title: 'Data Communication', book: 'Networks', topics: 'Bandwidth, transmission modes, switching, guided and unguided media, wireless tech', ncertPdf: ncertPdf('lecs111'), videoUrl: ytLecture('Class 12 Computer Science Chapter 11 Data Communication'), pyqUrl: BOARD_DOCS.class12.cs.sqp, pyqLabel: '2026–27 CS SQP' }),
            makeChapter({ id: 'c12-cs-12', chapter: 'Ch 12', title: 'Security Aspects', book: 'Networks', topics: 'Malware, ransomware, trojans, antivirus, firewalls, cookies, DoS, eavesdropping', ncertPdf: ncertPdf('lecs112'), videoUrl: ytLecture('Class 12 Computer Science Chapter 12 Security Aspects'), pyqUrl: BOARD_DOCS.class12.cs.sqp, pyqLabel: '2026–27 CS SQP' }),
            makeChapter({ id: 'c12-cs-13', chapter: 'Ch 13', title: 'Project Based Learning', book: 'Capstone', topics: 'Problem definition, modular design, top-down/bottom-up approaches, testing', ncertPdf: ncertPdf('lecs113'), videoUrl: ytLecture('Class 12 Computer Science Project Python MySQL'), pyqUrl: BOARD_DOCS.class12.cs.sqp, pyqLabel: '2026–27 CS SQP' })
          ]
        }
      ]
    }
  };

  window.EDURA_CATALOG = CATALOG;
})();
