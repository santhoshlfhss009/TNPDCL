window.DEEP=window.DEEP||{};
(function(D){
function S(he,ht,en,ta,eq){var o={h:[he,ht],en:en,ta:ta};if(eq)o.eq=eq;return o}
D['5-1']=[
S('How a DC generator makes voltage','DC ஜெனரேட்டர் மின்னழுத்தம் உருவாக்குவது',
 'Rotating armature conductors cut the field flux and, by Faraday’s law, an EMF is induced. The commutator and brushes convert the alternating EMF in the coils into a unidirectional output. <b>E = (PΦZN)/(60A)</b> volts, where P = poles, Φ = flux per pole (Wb), Z = total conductors, N = speed (rpm), and A = parallel paths (A = P for lap winding, A = 2 for wave). Parts: yoke, pole core and shoe, field winding, armature core, armature winding, commutator, brushes.',
 'சுழலும் ஆர்மேச்சர் கடத்திகள் காந்தப் பாயத்தை வெட்டும்போது ஃபாரடே விதிப்படி மின்னியக்கு விசை தூண்டப்படும். கம்யூட்டேட்டரும் தூரிகைகளும் சுருள்களின் மாறுதிசை மின்னியக்கு விசையை ஒரு திசை வெளியீடாக மாற்றும். <b>E = (PΦZN)/(60A)</b> வோல்ட்; P = துருவங்கள், Φ = ஒரு துருவப் பாயம் (Wb), Z = மொத்தக் கடத்திகள், N = வேகம் (rpm), A = இணை வழிகள் (லேப் சுற்றில் A = P, அலைச் சுற்றில் A = 2). பாகங்கள்: யோக், துருவ மையம், புலச் சுருள், ஆர்மேச்சர், கம்யூட்டேட்டர், தூரிகைகள்.',
 ['E = PΦZN / 60A']),
S('Excitation types','தூண்டல் வகைகள்',
 'A <b>separately excited</b> machine has an independent field supply. In a <b>shunt</b> machine the field is in parallel with the armature; in a <b>series</b> machine it is in series; a <b>compound</b> machine has both (cumulative or differential). Terminal voltage V = E − I_a R_a for a generator and V = E + I_a R_a for a motor. Shunt generators must build up voltage from residual magnetism, and need the field resistance to be below the critical value.',
 '<b>தனித்தூண்டல்</b> இயந்திரத்தில் புலத்துக்கு தனி மின்வழங்கல். <b>ஷன்ட்</b> இயந்திரத்தில் புலம் ஆர்மேச்சருடன் பக்க இணைப்பு; <b>சீரிஸ்</b> இயந்திரத்தில் தொடர் இணைப்பு; <b>கூட்டு</b> இயந்திரத்தில் இரண்டும் (கூடும்/கழிக்கும்). முனை மின்னழுத்தம் ஜெனரேட்டரில் V = E − I_aR_a; மோட்டாரில் V = E + I_aR_a. ஷன்ட் ஜெனரேட்டர் எஞ்சிய காந்தத்தில் இருந்து மின்னழுத்தம் உருவாக்கும்; புலத் தடை நெருக்கடி மதிப்பைவிடக் குறைவாக வேண்டும்.',
 ['Generator: V = E − I_aR_a','Motor: V = E + I_aR_a'])
];
D['5-2']=[
S('Armature reaction','ஆர்மேச்சர் வினை',
 'The armature current itself produces flux that distorts and weakens the main field. This is <b>armature reaction</b>. It shifts the magnetic neutral axis (MNA) in the direction of rotation for a generator, causes sparking at the brushes, and reduces the flux a little (demagnetising effect). Remedies: brushes shifted to the new MNA, <b>interpoles</b> (commutating poles, polarity same as the next main pole in a generator) and <b>compensating windings</b> in the pole faces for heavy machines.',
 'ஆர்மேச்சர் மின்னோட்டமே ஒரு பாயத்தை உருவாக்கி முதன்மைப் புலத்தை சிதைத்து வலுக்குறைக்கும்; இதுவே <b>ஆர்மேச்சர் வினை</b>. ஜெனரேட்டரில் இது காந்த நடுநிலை அச்சை சுழல் திசையில் நகர்த்தும், தூரிகையில் தீப்பொறி உண்டாக்கும், பாயத்தைச் சிறிது குறைக்கும். தீர்வுகள்: தூரிகையை புதிய நடுநிலைக்கு நகர்த்தல், <b>இடைத்துருவங்கள் (interpoles)</b> (ஜெனரேட்டரில் அடுத்த முதன்மைத் துருவ முனைமை), பெரிய இயந்திரத்தில் துருவ முகத்தில் <b>ஈடுசெய் சுருள்கள்</b>.')
];
D['5-3']=[
S('DC motor torque and speed','DC மோட்டார் முறுக்கு, வேகம்',
 'Torque <b>T = (PZΦ/2πA) I_a = k Φ I_a</b>. Back EMF E_b = V − I_aR_a, and speed <b>N ∝ E_b/Φ</b>. A shunt motor has nearly constant speed. A <b>series motor</b> has high starting torque (T ∝ I_a²) and a speed that rises dangerously at no load, so it must never be started without load. A compound motor lies between. Speed control: <b>armature voltage control</b> (below base speed), <b>field control</b> (above base speed) and Ward-Leonard.',
 'முறுக்கு <b>T = (PZΦ/2πA) I_a = kΦI_a</b>. பின் மின்னியக்கு விசை E_b = V − I_aR_a; வேகம் <b>N ∝ E_b/Φ</b>. ஷன்ட் மோட்டார் ஏறக்குறைய நிலையான வேகம். <b>சீரிஸ் மோட்டார்</b> தொடக்க முறுக்கு அதிகம் (T ∝ I_a²); சுமையின்றி வேகம் ஆபத்தாக உயரும், எனவே சுமையின்றி தொடங்கக்கூடாது. கூட்டு மோட்டார் இடையில். வேகக் கட்டுப்பாடு: <b>ஆர்மேச்சர் மின்னழுத்தம்</b> (அடிப்படை வேகத்துக்குக் கீழ்), <b>புலக் கட்டுப்பாடு</b> (மேல்), வார்ட்-லியோனார்டு.',
 ['T = kΦI_a','N ∝ (V − I_aR_a)/Φ']),
S('Starting','தொடக்கம்',
 'At start the speed is zero, so E_b = 0 and I_a = V/R_a can be 20–30 times rated. A <b>starter</b> inserts external resistance. A <b>3-point starter</b> has the field in series with the no-volt coil (hold-on coil) to protect against loss of supply; a <b>4-point starter</b> keeps that coil independent of the field resistance, which is better when the field is weakened.',
 'தொடக்கத்தில் வேகம் பூஜ்யம்; E_b = 0; I_a = V/R_a மதிப்பிட்டதைவிட 20–30 மடங்கு ஆகும். <b>ஸ்டார்ட்டர்</b> புறத் தடையைச் சேர்க்கும். <b>3-புள்ளி ஸ்டார்ட்டர்</b>ல் புலம் no-volt சுருளுடன் தொடர்; மின்தடைபட்டால் பாதுகாக்கும். <b>4-புள்ளி</b> ஸ்டார்ட்டரில் அந்தச் சுருள் புலத் தடையைச் சாராது; புலத்தை வலுக்குறைக்கும்போது சிறந்தது.')
];
D['5-4']=[
S('Losses, efficiency and Swinburne test','இழப்புகள், திறன், ஸ்வின்பர்ன் சோதனை',
 'Losses: <b>copper</b> (armature I_a²R_a, field), <b>iron</b> (hysteresis and eddy), <b>mechanical</b> (friction, windage) and stray. Efficiency η = output/input. <b>Maximum efficiency</b> occurs when variable loss = constant loss (I_a²R_a = W_c). The <b>Swinburne test</b> is a no-load test on a shunt machine to find constant losses; efficiency is then computed for any load without loading the machine, but it cannot be used for series machines. The <b>Hopkinson (regenerative) test</b> uses two identical machines coupled together for full-load heat-run tests.',
 'இழப்புகள்: <b>செம்பு</b> (ஆர்மேச்சர் I_a²R_a, புலம்), <b>இரும்பு</b> (ஹிஸ்டெரிசிஸ், சுழல் மின்னோட்டம்), <b>இயந்திரவியல்</b> (உராய்வு, காற்று), தற்செயல். திறன் η = வெளியீடு/உள்ளீடு. <b>அதிகபட்ச திறன்</b> மாறும் இழப்பு = மாறா இழப்பு எனும்போது (I_a²R_a = W_c). <b>ஸ்வின்பர்ன் சோதனை</b> ஷன்ட் இயந்திரத்தின் சுமையற்ற சோதனை; மாறா இழப்பைக் காண; சுமையின்றி எந்தச் சுமைக்கும் திறன் கணிக்கலாம்; சீரிஸ் இயந்திரத்துக்கு ஆகாது. <b>ஹாப்கின்சன் சோதனை</b> ஒரே மாதிரி இரு இயந்திரங்களை இணைத்து முழுச்சுமை வெப்பச் சோதனை செய்யும்.',
 ['Max efficiency: I²R_a = constant loss'])
];
D['5-5']=[
S('The transformer EMF equation','மின்மாற்றி EMF சமன்பாடு',
 'A transformer transfers energy between two coils on a common core by mutual induction, with no change in frequency. Primary EMF <b>E₁ = 4.44 f Φ_m N₁</b> and secondary <b>E₂ = 4.44 f Φ_m N₂</b>, so <b>E₂/E₁ = N₂/N₁ = V₂/V₁ = I₁/I₂ = K</b>. Power is conserved in an ideal transformer: V₁I₁ = V₂I₂. The core is laminated silicon steel to reduce eddy loss.',
 'மின்மாற்றி பொது மையத்தில் உள்ள இரு சுருள்களுக்கிடையே பரிமாற்றத் தூண்டல் மூலம் ஆற்றலைக் கடத்தும்; அதிர்வெண் மாறாது. முதன்மை EMF <b>E₁ = 4.44 f Φ_m N₁</b>; இரண்டாம் நிலை <b>E₂ = 4.44 f Φ_m N₂</b>; எனவே <b>E₂/E₁ = N₂/N₁ = V₂/V₁ = I₁/I₂ = K</b>. இலட்சிய மின்மாற்றியில் V₁I₁ = V₂I₂. சுழல் இழப்பைக் குறைக்க மையம் சிலிக்கன் எஃகு தகடுகள்.',
 ['E = 4.44 f Φ_m N','V₁/V₂ = N₁/N₂ = I₂/I₁']),
S('Equivalent circuit','சமவலை சுற்று',
 'A real transformer has winding resistances R₁, R₂, leakage reactances X₁, X₂, and a shunt branch (R_c for core loss, X_m for magnetising current). Referring the secondary to the primary: R₀₁ = R₁ + R₂/K² and X₀₁ = X₁ + X₂/K². The approximate circuit moves the shunt branch to the input.',
 'உண்மையான மின்மாற்றியில் சுருள் தடைகள் R₁, R₂, கசிவு தடைகள் X₁, X₂, மற்றும் பக்கக்கிளை (மைய இழப்புக்கு R_c, காந்தமாக்கும் மின்னோட்டத்துக்கு X_m) உண்டு. இரண்டாம் நிலையை முதன்மைக்குக் கொணர: R₀₁ = R₁ + R₂/K², X₀₁ = X₁ + X₂/K². தோராய சுற்றில் பக்கக்கிளை உள்ளீட்டுப் பக்கம் நகரும்.',
 ['R₀₁ = R₁ + R₂/K²'])
];
D['5-6']=[
S('Tests, regulation and efficiency','சோதனைகள், ஒழுங்கு, திறன்',
 'The <b>open-circuit test</b> (rated voltage on LV side, HV open) gives the <b>core loss</b> and the shunt parameters R_c, X_m. The <b>short-circuit test</b> (reduced voltage that circulates rated current, LV shorted) gives the <b>copper loss</b> and R₀₁, X₀₁. <b>Voltage regulation</b> = (E₂ − V₂)/E₂ ≈ (I R₀₁ cos φ ± I X₀₁ sin φ)/V (plus for lagging pf, minus for leading). <b>Efficiency</b> η = (x S cos φ)/(x S cos φ + P_i + x² P_cu). Maximum efficiency at x = √(P_i/P_cu), i.e. when iron loss = copper loss. <b>All-day efficiency</b> matters for distribution transformers.',
 '<b>திறந்த சுற்று சோதனை</b> (LV பக்கம் மதிப்பிட்ட மின்னழுத்தம், HV திறந்தது) <b>மைய இழப்பு</b>, R_c, X_m தரும். <b>குறுக்குச் சுற்று சோதனை</b> (மதிப்பிட்ட மின்னோட்டம் ஓட குறைந்த மின்னழுத்தம், LV குறுக்கு) <b>செம்பு இழப்பு</b>, R₀₁, X₀₁ தரும். <b>மின்னழுத்த ஒழுங்கு</b> = (E₂ − V₂)/E₂ ≈ (I R₀₁ cos φ ± I X₀₁ sin φ)/V (பின்தங்கல் pf-க்கு +, முந்தலுக்கு −). <b>திறன்</b> η = (x S cos φ)/(x S cos φ + P_i + x² P_cu). x = √(P_i/P_cu), அதாவது இரும்பு இழப்பு = செம்பு இழப்பு எனில் அதிகபட்சம். வழங்கு மின்மாற்றிக்கு <b>நாள்முழுத் திறன்</b> முக்கியம்.',
 ['x_max = √(P_i / P_cu)','η = x S cos φ / (x S cos φ + P_i + x²P_cu)'])
];
D['5-7']=[
S('Three-phase, auto and parallel operation','மூன்று-நிலை, ஆட்டோ, இணை இயக்கம்',
 'Three-phase connections (Y–Y, Δ–Δ, Y–Δ, Δ–Y): Y–Δ and Δ–Y shift the phase by 30°; the line voltage ratio becomes √3 times the turns ratio in one direction. <b>Auto-transformer</b> has one winding with a tap; copper saving = K fraction of the conductor, i.e. (1 − 1/K) for K>1. Power is transferred partly by conduction and partly by induction. <b>Parallel operation</b> requires the same voltage ratio, same polarity, same phase sequence and zero phase shift; loads share in proportion to rating only if per-unit impedances are equal.',
 'மூன்று-நிலை இணைப்புகள் (Y–Y, Δ–Δ, Y–Δ, Δ–Y): Y–Δ, Δ–Y 30° நிலை மாற்றம் தரும். <b>ஆட்டோ மின்மாற்றி</b> ஒரே சுருளில் தட்டுப்புள்ளி; செம்பு சேமிப்பு (1 − 1/K). ஆற்றல் ஓரளவு கடத்தல், ஓரளவு தூண்டல் மூலம். <b>இணை இயக்கத்துக்கு</b> ஒரே மின்னழுத்த விகிதம், முனைமை, நிலை வரிசை, நிலை மாற்றம் இல்லாமை வேண்டும்; அலகு-அளவு மின்மறிப்பு சமமெனில் மட்டுமே மதிப்பிடலுக்கு விகிதத்தில் சுமை பகிரும்.',
 ['Copper saving = 1 − 1/K'])
];
D['5-8']=[
S('Induction motor: slip and torque','தூண்டல் மோட்டார்: வழுக்கல், முறுக்கு',
 'Three-phase stator currents create a rotating field at <b>synchronous speed N_s = 120f/P</b> rpm. The rotor cannot reach N_s (otherwise no EMF would be induced), so it runs at N with <b>slip s = (N_s − N)/N_s</b>, typically 2–5%. Rotor frequency f_r = s f. Rotor power divides as <b>P_airgap : P_cu : P_mech = 1 : s : (1 − s)</b>. Torque <b>T = (3/ω_s) · s E₂² R₂ / (R₂² + (sX₂)²)</b>; maximum torque occurs at s_m = R₂/X₂, and its value is independent of R₂. Starting torque is greatest when R₂ = X₂.',
 'மூன்று-நிலை தடை மின்னோட்டம் <b>ஒத்தியங்கு வேகம் N_s = 120f/P</b> rpm-ல் சுழல் புலம் உருவாக்கும். சுழலி N_s-ஐ அடைய முடியாது (அடைந்தால் EMF தூண்டாது); எனவே N-ல் <b>வழுக்கல் s = (N_s − N)/N_s</b> (பொதுவாக 2–5%). சுழலி அதிர்வெண் f_r = s f. சுழலி ஆற்றல் <b>P_airgap : P_cu : P_mech = 1 : s : (1 − s)</b>. அதிகபட்ச முறுக்கு s_m = R₂/X₂-ல்; அதன் மதிப்பு R₂-ஐச் சாராது. R₂ = X₂ எனில் தொடக்க முறுக்கு அதிகம்.',
 ['N_s = 120 f / P','s = (N_s − N)/N_s','s_m = R₂ / X₂'])
];
D['5-9']=[
S('Starting and speed control of induction motors','தொடக்கமும் வேகக் கட்டுப்பாடும்',
 'Direct-on-line (DOL) starting draws 5–7 times rated current. Reduced-voltage methods: <b>star–delta starter</b> (starting current and torque become 1/3 of DOL), <b>auto-transformer starter</b>, and <b>rotor-resistance starter</b> for slip-ring motors, which raises starting torque. Speed control: change <b>supply frequency</b> (V/f constant), change <b>poles</b>, change <b>rotor resistance</b> (slip ring) or <b>stator voltage</b>. <b>Tests:</b> no-load test gives core loss and magnetising current; blocked-rotor test gives copper loss and equivalent R, X.',
 'DOL தொடக்கம் மதிப்பிட்டதைவிட 5–7 மடங்கு மின்னோட்டம் இழுக்கும். குறை மின்னழுத்த முறைகள்: <b>நட்சத்திர–முக்கோண ஸ்டார்ட்டர்</b> (தொடக்க மின்னோட்டமும் முறுக்கும் DOL-ன் 1/3), <b>ஆட்டோ மின்மாற்றி ஸ்டார்ட்டர்</b>, ஸ்லிப்-ரிங் மோட்டாருக்கு <b>சுழலி தடை ஸ்டார்ட்டர்</b> (தொடக்க முறுக்கை உயர்த்தும்). வேகக் கட்டுப்பாடு: <b>அதிர்வெண்</b> (V/f மாறிலி), <b>துருவங்கள்</b>, <b>சுழலி தடை</b>, <b>தடை மின்னழுத்தம்</b>. <b>சோதனைகள்:</b> சுமையற்றது—மைய இழப்பு, காந்தமாக்கும் மின்னோட்டம்; தடுக்கப்பட்ட சுழலி—செம்பு இழப்பு, சமவலை R, X.',
 ['Star-delta: I_st = (1/3) I_DOL'])
];
D['5-10']=[
S('Single-phase and special induction motors','ஒற்றை-நிலை, சிறப்பு தூண்டல் மோட்டார்',
 'A single-phase supply produces a pulsating, not rotating, field, so the motor has no starting torque. By the <b>double-revolving field theory</b> two equal fields rotate in opposite directions. Starting methods: <b>split-phase</b> (auxiliary winding with high R), <b>capacitor-start</b> (highest starting torque), <b>capacitor-run</b>, and <b>shaded-pole</b> (low torque, for fans). A <b>universal motor</b> is a series motor that runs on AC or DC, used in mixers and drills.',
 'ஒற்றை-நிலை மின்வழங்கல் சுழலாமல் துடிக்கும் புலத்தை உருவாக்கும்; எனவே தொடக்க முறுக்கு இல்லை. <b>இரட்டைச் சுழல் புலக் கோட்பாட்டில்</b> சம அளவு இரு புலங்கள் எதிர்த் திசையில் சுழலும். தொடக்க முறைகள்: <b>பிளவு-நிலை</b> (அதிக R உள்ள துணைச் சுருள்), <b>மின்தேக்கி-தொடக்கம்</b> (அதிக தொடக்க முறுக்கு), <b>மின்தேக்கி-இயக்கம்</b>, <b>நிழல்-துருவம்</b> (குறைந்த முறுக்கு, மின்விசிறிகள்). <b>யுனிவர்சல் மோட்டார்</b> AC, DC இரண்டிலும் ஓடும் சீரிஸ் மோட்டார்; மிக்சி, ட்ரில்லில் பயன்படும்.')
];
D['5-11']=[
S('Synchronous generator EMF and regulation','ஒத்தியங்கு ஜெனரேட்டர்: EMF, ஒழுங்கு',
 'The rotor field is DC-excited and driven at synchronous speed, so the stator EMF has frequency <b>f = PN/120</b>. EMF per phase <b>E = 4.44 K_w K_d f Φ T</b> (pitch factor K_p and distribution factor K_d). Terminal voltage V = E − I(R_a + jX_s), where X_s = X_a + X_l is the synchronous reactance. <b>Regulation</b> = (E − V)/V × 100. Methods: EMF (synchronous impedance) method, MMF method, and Potier (ZPF) method; the EMF method gives the highest (pessimistic) regulation. Lagging pf gives positive regulation; leading pf can give negative regulation.',
 'சுழலிப் புலம் DC தூண்டலில் ஒத்தியங்கு வேகத்தில் சுழலும்; ஸ்டேட்டர் EMF அதிர்வெண் <b>f = PN/120</b>. ஒரு நிலை EMF <b>E = 4.44 K_p K_d f Φ T</b>. முனை மின்னழுத்தம் V = E − I(R_a + jX_s); X_s = ஒத்தியங்கு தடை. <b>ஒழுங்கு</b> = (E − V)/V × 100. முறைகள்: EMF, MMF, போட்டியர் (ZPF); EMF முறை அதிக மதிப்பு தரும். பின்தங்கல் pf-க்கு நேர் ஒழுங்கு; முந்தல் pf-க்கு எதிர் ஒழுங்கும் வரலாம்.',
 ['f = PN / 120','Regulation = (E − V)/V'])
];
D['5-12']=[
S('Synchronous motor and V-curves','ஒத்தியங்கு மோட்டார், V-வளைவுகள்',
 'A synchronous motor runs at exactly synchronous speed and is not self-starting; it is started as an induction motor using damper bars, then DC field is applied. By changing the <b>field excitation</b> one controls the power factor: <b>under-excited</b> → lagging pf, <b>normal</b> → unity pf, <b>over-excited</b> → leading pf. An over-excited, no-load motor is a <b>synchronous condenser</b> used for pf correction. <b>V-curve:</b> armature current vs. field current at constant load is V-shaped; the minimum current is at unity pf. <b>Hunting</b> is oscillation about the synchronous speed, reduced by damper windings.',
 'ஒத்தியங்கு மோட்டார் சரியாக ஒத்தியங்கு வேகத்தில் ஓடும்; தானாகத் தொடங்காது; டேம்பர் கம்பிகள் மூலம் தூண்டல் மோட்டாராகத் தொடங்கி பின் DC புலம் இடப்படும். <b>புலத் தூண்டலை</b> மாற்றி pf கட்டுப்படுத்தலாம்: <b>குறைதூண்டல்</b> → பின்தங்கல், <b>சாதாரணம்</b> → ஒன்று, <b>மிகைத்தூண்டல்</b> → முந்தல் pf. மிகைத்தூண்டல், சுமையற்ற மோட்டார் <b>ஒத்தியங்கு மின்தேக்கி</b>; pf திருத்தத்துக்குப் பயன்படும். <b>V-வளைவு:</b> நிலையான சுமையில் ஆர்மேச்சர் மின்னோட்டம் vs புல மின்னோட்டம் V வடிவம்; குறைந்தபட்சம் pf = 1-ல். <b>ஹன்டிங்</b> என்பது ஒத்தியங்கு வேகத்தைச் சுற்றும் அலைவு; டேம்பர் சுருள் குறைக்கும்.')
];
D['5-13']=[
S('PM, BLDC and stepper motors','நிரந்தர காந்தம், BLDC, ஸ்டெப்பர்',
 'A <b>PMDC motor</b> uses permanent magnets in place of a field winding, giving a compact motor with linear speed–torque curve. A <b>BLDC motor</b> has the permanent magnets on the rotor and the windings on the stator; an electronic inverter commutates it using rotor-position (Hall) sensors, giving higher efficiency and no brush wear (used in EVs, fans, drones). A <b>stepper motor</b> moves in fixed angular steps with each pulse; <b>step angle = 360°/(number of steps per revolution)</b> and it can be run in open loop. Types: variable reluctance, permanent magnet and hybrid.',
 '<b>PMDC மோட்டார்</b> புலச் சுருளுக்குப் பதில் நிரந்தர காந்தம்; சிறிய அளவு, நேர்கோட்டு வேகம்–முறுக்கு வளைவு. <b>BLDC மோட்டார்</b>ல் காந்தங்கள் சுழலியில், சுருள்கள் ஸ்டேட்டரில்; சுழலி நிலை (Hall) உணரி கொண்டு இன்வெர்ட்டர் கம்யூட்டேட் செய்யும்; அதிகத் திறன், தூரிகை தேய்மானம் இல்லை (EV, மின்விசிறி, ட்ரோன்). <b>ஸ்டெப்பர் மோட்டார்</b> ஒவ்வொரு துடிப்புக்கும் நிலையான கோணம் நகரும்; <b>படி கோணம் = 360°/(ஒரு சுற்றுக்குப் படிகள்)</b>; திறந்த-வளைய இயக்கம் சாத்தியம். வகைகள்: மாறு தயக்கம், நிரந்தர காந்தம், கலப்பு.',
 ['Step angle = 360° / steps per rev'])
];
})(window.DEEP);
