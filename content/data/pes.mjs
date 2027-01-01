// Símbolos, fórmulas e fontes dos capítulos de simuladores e de como fazer pesquisa.
const r = String.raw;
const y = (tex, u, n, d, e) => ({ tex, u, n, d, e });
const q = (tex, sym, note) => ({ tex, sym, note });

export const SYMBOLS = {
  pex: y('x', r`\mathrm{\AA}`, ['Posição', 'Position', 'Posición'], ['Onde o átomo está. São três números por átomo.', 'Where the atom is. Three numbers per atom.', 'Dónde está el átomo. Son tres números por átomo.'], ['É o que se guarda no arquivo da trajetória.', 'It is what gets saved in the trajectory file.', 'Es lo que se guarda en el archivo de la trayectoria.']),
  pev: y('v', r`\mathrm{\AA/fs}`, ['Velocidade', 'Velocity', 'Velocidad'], ['Quanto a posição muda por unidade de tempo.', 'How much the position changes per unit of time.', 'Cuánto cambia la posición por unidad de tiempo.'], ['A média de v² dá a temperatura.', 'The average of v² gives the temperature.', 'El promedio de v² da la temperatura.']),
  pef: y('f', r`\mathrm{eV/\AA}`, ['Força', 'Force', 'Fuerza'], ['Menos a inclinação da energia quando o átomo se move.', 'Minus the slope of the energy when the atom moves.', 'Menos la pendiente de la energía cuando el átomo se mueve.'], ['Vem do potencial. Se ele estiver errado, tudo o que vem depois também está.', 'It comes from the potential. If that is wrong, so is everything after it.', 'Viene del potencial. Si él está mal, todo lo que viene después también.']),
  pedt: y(r`\Delta t`, r`\mathrm{fs}`, ['Passo de tempo', 'Time step', 'Paso de tiempo'], ['Quanto tempo passa entre uma conta e a seguinte.', 'How much time passes between one calculation and the next.', 'Cuánto tiempo pasa entre una cuenta y la siguiente.'], ['O dobro do passo corta o trabalho pela metade e quadruplica o erro da energia. Grande demais, a simulação explode.', 'Twice the step halves the work and quadruples the energy error. Too large, and the simulation blows up.', 'El doble del paso reduce el trabajo a la mitad y cuadruplica el error de la energía. Demasiado grande, la simulación explota.']),
  peEf: y('E_f', r`\mathrm{eV/\acute atomo}`, ['Energia de formação', 'Formation energy', 'Energía de formación'], ['Quanto o composto ganha em relação aos elementos puros, por átomo.', 'How much the compound gains with respect to the pure elements, per atom.', 'Cuánto gana el compuesto respecto a los elementos puros, por átomo.'], ['Negativa: vale a pena juntar. Mas isso não basta para ser estável.', 'Negative: it pays to combine. But that is not enough to be stable.', 'Negativa: conviene juntar. Pero eso no basta para ser estable.']),
  peEt: y(r`E(\cdot)`, r`\mathrm{eV}`, ['Energia total calculada', 'Calculated total energy', 'Energía total calculada'], ['Do composto por fórmula, e de cada elemento por átomo, no seu cristal mais estável.', 'Of the compound per formula, and of each element per atom, in its most stable crystal.', 'Del compuesto por fórmula, y de cada elemento por átomo, en su cristal más estable.'], ['As três têm de vir do mesmo método e dos mesmos pseudopotenciais.', 'All three must come from the same method and the same pseudopotentials.', 'Las tres tienen que venir del mismo método y de los mismos pseudopotenciales.']),
  pexy: y('x,\\ y', '', ['Índices da fórmula', 'Formula indices', 'Índices de la fórmula'], ['Quantos átomos de A e de B há na fórmula.', 'How many atoms of A and of B there are in the formula.', 'Cuántos átomos de A y de B hay en la fórmula.'], ['Dividir por x + y permite comparar fórmulas diferentes.', 'Dividing by x + y allows different formulas to be compared.', 'Dividir entre x + y permite comparar fórmulas distintas.']),
  peS: y('S', '', ['Aceleração', 'Speed-up', 'Aceleración'], ['Quantas vezes mais rápido o cálculo fica.', 'How many times faster the calculation gets.', 'Cuántas veces más rápido va el cálculo.'], ['Nunca passa de 1/(1 − f), por maior que seja a máquina.', 'It never exceeds 1/(1 − f), however large the machine.', 'Nunca pasa de 1/(1 − f), por grande que sea la máquina.']),
  pefp: y('f', '', ['Fração que se divide', 'Fraction that can be split', 'Fracción que se divide'], ['A parte do tempo gasta em trabalho que dá para repartir.', 'The part of the time spent in work that can be shared out.', 'La parte del tiempo dedicada a trabajo que se puede repartir.'], ['Ir de 0,95 para 0,99 leva o teto de 20 para 100 vezes.', 'Going from 0.95 to 0.99 takes the ceiling from 20 to 100 times.', 'Pasar de 0,95 a 0,99 lleva el techo de 20 a 100 veces.']),
  pep: y('p', '', ['Número de processadores', 'Number of processors', 'Número de procesadores'], ['Quantos trabalham ao mesmo tempo.', 'How many work at the same time.', 'Cuántos trabajan a la vez.'], ['Muitos processadores conversam muito, e a conversa custa tempo.', 'Many processors talk a lot, and talking costs time.', 'Muchos procesadores conversan mucho, y la conversación cuesta tiempo.']),
  pesi: y(r`\sigma_i`, '', ['Erro de cada fonte', 'Error of each source', 'Error de cada fuente'], ['A incerteza que vem do corte, da malha, do vácuo, da estatística.', 'The uncertainty that comes from the cutoff, the mesh, the vacuum, the statistics.', 'La incertidumbre que viene del corte, de la malla, del vacío, de la estadística.'], ['O maior manda. Reduzir os pequenos quase não muda o total.', 'The largest rules. Reducing the small ones hardly changes the total.', 'El mayor manda. Reducir los pequeños casi no cambia el total.']),
  pest: y(r`\sigma`, '', ['Erro total', 'Total error', 'Error total'], ['A incerteza que acompanha o resultado.', 'The uncertainty that goes with the result.', 'La incertidumbre que acompaña al resultado.'], ['Diga no texto o que ela inclui. O erro do modelo vai separado.', 'Say in the text what it includes. The model error goes separately.', 'Di en el texto qué incluye. El error del modelo va aparte.']),
};

export const EQUATIONS = {
  verlet: q(r`\begin{gathered}x(t+\Delta t) = x(t) + v(t)\,\Delta t + \frac{f(t)}{2m}\,\Delta t^2 \\ v(t+\Delta t) = v(t) + \frac{f(t) + f(t+\Delta t)}{2m}\,\Delta t\end{gathered}`, ['pex', 'pev', 'pedt', 'pef', 'rvMa'], ['A forma chamada "velocity Verlet". Cada passo pede só um cálculo novo de forças.', 'The form called "velocity Verlet". Each step asks for only one new force calculation.', 'La forma llamada "velocity Verlet". Cada paso pide solo un cálculo nuevo de fuerzas.']),
  formation: q(r`E_f = \frac{E(A_xB_y) - x\,E(A) - y\,E(B)}{x+y}`, ['peEf', 'peEt', 'pexy'], ['A 0 K e sem pressão. A temperatura acrescenta vibrações e desordem.', 'At 0 K and without pressure. Temperature adds vibrations and disorder.', 'A 0 K y sin presión. La temperatura añade vibraciones y desorden.']),
  amdahl: q(r`S(p) = \frac{1}{(1-f) + f/p} \;\xrightarrow{\;p\to\infty\;}\; \frac{1}{1-f}`, ['peS', 'pep', 'pefp'], ['Para um problema de tamanho fixo, sem contar o tempo de conversa.', 'For a problem of fixed size, without counting the time spent talking.', 'Para un problema de tamaño fijo, sin contar el tiempo de conversación.']),
  'combine-err': q(r`\sigma = \sqrt{\sigma_1^2 + \sigma_2^2 + \sigma_3^2 + \cdots}`, ['pest', 'pesi'], ['Só para erros independentes, somados ao mesmo resultado. Erros que andam juntos somam direto.', 'Only for independent errors, added to the same result. Errors that go together add directly.', 'Solo para errores independientes, sumados al mismo resultado. Los errores que van juntos se suman directamente.']),
};

export const GLOSSARY = {};

const P = (a, t, j, yr, doi, read = 'abstract', url) => ({ a, t, j, y: yr, doi, ...(url ? { url } : {}), read });
const W = (a, t, yr, url, read = 'page') => ({ a, t, ...(yr ? { y: yr } : {}), url, read });
const ax = (n) => `https://arxiv.org/abs/${n}`;
export const REFS = {
  // programas de DFT
  abinit2020: P('X. Gonze et al.', 'The Abinit project: Impact, environment and recent developments', 'Computer Physics Communications 248, 107042', 2020, '10.1016/j.cpc.2019.107042', 'meta'),
  kresse1996: P('G. Kresse, J. Furthmüller', 'Efficient iterative schemes for ab initio total-energy calculations using a plane-wave basis set', 'Physical Review B 54, 11169–11186', 1996, '10.1103/PhysRevB.54.11169', 'meta'),
  gpaw2024: P('J. J. Mortensen et al.', 'GPAW: An open Python package for electronic structure calculations', 'The Journal of Chemical Physics 160, 092503', 2024, '10.1063/5.0182685', 'meta'),
  siesta2020: P('A. García et al.', 'Siesta: Recent developments and applications', 'The Journal of Chemical Physics 152, 204108', 2020, '10.1063/5.0005077', 'meta'),
  cp2k2020: P('T. D. Kühne et al.', 'CP2K: An electronic structure and molecular dynamics software package – Quickstep: Efficient and accurate electronic structure calculations', 'The Journal of Chemical Physics 152, 194103', 2020, '10.1063/5.0007045', 'meta'),
  wien2k2020: P('P. Blaha et al.', 'WIEN2k: An APW+lo program for calculating the properties of solids', 'The Journal of Chemical Physics 152, 074101', 2020, '10.1063/1.5143061', 'meta'),
  wikidft: W('Wikipedia', 'List of quantum chemistry and solid-state physics software', null, 'https://en.wikipedia.org/wiki/List_of_quantum_chemistry_and_solid-state_physics_software'),
  vasplic: W('VASP Software GmbH', 'VASP: licensing and registration', null, 'https://www.vasp.at/sign_in/registration_form/'),
  // programas de tight binding
  kwant2014: P('C. W. Groth, M. Wimmer, A. R. Akhmerov, X. Waintal', 'Kwant: a software package for quantum transport', 'New Journal of Physics 16, 063065', 2014, '10.1088/1367-2630/16/6/063065', 'meta'),
  wanniertools2018: P('Q. Wu et al.', 'WannierTools: An open-source software package for novel topological materials', 'Computer Physics Communications 224, 405–416', 2018, '10.1016/j.cpc.2017.09.033', 'meta'),
  kite2020: P('S. M. João et al.', 'KITE: high-performance accurate modelling of electronic structure and response functions of large molecules, disordered crystals and heterostructures', 'Royal Society Open Science 7, 191809', 2020, '10.1098/rsos.191809', 'meta'),
  dftbplus2020: P('B. Hourahine et al.', 'DFTB+, a software package for efficient approximate density functional theory based atomistic simulations', 'The Journal of Chemical Physics 152, 124101', 2020, '10.1063/1.5143190', 'meta'),
  gfn2: P('C. Bannwarth, S. Ehlert, S. Grimme', 'GFN2-xTB—An Accurate and Broadly Parametrized Self-Consistent Tight-Binding Quantum Chemical Method with Multipole Electrostatics and Density-Dependent Dispersion Contributions', 'Journal of Chemical Theory and Computation 15, 1652–1671', 2019, '10.1021/acs.jctc.8b01176', 'meta'),
  dftbweb: W('DFTB+ developers', 'DFTB+: Density Functional based Tight Binding (and more)', null, 'https://dftbplus.org/'),
  // dinâmica molecular
  rahman1964: P('A. Rahman', 'Correlations in the Motion of Atoms in Liquid Argon', 'Physical Review 136, A405–A411', 1964, '10.1103/PhysRev.136.A405'),
  verlet1967: P('L. Verlet', 'Computer "Experiments" on Classical Fluids. I. Thermodynamical Properties of Lennard-Jones Molecules', 'Physical Review 159, 98–103', 1967, '10.1103/PhysRev.159.98', 'meta'),
  stillinger1985: P('F. H. Stillinger, T. A. Weber', 'Computer simulation of local order in condensed phases of silicon', 'Physical Review B 31, 5262–5271', 1985, '10.1103/PhysRevB.31.5262', 'meta'),
  daw1984: P('M. S. Daw, M. I. Baskes', 'Embedded-atom method: Derivation and application to impurities, surfaces, and other defects in metals', 'Physical Review B 29, 6443–6453', 1984, '10.1103/PhysRevB.29.6443', 'meta'),
  behler2007: P('J. Behler, M. Parrinello', 'Generalized Neural-Network Representation of High-Dimensional Potential-Energy Surfaces', 'Physical Review Letters 98, 146401', 2007, '10.1103/PhysRevLett.98.146401', 'meta'),
  bussi2007: P('G. Bussi, D. Donadio, M. Parrinello', 'Canonical sampling through velocity rescaling', 'The Journal of Chemical Physics 126, 014101', 2007, '10.1063/1.2408420', 'meta'),
  bartok2010: P('A. P. Bartók, M. C. Payne, R. Kondor, G. Csányi', 'Gaussian Approximation Potentials: The Accuracy of Quantum Mechanics, without the Electrons', 'Physical Review Letters 104, 136403', 2010, '10.1103/PhysRevLett.104.136403', 'meta'),
  mace2023: W('I. Batatia et al.', 'A foundation model for atomistic materials chemistry', 2023, ax('2401.00096'), 'abstract'),
  matbench2023: W('J. Riebesell et al.', 'Matbench Discovery: A framework to evaluate machine learning crystal stability predictions', 2023, ax('2308.14920'), 'abstract'),
  lammps2022: P('A. P. Thompson et al.', 'LAMMPS – a flexible simulation tool for particle-based materials modeling at the atomic, meso, and continuum scales', 'Computer Physics Communications 271, 108171', 2022, '10.1016/j.cpc.2021.108171', 'meta'),
  lammpslic: W('LAMMPS developers', 'LAMMPS documentation: open-source license', null, 'https://docs.lammps.org/Intro_opensource.html'),
  ase2017: P('A. H. Larsen et al.', 'The atomic simulation environment—a Python library for working with atoms', 'Journal of Physics: Condensed Matter 29, 273002', 2017, '10.1088/1361-648X/aa680e', 'meta'),
  // bancos de dados
  cod2012: P('S. Gražulis et al.', 'Crystallography Open Database (COD): an open-access collection of crystal structures and platform for world-wide collaboration', 'Nucleic Acids Research 40, D420–D427', 2012, '10.1093/nar/gkr900', 'meta'),
  codweb: W('Crystallography Open Database', 'Crystallography Open Database', null, 'https://www.crystallography.net/cod/'),
  mp2013: P('A. Jain et al.', 'Commentary: The Materials Project: A materials genome approach to accelerating materials innovation', 'APL Materials 1, 011002', 2013, '10.1063/1.4812323', 'meta'),
  mpfaq: W('The Materials Project', 'Materials Project documentation: frequently asked questions', null, 'https://docs.materialsproject.org/frequently-asked-questions'),
  oqmd2015: P('S. Kirklin et al.', 'The Open Quantum Materials Database (OQMD): assessing the accuracy of DFT formation energies', 'npj Computational Materials 1, 15010', 2015, '10.1038/npjcompumats.2015.10', 'abstract'),
  vesta2011: P('K. Momma, F. Izumi', 'VESTA 3 for three-dimensional visualization of crystal, volumetric and morphology data', 'Journal of Applied Crystallography 44, 1272–1276', 2011, '10.1107/S0021889811038970', 'meta'),
  vestaweb: W('JP-Minerals', 'VESTA: Visualization for Electronic and STructural Analysis', null, 'https://jp-minerals.org/vesta/en/'),
  sun2016: P('W. Sun et al.', 'The thermodynamic scale of inorganic crystalline metastability', 'Science Advances 2, e1600225', 2016, '10.1126/sciadv.1600225', 'part'),
  gnome2023: P('A. Merchant et al.', 'Scaling deep learning for materials discovery', 'Nature 624, 80–85', 2023, '10.1038/s41586-023-06735-9'),
  cheetham2024: P('A. K. Cheetham, R. Seshadri', 'Artificial Intelligence Driving Materials Discovery? Perspective on the Article: Scaling Deep Learning for Materials Discovery', 'Chemistry of Materials 36, 3490–3495', 2024, '10.1021/acs.chemmater.4c00643'),
  pymatgen2013: P('S. P. Ong et al.', 'Python Materials Genomics (pymatgen): A robust, open-source python library for materials analysis', 'Computational Materials Science 68, 314–319', 2013, '10.1016/j.commatsci.2012.10.028', 'meta'),
  optimade2021: P('C. W. Andersen et al.', 'OPTIMADE, an API for exchanging materials data', 'Scientific Data 8, 217', 2021, '10.1038/s41597-021-00974-z', 'meta'),
  // clusters
  slurmquick: W('SchedMD', 'Slurm: Quick Start User Guide', null, 'https://slurm.schedmd.com/quickstart.html'),
  amdahl1967: P('G. M. Amdahl', 'Validity of the single processor approach to achieving large scale computing capabilities', 'AFIPS Spring Joint Computer Conference, 483', 1967, '10.1145/1465482.1465560', 'meta'),
  gustafson1988: P('J. L. Gustafson', "Reevaluating Amdahl's law", 'Communications of the ACM 31, 532–533', 1988, '10.1145/42411.42415', 'meta'),
  qepar: W('Quantum ESPRESSO Foundation', "Quantum ESPRESSO User's Guide: parallelization levels", null, 'https://www.quantum-espresso.org/Doc/user_guide/node20.html'),
  aiida2020: P('S. P. Huber et al.', 'AiiDA 1.0, a scalable computational infrastructure for automated reproducible workflows and data provenance', 'Scientific Data 7, 300', 2020, '10.1038/s41597-020-00638-4', 'meta'),
  cenapad: W('CENAPAD-SP, Unicamp', 'Centro Nacional de Processamento de Alto Desempenho em São Paulo', null, 'https://www.cenapad.unicamp.br/'),
  sdumont: W('LNCC', 'Supercomputador Santos Dumont: call for projects', null, 'https://sdumont.lncc.br/call.php?pg=call'),
  // pergunta, literatura, reprodutibilidade
  schwartz2008: P('M. A. Schwartz', 'The importance of stupidity in scientific research', 'Journal of Cell Science 121, 1771', 2008, '10.1242/jcs.033340', 'full'),
  alon2009: P('U. Alon', 'How To Choose a Good Scientific Problem', 'Molecular Cell 35, 726–728', 2009, '10.1016/j.molcel.2009.09.013', 'meta'),
  hamming1986: W('R. W. Hamming', 'You and Your Research', 1986, 'https://www.cs.virginia.edu/~robins/YouAndYourResearch.html'),
  openalex: W('OurResearch', 'About OpenAlex', null, 'https://openalex.org/about'),
  keshav2007: P('S. Keshav', 'How to read a paper', 'ACM SIGCOMM Computer Communication Review 37, 83–84', 2007, '10.1145/1273445.1273458', 'full'),
  greenberg2009: P('S. A. Greenberg', 'How citation distortions create unfounded authority: analysis of a citation network', 'BMJ 339, b2680', 2009, '10.1136/bmj.b2680', 'meta'),
  walters2023: P('W. H. Walters, E. I. Wilder', 'Fabrication and errors in the bibliographic citations generated by ChatGPT', 'Scientific Reports 13, 14045', 2023, '10.1038/s41598-023-41032-5'),
  baker2016: P('M. Baker', '1,500 scientists lift the lid on reproducibility', 'Nature 533, 452–454', 2016, '10.1038/533452a', 'meta'),
  sandve2013: P('G. K. Sandve, A. Nekrutenko, J. Taylor, E. Hovig', 'Ten Simple Rules for Reproducible Computational Research', 'PLoS Computational Biology 9, e1003285', 2013, '10.1371/journal.pcbi.1003285', 'meta'),
  wilson2017: P('G. Wilson et al.', 'Good enough practices in scientific computing', 'PLOS Computational Biology 13, e1005510', 2017, '10.1371/journal.pcbi.1005510'),
  wilkinson2016: P('M. D. Wilkinson et al.', 'The FAIR Guiding Principles for scientific data management and stewardship', 'Scientific Data 3, 160018', 2016, '10.1038/sdata.2016.18'),
  zenodo: W('Zenodo, CERN', 'Zenodo: general policies', null, 'https://about.zenodo.org/policies/'),
  // incerteza e figuras
  flyvbjerg1989: P('H. Flyvbjerg, H. G. Petersen', 'Error estimates on averages of correlated data', 'The Journal of Chemical Physics 91, 461–466', 1989, '10.1063/1.457480'),
  gum2008: W('JCGM', 'Evaluation of measurement data: Guide to the expression of uncertainty in measurement (JCGM 100:2008)', 2008, 'https://www.bipm.org/documents/20126/2071204/JCGM_100_2008_E.pdf', 'part'),
  klein2005: P('J. R. Klein, A. Roodman', 'Blind Analysis in Nuclear and Particle Physics', 'Annual Review of Nuclear and Particle Science 55, 141–163', 2005, '10.1146/annurev.nucl.55.090704.151521', 'meta'),
  crameri2020: P('F. Crameri, G. E. Shephard, P. J. Heron', 'The misuse of colour in science communication', 'Nature Communications 11, 5444', 2020, '10.1038/s41467-020-19160-7'),
  cleveland1984: P('W. S. Cleveland, R. McGill', 'Graphical Perception: Theory, Experimentation, and Application to the Development of Graphical Methods', 'Journal of the American Statistical Association 79, 531–554', 1984, '10.1080/01621459.1984.10478080', 'meta'),
  rougier2014: P('N. P. Rougier, M. Droettboom, P. E. Bourne', 'Ten Simple Rules for Better Figures', 'PLoS Computational Biology 10, e1003833', 2014, '10.1371/journal.pcbi.1003833', 'meta'),
  weissgerber2015: P('T. L. Weissgerber, N. M. Milic, S. J. Winham, V. D. Garovic', 'Beyond Bar and Line Graphs: Time for a New Data Presentation Paradigm', 'PLOS Biology 13, e1002128', 2015, '10.1371/journal.pbio.1002128'),
  machado2009: P('G. M. Machado, M. M. Oliveira, L. A. F. Fernandes', 'A Physiologically-based Model for Simulation of Color Vision Deficiency', 'IEEE Transactions on Visualization and Computer Graphics 15, 1291–1298', 2009, '10.1109/TVCG.2009.113', 'meta'),
  // escrever e publicar
  whitesides2004: P('G. M. Whitesides', "Whitesides' Group: Writing a Paper", 'Advanced Materials 16, 1375–1377', 2004, '10.1002/adma.200400767', 'meta'),
  mensh2017: P('B. Mensh, K. Kording', 'Ten simple rules for structuring papers', 'PLOS Computational Biology 13, e1005619', 2017, '10.1371/journal.pcbi.1005619', 'meta'),
  grudniewicz2019: P('A. Grudniewicz et al.', 'Predatory journals: no definition, no defence', 'Nature 576, 210–212', 2019, '10.1038/d41586-019-03759-y', 'meta'),
  piwowar2018: P('H. Piwowar et al.', 'The state of OA: a large-scale analysis of the prevalence and impact of Open Access articles', 'PeerJ 6, e4375', 2018, '10.7717/peerj.4375'),
  apsapc: W('American Physical Society', 'APS journals: article publication charges', 2026, 'https://journals.aps.org/authors/apcs'),
  capes2026: W('Pesquisa FAPESP', 'Capes amplia acordos com editoras e autores brasileiros poderão publicar sem custo em milhares de periódicos', 2026, 'https://revistapesquisa.fapesp.br/capes-amplia-acordos-com-editoras-e-autores-brasileiros-poderao-publicar-sem-custo-em-milhares-de-periodicos/'),
  thinkcheck: W('Think. Check. Submit.', 'Journals: use our checklist', null, 'https://thinkchecksubmit.org/journals/'),
  arxivendorse: W('arXiv', 'arXiv help: endorsement', null, 'https://info.arxiv.org/help/endorsement.html'),
  arxivlic: W('arXiv', 'arXiv help: license information', null, 'https://info.arxiv.org/help/license/index.html'),
  arxivwithdraw: W('arXiv', 'arXiv help: to withdraw an article', null, 'https://info.arxiv.org/help/withdraw.html'),
  joss: W('Journal of Open Source Software', 'JOSS documentation: submitting a paper', null, 'https://joss.readthedocs.io/en/latest/submitting.html'),
  dora: W('DORA', 'San Francisco Declaration on Research Assessment', 2012, 'https://sfdora.org/read/'),
  noble2017: P('W. S. Noble', 'Ten simple rules for writing a response to reviewers', 'PLOS Computational Biology 13, e1005730', 2017, '10.1371/journal.pcbi.1005730', 'meta'),
  brand2015: P('A. Brand, L. Allen, M. Altman, M. Hlava, J. Scott', 'Beyond authorship: attribution, contribution, collaboration, and credit', 'Learned Publishing 28, 151–155', 2015, '10.1087/20150211', 'meta'),
  icmje: W('International Committee of Medical Journal Editors', 'Defining the Role of Authors and Contributors', null, 'https://www.icmje.org/recommendations/browse/roles-and-responsibilities/defining-the-role-of-authors-and-contributors.html'),
  cope2023: W('Committee on Publication Ethics', 'COPE position: Authorship and AI tools', 2023, 'https://publicationethics.org/guidance/cope-position/authorship-and-ai-tools'),
  cnpq2026: W('CNPq', 'Portaria CNPq nº 2.664, de 6 de março de 2026', 2026, 'https://abmes.org.br/arquivos/legislacoes/Portaria-cnpq-2664-2026-03-06.pdf'),
  // projeto guiado
  sun2008: P('L. Sun, Q. Li, H. Ren, H. Su, Q. W. Shi, J. Yang', 'Strain effect on electronic structures of graphene nanoribbons: A first-principles study', 'The Journal of Chemical Physics 129, 074704', 2008, '10.1063/1.2958285', 'full', ax('cond-mat/0703795')),
  lu2010: P('Y. Lu, J. Guo', 'Band gap of strained graphene nanoribbons', 'Nano Research 3, 189–199', 2010, '10.1007/s12274-010-1022-4', 'abstract', ax('0912.2702')),
  pereira2009: P('V. M. Pereira, A. H. Castro Neto, N. M. R. Peres', 'Tight-binding approach to uniaxial strain in graphene', 'Physical Review B 80, 045401', 2009, '10.1103/PhysRevB.80.045401', 'abstract', ax('0811.4396')),
  vellotbstrain: W('F. I. L. Passos', 'Strain in semiconducting nanoribbons of opened C60: original study with VelloTB (not yet peer reviewed)', 2026, 'https://iagolirapasssos.github.io/vello-tb/strain/'),
};
