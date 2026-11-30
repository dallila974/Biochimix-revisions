export const phases = {
  investment: ['Phase 1 : Investissement', 'Phase 1: Investment'],
  payoff: ['Phase 2 : Rendement', 'Phase 2: Payoff'],
  fermentation: ['Produit de fermentation', 'Fermentation product'],
};

export const compounds = {
  glucose: ['Glucose', 'Glucose'],
  g6p: ['Glucose-6-phosphate (G6P)', 'Glucose 6-phosphate (G6P)'],
  f6p: ['Fructose-6-phosphate (F6P)', 'Fructose 6-phosphate (F6P)'],
  fbp: ['Fructose-1,6-bisphosphate (F1,6BP)', 'Fructose 1,6-bisphosphate (F1,6BP)'],
  dhap: ['Dihydroxyacétone phosphate (DHAP)', 'Dihydroxyacetone phosphate (DHAP)'],
  gap: ['Glycéraldéhyde-3-phosphate (GAP)', 'Glyceraldehyde 3-phosphate (GAP)'],
  bpg: ['1,3-bisphosphoglycérate (1,3-BPG)', '1,3-bisphosphoglycerate (1,3-BPG)'],
  pg3: ['3-phosphoglycérate (3-PG)', '3-phosphoglycerate (3-PG)'],
  pg2: ['2-phosphoglycérate (2-PG)', '2-phosphoglycerate (2-PG)'],
  pep: ['Phosphoénolpyruvate (PEP)', 'Phosphoenolpyruvate (PEP)'],
  pyruvate: ['Pyruvate', 'Pyruvate'],
  lactate: ['Lactate', 'Lactate'],
};

export const enzymes = {
  hex: ['Hexokinase (ou glucokinase dans le foie)', 'Hexokinase (or glucokinase in the liver)'],
  pgi: ['Phosphoglucose isomérase', 'Phosphoglucose isomerase'],
  pfk: ['Phosphofructokinase-1 (PFK-1)', 'Phosphofructokinase-1 (PFK-1)'],
  ald: ['Aldolase', 'Aldolase'],
  tpi: ['Triose phosphate isomérase', 'Triose phosphate isomerase'],
  gapdh: ['Glycéraldéhyde-3-phosphate déshydrogénase (GAPDH)', 'Glyceraldehyde 3-phosphate dehydrogenase (GAPDH)'],
  pgk: ['Phosphoglycérate kinase', 'Phosphoglycerate kinase'],
  pgm: ['Phosphoglycérate mutase', 'Phosphoglycerate mutase'],
  eno: ['Énolase', 'Enolase'],
  pk: ['Pyruvate kinase', 'Pyruvate kinase'],
  ldh: ['Lactate déshydrogénase (LDH)', 'Lactate dehydrogenase (LDH)'],
};

export const transfers = {
  none: { label: ['Aucun réactif ni produit annexe dans l’équation', 'No additional reactant or product in the equation'], left: [], right: [] },
  spend: { label: ['ATP → ADP', 'ATP → ADP'], left: ['ATP'], right: ['ADP'] },
  gain: { label: ['ADP → ATP', 'ADP → ATP'], left: ['ADP'], right: ['ATP'] },
  redox: { label: ['Pᵢ + NAD⁺ → NADH + H⁺', 'Pᵢ + NAD⁺ → NADH + H⁺'], left: ['Pᵢ', 'NAD⁺'], right: ['NADH', 'H⁺'] },
  water: { label: ['Libération de H₂O', 'H₂O released'], left: [], right: ['H₂O'] },
  ldh: { label: ['NADH + H⁺ → NAD⁺', 'NADH + H⁺ → NAD⁺'], left: ['NADH', 'H⁺'], right: ['NAD⁺'] },
};

export const steps = [
  { number: 1, name: ['Phosphorylation du glucose', 'Glucose phosphorylation'], substrate: 'glucose', product: 'g6p', enzyme: 'hex', transfer: 'spend', irreversible: true,
    note: ['Un phosphate de l’ATP est transféré au glucose. Le G6P reste dans la cellule et 1 ATP est consommé par glucose.', 'A phosphate is transferred from ATP to glucose. G6P stays in the cell and 1 ATP is consumed per glucose.'] },
  { number: 2, name: ['Isomérisation du G6P', 'G6P isomerization'], substrate: 'g6p', product: 'f6p', enzyme: 'pgi', transfer: 'none',
    note: ['Le G6P, un aldose, devient le F6P, un cétose. Le phosphate reste sur le carbone 6.', 'G6P, an aldose, becomes F6P, a ketose. The phosphate stays on carbon 6.'] },
  { number: 3, name: ['Seconde phosphorylation (étape clé)', 'Second phosphorylation (key step)'], substrate: 'f6p', product: 'fbp', enzyme: 'pfk', transfer: 'spend', irreversible: true,
    note: ['La PFK-1 ajoute un phosphate au carbone 1 et consomme le second ATP. Cette étape limitante engage le F6P dans la glycolyse. L’ATP élevé et le citrate inhibent la PFK-1 ; l’AMP et le fructose-2,6-bisphosphate l’activent.', 'PFK-1 adds a phosphate to carbon 1 and consumes the second ATP. This rate-limiting step commits F6P to glycolysis. High ATP and citrate inhibit PFK-1; AMP and fructose 2,6-bisphosphate activate it.'] },
  { number: 4, name: ['Clivage en trioses phosphates', 'Cleavage into triose phosphates'], substrate: 'fbp', product: 'dhap+gap', enzyme: 'ald', transfer: 'none',
    note: ['L’aldolase coupe un sucre à 6 carbones en deux trioses phosphates distincts (3 carbones chacun) : DHAP et GAP.', 'Aldolase splits a six-carbon sugar into two different triose phosphates (three carbons each): DHAP and GAP.'] },
  { number: 5, name: ['Interconversion des trioses', 'Triose interconversion'], substrate: 'dhap', product: 'gap', enzyme: 'tpi', transfer: 'none',
    note: ['Le DHAP est converti en GAP. Avec le GAP déjà formé à l’étape 4, on obtient 2 GAP par glucose pour la suite.', 'DHAP is converted to GAP. Together with the GAP already made in step 4, this yields 2 GAP per glucose for the next phase.'] },
  { number: 6, name: ['Oxydation et phosphorylation du GAP', 'GAP oxidation and phosphorylation'], substrate: 'gap', product: 'bpg', enzyme: 'gapdh', transfer: 'redox',
    note: ['La GAPDH oxyde l’aldéhyde et incorpore du phosphate inorganique (Pᵢ), sans dépenser d’ATP. Le NAD⁺ est réduit : 2 NADH par glucose.', 'GAPDH oxidizes the aldehyde and adds inorganic phosphate (Pᵢ), without using ATP. NAD⁺ is reduced, yielding 2 NADH per glucose.'] },
  { number: 7, name: ['Première phosphorylation au niveau du substrat', 'First substrate-level phosphorylation'], substrate: 'bpg', product: 'pg3', enzyme: 'pgk', transfer: 'gain',
    note: ['Le 1,3-BPG transfère son phosphate du carbone 1 à l’ADP. Cela forme 2 ATP par glucose et compense l’investissement.', '1,3-BPG transfers its phosphate from carbon 1 to ADP. This makes 2 ATP per glucose, recovering the investment.'] },
  { number: 8, name: ['Réarrangement du phosphoglycérate', 'Phosphoglycerate rearrangement'], substrate: 'pg3', product: 'pg2', enzyme: 'pgm', transfer: 'none',
    note: ['Le phosphate passe du carbone 3 au carbone 2. Il n’y a pas de production d’ATP ni de NADH.', 'The phosphate shifts from carbon 3 to carbon 2. Neither ATP nor NADH is produced.'] },
  { number: 9, name: ['Déshydratation', 'Dehydration'], substrate: 'pg2', product: 'pep', enzyme: 'eno', transfer: 'water',
    note: ['L’énolase retire une molécule d’eau par 2-PG et forme une double liaison. Le PEP obtenu possède un fort potentiel de transfert de phosphate.', 'Enolase removes one water molecule per 2-PG and forms a double bond. The resulting PEP has a high phosphoryl-transfer potential.'] },
  { number: 10, name: ['Formation du pyruvate', 'Pyruvate formation'], substrate: 'pep', product: 'pyruvate', enzyme: 'pk', transfer: 'gain', irreversible: true,
    note: ['Le PEP cède son phosphate à l’ADP. La formation de la forme cétonique du pyruvate favorise cette étape irréversible : 2 ATP par glucose.', 'PEP transfers its phosphate to ADP. Formation of the keto form of pyruvate drives this irreversible step, yielding 2 ATP per glucose.'] },
];

export const fermentation = {
  name: ['Fermentation lactique', 'Lactic fermentation'], substrate: 'pyruvate', product: 'lactate', enzyme: 'ldh', transfer: 'ldh',
  note: ['Le carbonyle du pyruvate est réduit en alcool, tandis que le NADH est oxydé en NAD⁺. Le NAD⁺ permet à la glycolyse de continuer.', 'The carbonyl group of pyruvate is reduced to an alcohol as NADH is oxidized to NAD⁺. NAD⁺ allows glycolysis to continue.'],
};

export const references = {
  glucose: [1, 'substrate'], g6p: [1, 'product'], f6p: [2, 'product'], fbp: [3, 'product'],
  dhap: [4, 'product'], gap: [6, 'substrate'], bpg: [6, 'product'], pg3: [7, 'product'],
  pg2: [8, 'product'], pep: [9, 'product'], pyruvate: [10, 'product'], lactate: [null, 'product'],
};

export const topics = {
  fate: {
    title: ['Devenir du pyruvate', 'Fate of pyruvate'],
    aerobic: ['Aérobiose · Dans la mitochondrie', 'Aerobic conditions · In mitochondria'],
    oxidation: ['Le complexe pyruvate déshydrogénase (PDH) convertit le pyruvate en acétyl-CoA :', 'The pyruvate dehydrogenase complex (PDH) converts pyruvate into acetyl-CoA:'],
    respiration: ['L’acétyl-CoA alimente le cycle de Krebs. Avec la chaîne respiratoire, l’oxydation complète d’un glucose donne environ 30 à 32 ATP, et non 30 à 32 ATP pour la glycolyse seule. L’O₂ est l’accepteur final d’électrons de la chaîne respiratoire.', 'Acetyl-CoA enters the citric acid cycle. With the respiratory chain, complete oxidation of one glucose yields about 30–32 ATP; glycolysis alone does not yield 30–32 ATP. O₂ is the final electron acceptor of the respiratory chain.'],
    anaerobic: ['Anaérobiose · Régénérer le NAD⁺', 'Anaerobic conditions · Regenerating NAD⁺'],
    animals: ['Chez les animaux, la fermentation lactique permet de régénérer le NAD⁺ lorsque l’oxydation mitochondriale ne suffit pas.', 'In animals, lactic fermentation regenerates NAD⁺ when mitochondrial oxidation cannot keep up.'],
    yeast: ['Chez les levures, le pyruvate libère du CO₂ en donnant de l’acétaldéhyde, ensuite réduit en éthanol avec régénération du NAD⁺.', 'In yeast, pyruvate releases CO₂ to form acetaldehyde, which is then reduced to ethanol, regenerating NAD⁺.'],
  },
  regulation: {
    title: ['Régulation : trois étapes irréversibles', 'Regulation: three irreversible steps'],
    hex: ['1. L’{sky:hexokinase} est inhibée par son produit, le G6P ; la {sky:glucokinase} hépatique n’est pas inhibée par le G6P.', '1. {sky:Hexokinase} is inhibited by its product G6P; liver {sky:glucokinase} is not inhibited by G6P.'],
    pfk: ['3. La {sky:PFK-1} engage la voie. {rose:ATP élevé} et {rose:citrate} freinent l’enzyme ; {mint:AMP} et {mint:fructose-2,6-bisphosphate} l’activent.', '3. {sky:PFK-1} commits the substrate to glycolysis. {rose:High ATP} and {rose:citrate} inhibit it; {mint:AMP} and {mint:fructose 2,6-bisphosphate} activate it.'],
    pk: ['10. Le {mint:fructose-1,6-bisphosphate} active certaines formes de {sky:pyruvate kinase}, dont celle du foie : un produit d’amont stimule la réaction d’aval.', '10. {mint:Fructose 1,6-bisphosphate} activates certain forms of {sky:pyruvate kinase}, including the liver form: an upstream product stimulates the downstream reaction.'],
  },
  connections: {
    title: ['Connexions métaboliques', 'Metabolic connections'],
    ppp: ['G6P → {lilac:voie des pentoses phosphates} : ribose-5-phosphate et NADPH.', 'G6P → {lilac:pentose phosphate pathway}: ribose 5-phosphate and NADPH.'],
    hexosamine: ['F6P → {lilac:voie des hexosamines} : UDP-GlcNAc.', 'F6P → {lilac:hexosamine pathway}: UDP-GlcNAc.'],
    lipids: ['DHAP → {solar:glycérol-3-phosphate} : précurseur des triglycérides et des phospholipides.', 'DHAP → {solar:glycerol 3-phosphate}: a precursor of triglycerides and phospholipids.'],
  },
  clinic: {
    title: ['Intérêt clinique', 'Clinical relevance'],
    lactate: ['Hypoxie ou ischémie : le {solar:lactate} peut s’accumuler. Dans le sepsis, le lactate sanguin est un marqueur non spécifique ; il ne suffit pas à en déterminer la cause.', 'Hypoxia or ischemia can lead to {solar:lactate} accumulation. In sepsis, blood lactate is a nonspecific marker and does not establish the cause on its own.'],
    warburg: ['{lilac:Effet Warburg} : de nombreuses cellules cancéreuses produisent beaucoup de {solar:lactate} même en présence d’oxygène. La TEP au ¹⁸F-FDG visualise la captation d’un analogue du glucose, qui peut aussi augmenter dans des tissus non cancéreux.', '{lilac:Warburg effect}: many cancer cells produce substantial {solar:lactate} even in the presence of oxygen. ¹⁸F-FDG PET images uptake of a glucose analogue, which can also increase in noncancerous tissue.'],
    deficiencies: ['Déficit en {sky:pyruvate kinase} : anémie hémolytique. Déficit en {sky:triose phosphate isomérase} : troubles neurologiques, souvent associés à une anémie hémolytique.', '{sky:Pyruvate kinase} deficiency causes hemolytic anemia. {sky:Triose phosphate isomerase} deficiency can cause neurological symptoms, often with hemolytic anemia.'],
    mody: ['Des variants inactivants de la {sky:glucokinase} (GCK) modifient la détection du glucose et sont à l’origine du diabète monogénique {lilac:GCK-MODY (MODY 2)}.', 'Inactivating {sky:glucokinase} (GCK) variants alter glucose sensing and cause {lilac:GCK-MODY (MODY 2)}, a monogenic form of diabetes.'],
  },
};

export const quiz = [
  { level: 0, question: ['Où se déroulent les dix étapes de la glycolyse ?', 'Where do all ten steps of glycolysis occur?'], options: [['Dans le cytosol', 'In the cytosol'], ['Dans la matrice mitochondriale', 'In the mitochondrial matrix'], ['Dans le noyau', 'In the nucleus']], explanation: ['La glycolyse se déroule dans le cytosol et ne consomme pas directement d’O₂.', 'Glycolysis occurs in the cytosol and does not directly consume O₂.'] },
  { level: 0, question: ['Combien d’ATP sont consommés pendant l’investissement, par glucose ?', 'How many ATP are used in the investment phase per glucose?'], options: [['2 ATP', '2 ATP'], ['1 ATP', '1 ATP'], ['4 ATP', '4 ATP']], explanation: ['L’hexokinase (ou la glucokinase) utilise un ATP à l’étape 1 et la PFK-1 en utilise un autre à l’étape 3.', 'Hexokinase (or glucokinase) uses one ATP in step 1 and PFK-1 uses another in step 3.'] },
  { level: 0, question: ['Quels sont les produits bruts de la phase de rendement, par glucose ?', 'What are the gross yields of the payoff phase per glucose?'], options: [['4 ATP et 2 NADH', '4 ATP and 2 NADH'], ['2 ATP et 2 NADH', '2 ATP and 2 NADH'], ['4 ATP et 0 NADH', '4 ATP and 0 NADH']], explanation: ['Deux GAP traversent les étapes 6 à 10. Chaque GAP fournit un NADH (étape 6) et deux ATP (étapes 7 et 10).', 'Two GAP molecules enter steps 6–10. Each GAP yields one NADH in step 6 and two ATP in steps 7 and 10.'] },
  { level: 0, question: ['Quel est le bilan net de la glycolyse pour un glucose ?', 'What is the net yield of glycolysis per glucose?'], options: [['2 ATP, 2 NADH et 2 pyruvates', '2 ATP, 2 NADH and 2 pyruvate molecules'], ['4 ATP, 2 NADH et 1 pyruvate', '4 ATP, 2 NADH and 1 pyruvate'], ['2 ATP, 2 NADPH et 2 lactates', '2 ATP, 2 NADPH and 2 lactate molecules']], explanation: ['4 ATP produits moins 2 consommés donnent 2 ATP nets, en plus de 2 NADH et de 2 pyruvates.', '4 ATP made minus 2 used gives 2 net ATP, along with 2 NADH and 2 pyruvate molecules.'] },
  { level: 1, question: ['Quelles enzymes catalysent les trois étapes irréversibles ?', 'Which enzymes catalyze the three irreversible steps?'], options: [['Hexokinase/glucokinase, PFK-1 et pyruvate kinase', 'Hexokinase/glucokinase, PFK-1 and pyruvate kinase'], ['Aldolase, GAPDH et énolase', 'Aldolase, GAPDH and enolase'], ['Hexokinase, phosphoglycérate kinase et mutase', 'Hexokinase, phosphoglycerate kinase and mutase']], explanation: ['Les étapes 1, 3 et 10 sont irréversibles dans les conditions cellulaires. L’étape 3, catalysée par la PFK-1, engage le substrat dans la voie.', 'Steps 1, 3 and 10 are irreversible under cellular conditions. Step 3, catalyzed by PFK-1, commits the substrate to the pathway.'] },
  { level: 1, question: ['Quels effecteurs stimulent la PFK-1 ?', 'Which effectors activate PFK-1?'], options: [['AMP et fructose-2,6-bisphosphate', 'AMP and fructose 2,6-bisphosphate'], ['ATP élevé et citrate', 'High ATP and citrate'], ['Citrate et fructose-1,6-bisphosphate', 'Citrate and fructose 1,6-bisphosphate']], explanation: ['L’AMP signale une faible charge énergétique. Le fructose-2,6-bisphosphate est un activateur allostérique, à ne pas confondre avec le produit fructose-1,6-bisphosphate.', 'AMP signals low energy status. Fructose 2,6-bisphosphate is an allosteric activator; it is not the product fructose 1,6-bisphosphate.'] },
  { level: 1, question: ['Quel couple freine la PFK-1 ?', 'Which pair inhibits PFK-1?'], options: [['ATP élevé et citrate', 'High ATP and citrate'], ['AMP et citrate', 'AMP and citrate'], ['AMP et fructose-2,6-bisphosphate', 'AMP and fructose 2,6-bisphosphate']], explanation: ['L’ATP est à la fois un substrat et, à concentration élevée, un inhibiteur allostérique. Le citrate renforce ce signal d’abondance énergétique.', 'ATP is a substrate and, at high concentrations, an allosteric inhibitor. Citrate reinforces this signal of energy abundance.'] },
  { level: 1, question: ['Quel produit de la PDH alimente directement le cycle de Krebs ?', 'Which PDH product directly enters the citric acid cycle?'], options: [['Acétyl-CoA', 'Acetyl-CoA'], ['Lactate', 'Lactate'], ['Éthanol', 'Ethanol']], explanation: ['Dans la mitochondrie, la PDH transforme le pyruvate en acétyl-CoA, avec libération de CO₂ et production de NADH.', 'In mitochondria, PDH converts pyruvate into acetyl-CoA, releasing CO₂ and making NADH.'] },
  { level: 1, question: ['Dans quel contexte obtient-on environ 30 à 32 ATP par glucose ?', 'When do cells yield about 30–32 ATP per glucose?'], options: [['Lors de l’oxydation aérobie complète', 'During complete aerobic oxidation'], ['Lors de la glycolyse seule', 'During glycolysis alone'], ['Lors de la fermentation alcoolique', 'During alcoholic fermentation']], explanation: ['Ce total inclut la glycolyse, la PDH, le cycle de Krebs et surtout la phosphorylation oxydative. Il varie notamment selon la navette utilisée pour le NADH cytosolique.', 'This total includes glycolysis, PDH, the citric acid cycle and especially oxidative phosphorylation. It varies in part with the shuttle used for cytosolic NADH.'] },
  { level: 1, question: ['Qu’ont en commun les fermentations lactique et alcoolique ?', 'What do lactic and alcoholic fermentation have in common?'], options: [['Elles régénèrent le NAD⁺ nécessaire à la glycolyse.', 'They regenerate the NAD⁺ needed for glycolysis.'], ['Elles forment toutes les deux du CO₂.', 'They both form CO₂.'], ['Elles ajoutent 2 ATP au gain net de la glycolyse.', 'They add 2 ATP to the net glycolytic yield.']], explanation: ['Chez les animaux, le pyruvate est réduit en lactate. Chez les levures, l’acétaldéhyde issu de la décarboxylation du pyruvate est réduit en éthanol. Les deux réductions oxydent le NADH en NAD⁺.', 'In animals, pyruvate is reduced to lactate. In yeast, acetaldehyde from pyruvate decarboxylation is reduced to ethanol. Both reductions oxidize NADH to NAD⁺.'] },
  { level: 2, question: ['En hypoxie, quelle transformation peut préserver le NAD⁺ cytosolique ?', 'During hypoxia, which reaction can preserve cytosolic NAD⁺?'], options: [['Pyruvate → lactate', 'Pyruvate → lactate'], ['Lactate → pyruvate', 'Lactate → pyruvate'], ['Glucose → G6P', 'Glucose → G6P']], explanation: ['La lactate déshydrogénase réduit le pyruvate en lactate et oxyde le NADH en NAD⁺. Le lactate peut donc s’accumuler.', 'Lactate dehydrogenase reduces pyruvate to lactate and oxidizes NADH to NAD⁺. Lactate can therefore accumulate.'] },
  { level: 2, question: ['Quel phénomène illustre l’effet Warburg ?', 'Which phenomenon illustrates the Warburg effect?'], options: [['Une forte production de lactate malgré la présence d’O₂', 'High lactate production despite the presence of O₂'], ['Une glycolyse obligatoirement limitée aux tissus sans O₂', 'Glycolysis occurring only in tissues without O₂'], ['L’arrêt complet de la glycolyse dans toutes les tumeurs', 'Glycolysis fully stopping in all tumors']], explanation: topics.clinic.warburg },
  { level: 2, question: ['Quelle conséquence est associée au déficit en pyruvate kinase ?', 'What is associated with pyruvate kinase deficiency?'], options: [['Anémie hémolytique', 'Hemolytic anemia'], ['Diabète MODY 2', 'MODY 2 diabetes'], ['Absence de production de CO₂ dans toutes les cellules', 'No CO₂ production in any cell']], explanation: ['Les globules rouges dépendent de la glycolyse pour leur ATP. Le déficit en pyruvate kinase fragilise ces cellules et favorise leur destruction.', 'Red blood cells depend on glycolysis for ATP. Pyruvate kinase deficiency makes them more fragile and prone to destruction.'] },
  { level: 2, question: ['Quelle enzyme est en cause dans le GCK-MODY (MODY 2) ?', 'Which enzyme is affected in GCK-MODY (MODY 2)?'], options: [['Glucokinase', 'Glucokinase'], ['Phosphofructokinase-1', 'Phosphofructokinase-1'], ['Triose phosphate isomérase', 'Triose phosphate isomerase']], explanation: topics.clinic.mody },
  { level: 2, question: ['Quelle enzyme est associée à un déficit pouvant causer une anémie hémolytique et des troubles neurologiques ?', 'Deficiency of which enzyme can cause hemolytic anemia and neurological symptoms?'], options: [enzymes.tpi, enzymes.pfk, enzymes.ldh], explanation: topics.clinic.deficiencies },
];
