window.DEEP=window.DEEP||{};
(function(D){
function S(he,ht,en,ta,eq,fig){var o={h:[he,ht],en:en,ta:ta};if(eq)o.eq=eq;if(fig)o.fig=fig;return o}
D['1-2']=[
S('Why mesh and nodal analysis?','மெஷ், நோடல் பகுப்பாய்வு ஏன்?',
 'Series-parallel reduction fails for bridges and multi-source networks. Two systematic methods solve any linear circuit. <b>Nodal analysis</b> uses <b>KCL</b>: choose a reference node (ground), call the other node voltages V₁, V₂…, and write “sum of currents leaving the node = 0” in terms of voltages. <b>Mesh analysis</b> uses <b>KVL</b>: assign a clockwise loop current to each window of the circuit and write “sum of voltage drops = sum of sources”. Choose nodal when there are fewer nodes than meshes, and mesh when there are fewer meshes.',
 'தொடர்–பக்க இணைப்புச் சுருக்கம் பாலம், பல மூல மின்சுற்றுகளில் பயன்படாது. எந்த நேர்கோட்டு சுற்றையும் தீர்க்க இரு முறைகள் உண்டு. <b>நோடல் முறை</b> <b>KCL</b>-ஐப் பயன்படுத்தும்: ஒரு குறிப்பு முனையை (தரை) தேர்ந்து, மற்ற முனை மின்னழுத்தங்கள் V₁, V₂ எனக் கொண்டு “முனையிலிருந்து வெளியேறும் மின்னோட்டங்களின் கூட்டுத்தொகை = 0” எழுதவும். <b>மெஷ் முறை</b> <b>KVL</b>: ஒவ்வொரு சுற்றுக்கும் கடிகாரத் திசை மின்னோட்டம் எடுத்து “மின்னழுத்த வீழ்ச்சிகளின் கூட்டு = மூலங்களின் கூட்டு” எழுதவும். முனைகள் குறைவெனில் நோடல்; மெஷ் குறைவெனில் மெஷ்.',
 ['Nodal: Σ (V_node − V_neighbour)/R = Σ I_source','Mesh: Σ R·I = Σ V_source']),
S('Worked example','தீர்வுடன் எடுத்துக்காட்டு',
 'A 10 V source feeds node A through 2 Ω; node A connects to ground through 4 Ω and through 6 Ω in parallel. Nodal equation at A: (V_A − 10)/2 + V_A/4 + V_A/6 = 0. Multiply by 12: 6V_A − 60 + 3V_A + 2V_A = 0 → 11V_A = 60 → <b>V_A = 5.45 V</b>. Source current = (10 − 5.45)/2 = 2.27 A.',
 '10 V மூலம் 2 Ω வழியாக முனை A-க்குச் செல்கிறது; A-லிருந்து தரைக்கு 4 Ω, 6 Ω பக்க இணைப்பில் உள்ளன. A-ல் நோடல் சமன்பாடு: (V_A − 10)/2 + V_A/4 + V_A/6 = 0. 12-ஆல் பெருக்க: 6V_A − 60 + 3V_A + 2V_A = 0 → 11V_A = 60 → <b>V_A = 5.45 V</b>. மூல மின்னோட்டம் = (10 − 5.45)/2 = 2.27 A.')
];
D['1-3']=[
S('Network theorems: shortcuts for hard circuits','மின்சுற்றுத் தேற்றங்கள்',
 '<b>Superposition:</b> in a linear circuit with several sources, the response is the sum of the responses to each source acting alone (other voltage sources shorted, current sources opened). <b>Thevenin:</b> any two-terminal network equals a voltage source V_th in series with R_th; V_th is the open-circuit voltage and R_th is the resistance seen with sources deactivated. <b>Norton:</b> a current source I_N = V_th/R_th in parallel with R_th. <b>Maximum power transfer:</b> the load gets maximum power when R_L = R_th (for AC, Z_L = Z_th*), and P_max = V_th²/4R_th. <b>Reciprocity</b> and <b>Millman</b> and <b>Tellegen’s</b> theorems are also asked.',
 '<b>மிகைப்பு (Superposition):</b> பல மூலங்கள் கொண்ட நேர்கோட்டு சுற்றில் விளைவு = ஒவ்வொரு மூலமும் தனியாக இயங்கும்போதான விளைவுகளின் கூட்டு (மற்ற மின்னழுத்த மூலம் குறுக்கு, மின்னோட்ட மூலம் திறப்பு). <b>தெவனின்:</b> இரு முனை வலையை V_th மின்னழுத்த மூலம் + தொடர் R_th ஆக மாற்றலாம்; V_th = திறந்த சுற்று மின்னழுத்தம், R_th = மூலங்களை நீக்கிப் பார்க்கும் தடை. <b>நார்டன்:</b> I_N = V_th/R_th மின்னோட்ட மூலம் + பக்க R_th. <b>அதிகபட்ச ஆற்றல் மாற்றம்:</b> R_L = R_th எனில் சுமைக்கு அதிக ஆற்றல் (AC-ல் Z_L = Z_th*), P_max = V_th²/4R_th. <b>மறுபரிமாற்றம்</b>, <b>மில்மேன்</b>, <b>டெல்லிகன்</b> தேற்றங்களும் கேட்கப்படும்.',
 ['V_th = V_oc; R_th = V_oc / I_sc','P_max = V_th² / (4R_th)']),
S('Worked example','தீர்வுடன் எடுத்துக்காட்டு',
 'A 12 V source with 4 Ω in series feeds a load through 2 Ω to ground. Take the load as a variable R_L. V_th = 12 V; R_th = 4 Ω. Maximum power occurs at R_L = 4 Ω, P_max = 12²/(4×4) = <b>9 W</b>. Efficiency at that point is only 50%, so the theorem is used in communication, not power systems.',
 '12 V மூலம், 4 Ω தொடர் தடையுடன் ஒரு சுமையை இயக்குகிறது. சுமையை மாறும் R_L எனக் கொள்க. V_th = 12 V; R_th = 4 Ω. R_L = 4 Ω-ல் அதிகபட்ச ஆற்றல் P_max = 12²/(4×4) = <b>9 W</b>. அப்போது திறன் 50% மட்டுமே; எனவே இந்தத் தேற்றம் தகவல்தொடர்பில் பயன்படும், மின்தொகுப்பில் அல்ல.')
];
D['1-5']=[
S('Three kinds of power','மூன்று வகை ஆற்றல்',
 'In an AC circuit the voltage and current are usually out of step by an angle φ. <b>Real (active) power</b> P = VI cos φ (watts) does the work. <b>Reactive power</b> Q = VI sin φ (VAR) swings between source and the inductor or capacitor. <b>Apparent power</b> S = VI (VA) is what the source must supply. They form a right-angled <b>power triangle</b>: S² = P² + Q². The <b>power factor</b> = cos φ = P/S. Lagging for inductive loads, leading for capacitive loads.',
 'AC சுற்றில் மின்னழுத்தமும் மின்னோட்டமும் பொதுவாக φ கோண வேறுபாட்டில் இருக்கும். <b>உண்மை (செயல்) ஆற்றல்</b> P = VI cos φ (வாட்) வேலை செய்கிறது. <b>மறுசெயல் ஆற்றல்</b> Q = VI sin φ (VAR) மூலத்துக்கும் மின்தூண்டி/மின்தேக்கிக்கும் இடையே ஊசலாடும். <b>தோற்ற ஆற்றல்</b> S = VI (VA) மூலம் வழங்க வேண்டியது. மூன்றும் செங்கோண <b>ஆற்றல் முக்கோணம்</b>: S² = P² + Q². <b>மின்திறன் காரணி</b> = cos φ = P/S. மின்தூண்டி சுமைக்கு பின்தங்கும், மின்தேக்கிக்கு முந்தும்.',
 ['P = VI cos φ,  Q = VI sin φ,  S = VI','pf = cos φ = P/S'],'ptri'),
S('Improving the power factor','மின்திறன் காரணியை உயர்த்துதல்',
 'Industrial loads are inductive, so a low pf draws extra current for the same power, causing more loss and voltage drop. A <b>capacitor bank</b> in parallel supplies the reactive power locally. Required capacitor kVAR = P(tan φ₁ − tan φ₂). <b>Worked:</b> 100 kW at pf 0.8 lagging improved to 0.95: tan φ₁ = 0.75, tan φ₂ = 0.329 → Q_c = 100 × 0.421 = <b>42.1 kVAR</b>.',
 'தொழிற்சாலைச் சுமைகள் மின்தூண்டி வகை; குறைந்த pf என்றால் அதே ஆற்றலுக்கு அதிக மின்னோட்டம், அதிக இழப்பு, மின்னழுத்த வீழ்ச்சி. பக்க இணைப்பில் <b>மின்தேக்கித் தொகுப்பு</b> மறுசெயல் ஆற்றலை அங்கேயே தருகிறது. தேவையான kVAR = P(tan φ₁ − tan φ₂). <b>எ.கா:</b> 100 kW, pf 0.8 (பின்தங்கல்) → 0.95: tan φ₁ = 0.75, tan φ₂ = 0.329 → Q_c = 100 × 0.421 = <b>42.1 kVAR</b>.',
 ['Q_c = P (tan φ₁ − tan φ₂)'])
];
D['1-6']=[
S('Resonance: when L and C cancel','ஒத்ததிர்வு: L, C ஒன்றை ஒன்று நீக்குதல்',
 'Inductive reactance X_L = ωL grows with frequency and capacitive reactance X_C = 1/ωC falls. At one frequency they are equal: <b>ω₀ = 1/√(LC)</b>, f₀ = 1/(2π√LC). In a <b>series RLC</b> circuit the impedance is then just R (minimum), the current is maximum, and the voltage across L and C can each be Q times the supply, where <b>Q = ω₀L/R = 1/(ω₀CR)</b>. The bandwidth is <b>BW = f₀/Q</b>. In a <b>parallel</b> circuit at resonance the impedance is maximum and the line current is minimum.',
 'தூண்டுத்தடை X_L = ωL அதிர்வெண்ணுடன் கூடும்; மின்தேக்கத்தடை X_C = 1/ωC குறையும். ஓர் அதிர்வெண்ணில் இரண்டும் சமம்: <b>ω₀ = 1/√(LC)</b>, f₀ = 1/(2π√LC). <b>தொடர் RLC</b>-ல் அப்போது மொத்தத் தடை R மட்டுமே (குறைந்தபட்சம்), மின்னோட்டம் அதிகபட்சம்; L, C முனையில் மின்னழுத்தம் ஒவ்வொன்றும் மூல மின்னழுத்தத்தைப் போல Q மடங்கு: <b>Q = ω₀L/R = 1/(ω₀CR)</b>. <b>அலைவரிசை BW = f₀/Q</b>. <b>பக்க இணைப்பில்</b> ஒத்ததிர்வில் தடை அதிகபட்சம், மின்னோட்டம் குறைந்தபட்சம்.',
 ['f₀ = 1/(2π√(LC))','Q = ω₀L/R,  BW = f₀/Q']),
S('Worked example','தீர்வுடன் எடுத்துக்காட்டு',
 'R = 10 Ω, L = 100 mH, C = 10 µF. ω₀ = 1/√(0.1×10⁻⁵) = 1000 rad/s, so f₀ = 159 Hz. Q = ω₀L/R = 1000×0.1/10 = <b>10</b>; BW = 159/10 = 15.9 Hz. At resonance with 20 V supply, I = 2 A and V_L = V_C = Q×20 = 200 V.',
 'R = 10 Ω, L = 100 mH, C = 10 µF. ω₀ = 1/√(0.1×10⁻⁵) = 1000 rad/s; f₀ = 159 Hz. Q = ω₀L/R = 1000×0.1/10 = <b>10</b>; BW = 159/10 = 15.9 Hz. 20 V மூலத்தில் ஒத்ததிர்வில் I = 2 A; V_L = V_C = Q×20 = 200 V.')
];
D['1-7']=[
S('Transients: what happens right after switching','இடைநிலை: சுவிட்ச் இயக்கிய உடன் நடப்பது',
 'Inductors resist sudden change of current and capacitors resist sudden change of voltage, so a circuit takes time to settle. The response = <b>steady state + decaying transient</b>. The speed is set by the <b>time constant</b>: τ = L/R for RL and τ = RC for RC. After one τ the quantity reaches 63.2% of its final value; after 5τ it is practically settled. For an RC charging: <b>v(t) = V(1 − e^(−t/RC))</b>; for an RL current rise: <b>i(t) = (V/R)(1 − e^(−tR/L))</b>.',
 'மின்தூண்டி மின்னோட்டத்தின் திடீர் மாற்றத்தையும், மின்தேக்கி மின்னழுத்தத்தின் திடீர் மாற்றத்தையும் எதிர்க்கும்; எனவே சுற்று நிலைபெற நேரம் ஆகும். பதில் = <b>நிலைத்த நிலை + குறையும் இடைநிலை</b>. வேகத்தை <b>காலமாறிலி</b> தீர்மானிக்கும்: RL-ல் τ = L/R, RC-ல் τ = RC. ஒரு τ-ல் இறுதி மதிப்பின் 63.2%; 5τ-ல் கிட்டத்தட்ட நிலைபெறும். RC மின்னேற்றம்: <b>v(t) = V(1 − e^(−t/RC))</b>; RL மின்னோட்டம்: <b>i(t) = (V/R)(1 − e^(−tR/L))</b>.',
 ['τ_RL = L/R,  τ_RC = RC','v(t) = V(1 − e^(−t/τ))']),
S('RLC damping','RLC தணிப்பு',
 'A series RLC circuit has the characteristic equation s² + (R/L)s + 1/LC = 0. The damping depends on R: <b>overdamped</b> if R > 2√(L/C) (two real roots, no oscillation), <b>critically damped</b> if R = 2√(L/C) (fastest non-oscillating response), and <b>underdamped</b> if R < 2√(L/C) (decaying oscillation at ω_d = √(ω₀² − α²), α = R/2L).',
 'தொடர் RLC-ன் சிறப்புச் சமன்பாடு s² + (R/L)s + 1/LC = 0. தணிப்பு R-ஐப் பொறுத்தது: R > 2√(L/C) எனில் <b>மிகை தணிப்பு</b> (இரு மெய் வேர், அலைவு இல்லை); R = 2√(L/C) எனில் <b>நெருக்கடித் தணிப்பு</b> (அலைவற்ற விரைவு); R < 2√(L/C) எனில் <b>குறை தணிப்பு</b> (ω_d = √(ω₀² − α²), α = R/2L உடன் குறையும் அலைவு).',
 ['Critical: R = 2√(L/C)'])
];
D['1-8']=[
S('Two-port networks','இரு-துறை வலைகள்',
 'A two-port has an input pair (V₁, I₁) and an output pair (V₂, I₂). Its behaviour is captured by four parameters in one of several sets. <b>Z-parameters</b>: V₁ = z₁₁I₁ + z₁₂I₂; V₂ = z₂₁I₁ + z₂₂I₂ (open-circuit). <b>Y-parameters</b>: I = YV (short-circuit). <b>ABCD (transmission)</b>: V₁ = AV₂ − BI₂; I₁ = CV₂ − DI₂, used for transmission lines and cascaded networks, with AD − BC = 1 for reciprocal networks. <b>h-parameters</b> are used for transistors. A network is <b>reciprocal</b> if z₁₂ = z₂₁, and <b>symmetrical</b> if also z₁₁ = z₂₂.',
 'இரு-துறை வலைக்கு உள்ளீட்டு (V₁, I₁), வெளியீட்டு (V₂, I₂) இணைகள் உண்டு. அதன் நடத்தையை நான்கு பண்பளவுகள் விவரிக்கும். <b>Z-பண்பளவு</b>: V₁ = z₁₁I₁ + z₁₂I₂; V₂ = z₂₁I₁ + z₂₂I₂ (திறந்த சுற்று). <b>Y-பண்பளவு</b>: I = YV (குறுக்குச் சுற்று). <b>ABCD (செலுத்து)</b>: V₁ = AV₂ − BI₂; I₁ = CV₂ − DI₂, செலுத்து வரிகள், தொடர் இணைப்புக்குப் பயன்படும்; மறுபரிமாற்ற வலையில் AD − BC = 1. <b>h-பண்பளவு</b> டிரான்சிஸ்டருக்கு. z₁₂ = z₂₁ எனில் <b>மறுபரிமாற்றம்</b>; z₁₁ = z₂₂ கூடவும் இருந்தால் <b>சமச்சீர்</b>.',
 ['Reciprocal: z₁₂ = z₂₁, AD − BC = 1','Cascade: [T] = [T₁][T₂]'])
];
D['1-9']=[
S('Three-phase circuits','மூன்று-நிலை சுற்றுகள்',
 'Three voltages of equal size, 120° apart, supply the load. In a <b>star (Y)</b> connection: V_L = √3 V_ph and I_L = I_ph. In <b>delta (Δ)</b>: V_L = V_ph and I_L = √3 I_ph. In both, total power is <b>P = √3 V_L I_L cos φ</b>, Q = √3 V_L I_L sin φ and S = √3 V_L I_L. A delta load draws 3 times the power of the same impedances in star. <b>Two-wattmeter method:</b> P = W₁ + W₂ and tan φ = √3 (W₁ − W₂)/(W₁ + W₂); at unity pf both read equal.',
 'சம அளவு, 120° இடைவெளி கொண்ட மூன்று மின்னழுத்தங்கள் சுமையை இயக்கும். <b>நட்சத்திர (Y)</b> இணைப்பில் V_L = √3 V_ph, I_L = I_ph. <b>முக்கோண (Δ)</b>: V_L = V_ph, I_L = √3 I_ph. இரண்டிலும் மொத்த ஆற்றல் <b>P = √3 V_L I_L cos φ</b>, Q = √3 V_L I_L sin φ, S = √3 V_L I_L. அதே தடைகளை முக்கோணத்தில் இணைத்தால் நட்சத்திரத்தைவிட 3 மடங்கு ஆற்றல். <b>இரு-வாட்மீட்டர் முறை:</b> P = W₁ + W₂; tan φ = √3 (W₁ − W₂)/(W₁ + W₂); pf = 1-ல் இரண்டும் சமம்.',
 ['Star: V_L = √3 V_ph','Delta: I_L = √3 I_ph','P = √3 V_L I_L cos φ'],'three')
];
D['1-10']=[
S('How to attack Unit I problems','அலகு I கணக்குகளை அணுகும் முறை',
 '<ol><li>Identify the type: DC network, AC steady state, resonance, transient, or three-phase.</li><li>For DC networks with 2–3 sources use nodal or Thevenin; for load-power questions use maximum power transfer.</li><li>For AC problems convert to phasors and impedances, then treat like DC with complex numbers.</li><li>For transients, find the initial value, the final value and τ, then write f(t) = f(∞) + [f(0) − f(∞)]e^(−t/τ).</li><li>For three-phase, convert delta loads to star (Z_Y = Z_Δ/3) and solve one phase.</li></ol>',
 '<ol><li>வகையை அடையாளம் காணவும்: DC வலை, AC நிலைத்த நிலை, ஒத்ததிர்வு, இடைநிலை, மூன்று-நிலை.</li><li>2–3 மூலமுள்ள DC வலைக்கு நோடல் அல்லது தெவனின்; சுமை ஆற்றலுக்கு அதிகபட்ச ஆற்றல் மாற்றம்.</li><li>AC-ல் கட்ட வெக்டர், மின்தடையாக்கி, கலப்பெண்களுடன் DC போலத் தீர்க்கவும்.</li><li>இடைநிலைக்கு தொடக்க மதிப்பு, இறுதி மதிப்பு, τ கண்டு f(t) = f(∞) + [f(0) − f(∞)]e^(−t/τ) எழுதவும்.</li><li>மூன்று-நிலைக்கு முக்கோணச் சுமையை நட்சத்திரமாக்கி (Z_Y = Z_Δ/3) ஒரு நிலையை மட்டும் தீர்க்கவும்.</li></ol>')
];
})(window.DEEP);
