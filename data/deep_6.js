window.DEEP=window.DEEP||{};
(function(D){
function S(he,ht,en,ta,eq){var o={h:[he,ht],en:en,ta:ta};if(eq)o.eq=eq;return o}
D['6-1']=[
S('Power generation: how each plant works','மின் உற்பத்தி: ஒவ்வொரு நிலையமும் எப்படி',
 '<b>Hydro:</b> falling water turns a turbine; P = ρ g Q H η. Pelton (high head), Francis (medium), Kaplan (low head). <b>Thermal:</b> coal burns in a boiler to make steam that turns a turbine (Rankine cycle, 30–40% efficient). <b>Nuclear:</b> controlled fission of U-235 heats water for steam; the moderator slows neutrons, control rods absorb them. <b>Pumped storage:</b> surplus night power pumps water uphill, and it generates during peak demand. <b>Cogeneration</b> produces power and useful heat together (CHP), raising overall efficiency.',
 '<b>நீர்மின்:</b> விழும் நீர் டர்பைனைச் சுழற்றும்; P = ρ g Q H η. பெல்டன் (அதிக உயரம்), பிரான்சிஸ் (நடுத்தர), கப்லான் (குறைந்த உயரம்). <b>அனல்:</b> கொதிகலனில் நிலக்கரி எரித்து நீராவி மூலம் டர்பைன் சுழற்றும் (ராங்கின் சுழற்சி, 30–40% திறன்). <b>அணு:</b> U-235-ன் கட்டுப்படுத்தப்பட்ட பிளவு நீரை சூடாக்கி நீராவி தரும்; மட்டுப்படுத்தி நியூட்ரானை மெதுவாக்கும், கட்டுப்பாட்டுக் கம்பிகள் உறிஞ்சும். <b>இறைப்புச் சேமிப்பு:</b> இரவில் மிகை மின்சாரத்தால் நீரை மேலே இறைத்து, உச்ச நேரத்தில் மின் உற்பத்தி. <b>இணை உற்பத்தி</b> மின்சாரத்தையும் பயனுள்ள வெப்பத்தையும் சேர்த்துத் தரும்; திறன் உயரும்.',
 ['P_hydro = ρ g Q H η'])
];
D['6-2']=[
S('Load curve and plant factors','சுமை வளைவு, ஆலைக் காரணிகள்',
 '<b>Load curve</b> plots demand against time. <b>Load factor</b> = average load / maximum demand. <b>Demand factor</b> = max demand / connected load. <b>Diversity factor</b> = Σ individual max demands / simultaneous max demand (≥ 1). <b>Plant capacity factor</b> = actual energy / (capacity × time). <b>Utilisation factor</b> = max demand / plant capacity. A higher load factor lowers the cost per unit. <b>Economic dispatch:</b> generators share load so that incremental costs are equal: dC₁/dP₁ = dC₂/dP₂ = λ.',
 '<b>சுமை வளைவு</b> தேவையை நேரத்துடன் காட்டும். <b>சுமைக் காரணி</b> = சராசரிச் சுமை / அதிகபட்சத் தேவை. <b>தேவைக் காரணி</b> = அதிகபட்சத் தேவை / இணைக்கப்பட்ட சுமை. <b>பன்முகக் காரணி</b> = தனித்தனி அதிகபட்சங்களின் கூடுதல் / ஒரே நேர அதிகபட்சம் (≥ 1). <b>ஆலைத் திறன் காரணி</b> = உண்மை ஆற்றல் / (திறன் × நேரம்). அதிக சுமைக் காரணி அலகு விலையைக் குறைக்கும். <b>பொருளாதார பகிர்வு:</b> ஜெனரேட்டர்கள் அதிகரிப்புச் செலவு சமமாகும்படி பகிரும்: dC₁/dP₁ = dC₂/dP₂ = λ.',
 ['Load factor = average / maximum','Diversity factor ≥ 1'])
];
D['6-3']=[
S('Single-line diagram and per-unit system','ஒற்றைக்கோடு படம், அலகு-அளவு முறை',
 'A <b>single-line diagram</b> represents a three-phase system by one line and standard symbols. In the <b>per-unit system</b> every quantity is divided by its base: <b>pu = actual / base</b>. Choose S_base and V_base; then I_base = S_base/(√3 V_base) and Z_base = V_base²/S_base. To change base: <b>Z_new = Z_old × (S_new/S_old) × (V_old/V_new)²</b>. The benefit is that transformer ratios disappear and the pu impedance is the same on both sides.',
 '<b>ஒற்றைக்கோடு படம்</b> மூன்று-நிலை அமைப்பை ஒரு கோடு, நிலையான குறியீடுகளால் காட்டும். <b>அலகு-அளவு முறையில்</b> ஒவ்வொரு அளவும் அதன் அடிப்படையால் வகுக்கப்படும்: <b>pu = உண்மை / அடிப்படை</b>. S_base, V_base தேர்ந்தால் I_base = S_base/(√3 V_base), Z_base = V_base²/S_base. அடிப்படை மாற்ற: <b>Z_new = Z_old × (S_new/S_old) × (V_old/V_new)²</b>. பயன்: மின்மாற்றி விகிதங்கள் மறையும்; இரு பக்கமும் pu மின்மறிப்பு ஒன்றே.',
 ['Z_base = V_base² / S_base','Z_new = Z_old (S_new/S_old)(V_old/V_new)²'])
];
D['6-4']=[
S('Transmission line performance','செலுத்து வரி செயல்திறன்',
 'Line parameters: series R and L (inductance of a 3-φ line L = 2×10⁻⁷ ln(GMD/GMR) H/m) and shunt C and G. Short line (< 80 km): lumped series Z only, A = D = 1, B = Z, C = 0. Medium line (80–250 km): <b>nominal-π</b> or <b>nominal-T</b> with half the shunt Y at each end. Long line (> 250 km): distributed parameters, with γ = √(ZY) and Z_c = √(z/y). <b>Regulation</b> = (V_NL − V_FL)/V_FL. <b>Ferranti effect:</b> the receiving-end voltage rises above the sending-end at light load because of line charging. <b>Surge impedance loading (SIL)</b> = V²/Z_c.',
 'வரிக் காரணிகள்: தொடர் R, L (மூன்று-நிலை வரி L = 2×10⁻⁷ ln(GMD/GMR) H/m) மற்றும் பக்க C, G. குறுகிய வரி (< 80 km): தொடர் Z மட்டும்; A = D = 1, B = Z, C = 0. நடுத்தர வரி (80–250 km): <b>பெயரளவு-π</b> அல்லது <b>T</b>. நீண்ட வரி (> 250 km): பரவிய காரணிகள்; γ = √(ZY), Z_c = √(z/y). <b>ஒழுங்கு</b> = (V_NL − V_FL)/V_FL. <b>ஃபெரான்டி விளைவு:</b> குறைந்த சுமையில் வரியின் மின்தேக்கத்தால் பெறுமுனை மின்னழுத்தம் அனுப்பு முனையைவிட உயரும். <b>SIL</b> = V²/Z_c.',
 ['Short line: V_S = V_R + I Z','SIL = V² / Z_c'])
];
D['6-5']=[
S('Underground cables and HVDC','நிலத்தடிக் கேபிள், HVDC',
 'Cables have a conductor, insulation (XLPE, paper-oil), sheath and armour. <b>Capacitance of a single-core cable</b> C = 2πε₀ε_r/ln(R/r) F/m; the best insulation uses a graded design with the stress highest at the conductor surface, <b>E_max = V/(r ln(R/r))</b>. <b>HVDC</b> is chosen for very long overhead lines (> ~600 km), submarine cables and asynchronous links: no reactive power, no stability limit, lower losses, but converter stations are costly and generate harmonics. Converters use thyristor (LCC) or IGBT (VSC) valves.',
 'கேபிளில் கடத்தி, காப்பு (XLPE, காகித எண்ணெய்), உறை, கவசம் உண்டு. <b>ஒற்றை-மைய கேபிள் மின்தேக்கம்</b> C = 2πε₀ε_r/ln(R/r) F/m; அழுத்தம் கடத்தி மேற்பரப்பில் அதிகம்: <b>E_max = V/(r ln(R/r))</b>. <b>HVDC</b> மிக நீண்ட மேல்நிலை வரி (> ~600 km), கடலடிக் கேபிள், ஒத்திசைவற்ற இணைப்புக்குப் பயன்படும்: மறுசெயல் ஆற்றல், நிலைத்தன்மை வரம்பு இல்லை, இழப்பு குறைவு; ஆனால் மாற்று நிலையங்கள் விலை உயர்ந்தவை, ஹார்மோனிக்ஸ் உருவாகும். தைரிஸ்டர் (LCC) அல்லது IGBT (VSC) வால்வுகள் பயன்படும்.',
 ['E_max = V / (r ln(R/r))'])
];
D['6-6']=[
S('Sag, tension and insulators','தொய்வு, இழுவிசை, காப்பான்கள்',
 'A conductor between two supports of equal height sags like a parabola: <b>sag S = wl²/(8T)</b>, where w = weight per unit length, l = span and T = tension. With ice and wind, w is the vector sum. Insulator types: pin, suspension (disc) and strain. For a string of n discs the <b>string efficiency</b> = V_string/(n × V_disc nearest to the conductor) × 100. It is below 100% because of shunt capacitance to earth, and improved by a grading ring or by using longer cross-arms.',
 'சம உயர இரு தாங்கிகளுக்கிடையே கடத்தி பரவளையமாகத் தொய்யும்: <b>தொய்வு S = wl²/(8T)</b>; w = நீளத்துக்கு எடை, l = இடைவெளி, T = இழுவிசை. பனி, காற்றுடன் w வெக்டர் கூட்டு. காப்பான் வகைகள்: பின், தொங்கு (தட்டு), இழுவை. n தட்டுச் சரத்தில் <b>சரத் திறன்</b> = V_string/(n × கடத்தியருகே உள்ள தட்டின் V) × 100. தரைக்கு உள்ள பக்கக் கொள்ளளவால் 100%-க்கும் குறைவு; கிரேடிங் வளையம் அல்லது நீளமான குறுக்குக்கை உதவும்.',
 ['Sag S = w l² / (8T)'])
];
D['6-7']=[
S('Y-bus and load flow','Y-பஸ், சுமை ஓட்டம்',
 'The <b>bus admittance matrix</b> Y_bus relates injected currents to bus voltages: I = Y_bus V. Diagonal element Y_ii = sum of admittances connected to bus i; off-diagonal Y_ij = −y_ij. Z_bus = inverse of Y_bus. <b>Load flow</b> finds bus voltages and power flows. Bus types: <b>slack</b> (V and δ specified), <b>PV</b> (P and |V|), <b>PQ</b> (P and Q). Methods: <b>Gauss–Seidel</b> (simple, slow), <b>Newton–Raphson</b> (fast convergence, quadratic, most used) and <b>fast decoupled</b>.',
 '<b>பஸ் அட்மிட்டன்ஸ் அணி</b> Y_bus உள்ளீட்டு மின்னோட்டங்களை பஸ் மின்னழுத்தங்களுடன் இணைக்கும்: I = Y_bus V. மூலைவிட்டம் Y_ii = பஸ் i-உடன் இணைந்த அட்மிட்டன்ஸ்களின் கூடுதல்; மற்றவை Y_ij = −y_ij. Z_bus = Y_bus-ன் நேர்மாறு. <b>சுமை ஓட்டம்</b> பஸ் மின்னழுத்தம், ஆற்றல் ஓட்டத்தைக் காணும். பஸ் வகைகள்: <b>ஸ்லாக்</b> (V, δ), <b>PV</b> (P, |V|), <b>PQ</b> (P, Q). முறைகள்: <b>காஸ்–சீடல்</b> (எளிது, மெதுவானது), <b>நியூட்டன்–ராப்சன்</b> (வேகமாக ஒருங்கும், அதிகம் பயன்படும்), <b>விரைவு பிரிப்பு</b>.',
 ['I = Y_bus V','Y_ii = Σ y_ik,  Y_ij = −y_ij'])
];
D['6-8']=[
S('Faults and symmetrical components','பிழைகள், சமச்சீர் கூறுகள்',
 'Fault types: <b>LG</b> (most common, ~70%), LL, LLG and <b>LLL</b> (symmetrical, rarest and usually most severe in a solid system). Any unbalanced set of phasors splits into <b>positive, negative and zero-sequence</b> sets: V_a = V₀ + V₁ + V₂, with operator a = 1∠120°. Sequence networks are connected: LG fault — all three in series; LL — positive and negative in parallel; LLG — all three in parallel. <b>LG fault current: I_f = 3E/(Z₁ + Z₂ + Z₀)</b>. A transformer’s zero-sequence path depends on grounding and connection. Fault level MVA = 1/Z_pu × MVA_base.',
 'பிழை வகைகள்: <b>LG</b> (மிகப் பொதுவானது ~70%), LL, LLG, <b>LLL</b> (சமச்சீர், அரிது, பொதுவாகக் கடுமை). சமச்சீரற்ற கட்டவெக்டர்கள் <b>நேர், எதிர், பூஜ்ய-வரிசை</b> கூறுகளாகப் பிரியும்: V_a = V₀ + V₁ + V₂; a = 1∠120°. LG பிழையில் மூன்றும் தொடர்; LL-ல் நேர், எதிர் இணை; LLG-ல் மூன்றும் இணை. <b>LG மின்னோட்டம்: I_f = 3E/(Z₁ + Z₂ + Z₀)</b>. மின்மாற்றியின் பூஜ்ய-வரிசை வழி தரை, இணைப்பைப் பொறுத்தது. பிழை நிலை MVA = (1/Z_pu) × MVA_base.',
 ['I_f(LG) = 3E / (Z₁ + Z₂ + Z₀)','Fault MVA = MVA_base / Z_pu'])
];
D['6-9']=[
S('Power system stability','மின்தொகுப்பு நிலைத்தன்மை',
 'Stability is the ability to remain in synchronism after a disturbance. <b>Steady-state</b> stability concerns small changes; the maximum transfer is <b>P_max = |E||V|/X</b> with P = P_max sin δ. <b>Transient stability</b> concerns large disturbances like faults. The <b>swing equation</b> is (H/πf) d²δ/dt² = P_m − P_e. The <b>equal-area criterion</b> says the accelerating area must equal the decelerating area for a stable single-machine infinite-bus system. <b>Critical clearing time</b> is the longest fault-clearing time that still keeps stability. Improvements: faster breakers, auto-reclosing, series compensation, higher excitation.',
 'தொந்தரவுக்குப் பின்னும் ஒத்தியங்கு நிலையில் இருப்பதே நிலைத்தன்மை. <b>நிலைத்த-நிலை</b> சிறு மாற்றங்களுக்கு; அதிகபட்ச ஆற்றல் <b>P_max = |E||V|/X</b>; P = P_max sin δ. <b>இடைநிலை நிலைத்தன்மை</b> பிழை போன்ற பெரிய தொந்தரவுக்கு. <b>ஸ்விங் சமன்பாடு</b> (H/πf) d²δ/dt² = P_m − P_e. <b>சம-பரப்பு விதி:</b> முடுக்கப் பரப்பு = தணிப்புப் பரப்பு எனில் நிலையானது. <b>நெருக்கடித் துடைப்பு நேரம்</b> என்பது நிலைத்தன்மையைத் தக்கவைக்கும் அதிகபட்ச பிழை நீக்க நேரம். மேம்பாடு: விரைவு பிரேக்கர், தானியங்கு மறுமூடல், தொடர் ஈடுசெய்தல், அதிக தூண்டல்.',
 ['P = (|E||V|/X) sin δ','Swing: (H/πf) δ″ = P_m − P_e'])
];
D['6-10']=[
S('Voltage and frequency control','மின்னழுத்த, அதிர்வெண் கட்டுப்பாடு',
 '<b>Frequency</b> is tied to active power balance: if generation < load, frequency falls. Control is by the <b>governor</b> (primary droop control, R = Δf/ΔP), and <b>AGC / load-frequency control</b> (secondary). <b>Voltage</b> is tied to reactive power. Control devices: AVR on generators, <b>OLTC</b> tap changing transformers, <b>shunt capacitors</b> (supply VAR), <b>shunt reactors</b> (absorb VAR at light load), <b>synchronous condensers</b>, <b>SVC</b> and <b>STATCOM</b>, and series capacitors to reduce line reactance.',
 '<b>அதிர்வெண்</b> செயல் ஆற்றல் சமநிலையுடன் தொடர்புடையது; உற்பத்தி < சுமை எனில் அதிர்வெண் குறையும். கட்டுப்பாடு: <b>கவர்னர்</b> (முதன்மை டிரூப் R = Δf/ΔP), <b>AGC / சுமை–அதிர்வெண் கட்டுப்பாடு</b> (இரண்டாம் நிலை). <b>மின்னழுத்தம்</b> மறுசெயல் ஆற்றலுடன் தொடர்புடையது. சாதனங்கள்: ஜெனரேட்டர் AVR, <b>OLTC</b> மின்மாற்றி, <b>பக்க மின்தேக்கிகள்</b> (VAR தரும்), <b>பக்க ரியாக்டர்</b> (குறைந்த சுமையில் VAR உறிஞ்சும்), <b>ஒத்தியங்கு மின்தேக்கி</b>, <b>SVC</b>, <b>STATCOM</b>, வரித் தடையைக் குறைக்கும் தொடர் மின்தேக்கி.',
 ['Droop R = Δf / ΔP'])
];
D['6-11']=[
S('Travelling waves','பயண அலைகள்',
 'A surge on a line travels at nearly the speed of light, v = 1/√(LC), with <b>surge impedance Z_c = √(L/C)</b> (about 400 Ω for overhead lines and 40 Ω for cables). At a junction, the voltage wave reflects and transmits: <b>reflection coefficient ρ = (Z_B − Z_A)/(Z_B + Z_A)</b> and transmission coefficient τ = 2Z_B/(Z_A + Z_B) = 1 + ρ. An open end (Z_B = ∞) doubles the voltage (ρ = +1); a short circuit (Z_B = 0) gives ρ = −1. Lightning arresters and shield wires protect against such surges.',
 'வரியில் மின்னதிர்வு ஒளிவேகத்துக்கு அருகில் செல்லும்; v = 1/√(LC); <b>அலைத் தடை Z_c = √(L/C)</b> (மேல்நிலை ~400 Ω, கேபிள் ~40 Ω). சந்திப்பில் மின்னழுத்த அலை பிரதிபலித்தும் கடந்தும் செல்லும்: <b>பிரதிபலிப்புக் குணகம் ρ = (Z_B − Z_A)/(Z_B + Z_A)</b>; கடத்துக் குணகம் τ = 2Z_B/(Z_A + Z_B) = 1 + ρ. திறந்த முனையில் (Z_B = ∞) மின்னழுத்தம் இரட்டிப்பு (ρ = +1); குறுக்கில் ρ = −1. மின்னல் தடுப்பான், காப்புக் கம்பி இவற்றைத் தடுக்கும்.',
 ['Z_c = √(L/C)','ρ = (Z_B − Z_A)/(Z_B + Z_A)'])
];
D['6-12']=[
S('Protection: relays and schemes','பாதுகாப்பு: ரிலேக்கள், திட்டங்கள்',
 'A protection system has CT/PT, relay, circuit breaker and DC supply. Desired qualities: <b>selectivity, speed, sensitivity, reliability</b>. Types: <b>overcurrent</b> (inverse, definite, IDMT with plug-setting and time-multiplier), <b>directional</b>, <b>distance (impedance/mho)</b> for lines (zone 1 = 80% of line, zone 2 = 120%), <b>differential</b> (compares currents in and out — transformers, generators, buses) and <b>Buchholz</b> (gas-operated relay for transformer internal faults). <b>PSM</b> = fault current / (CT ratio × plug setting).',
 'பாதுகாப்பு அமைப்பில் CT/PT, ரிலே, சர்க்யூட் பிரேக்கர், DC வழங்கல் உண்டு. தேவையான பண்புகள்: <b>தேர்ந்தெடுக்கும் திறன், வேகம், உணர்திறன், நம்பகத்தன்மை</b>. வகைகள்: <b>மிகை மின்னோட்டம்</b> (தலைகீழ், உறுதி, IDMT—plug setting, நேரப் பெருக்கி), <b>திசை</b>, வரிகளுக்கு <b>தொலைவு (மோ)</b> (மண்டலம் 1 = வரியின் 80%, மண்டலம் 2 = 120%), <b>வேறுபாட்டு</b> (உள்-வெளி மின்னோட்டம் ஒப்பீடு — மின்மாற்றி, ஜெனரேட்டர், பஸ்) மற்றும் <b>புக்ஹோல்ஸ்</b> (மின்மாற்றி உள்பிழைக்கு வாயு ரிலே). <b>PSM</b> = பிழை மின்னோட்டம் / (CT விகிதம் × plug setting).',
 ['PSM = I_fault / (CT ratio × plug setting)'])
];
D['6-13']=[
S('Circuit breakers and equipment protection','சர்க்யூட் பிரேக்கர், உபகரணப் பாதுகாப்பு',
 'A breaker must interrupt fault current by extinguishing the arc at a current zero. Types: <b>air-blast, oil (bulk, minimum oil), SF₆</b> (high dielectric strength, widely used for 132 kV and above), <b>vacuum</b> (for up to 33 kV) and air-break. <b>Rated breaking capacity</b> MVA = √3 V I_break. <b>Rate of rise of recovery voltage (RRRV)</b> and <b>restriking voltage</b> decide whether the arc re-ignites. Isolators open only without load. Surge protection uses <b>lightning arresters</b> (metal-oxide gapless ZnO) and earthing switches; transformers use Buchholz, differential and OLTC protections.',
 'பிரேக்கர் பிழை மின்னோட்டத்தை பூஜ்யப் புள்ளியில் வில்லை அணைத்துத் துண்டிக்க வேண்டும். வகைகள்: <b>காற்று-ஊதல், எண்ணெய் (பருமன், குறை எண்ணெய்), SF₆</b> (அதிக மின்கடத்தாத் திறன்; 132 kV மேல்), <b>வெற்றிடம்</b> (33 kV வரை), காற்றுத் துண்டிப்பு. <b>மதிப்பிட்ட துண்டிப்புத் திறன்</b> MVA = √3 V I_break. <b>RRRV</b>, <b>மீள் மின்னழுத்தம்</b> வில் மீண்டும் தோன்றுமா எனத் தீர்மானிக்கும். ஐசோலேட்டர் சுமையின்றி மட்டுமே திறக்கும். மின்னல் தடுப்பான் (உலோக ஆக்சைடு ZnO), தரைச் சுவிட்ச்; மின்மாற்றிக்கு புக்ஹோல்ஸ், வேறுபாட்டு, OLTC பாதுகாப்பு.',
 ['Breaking MVA = √3 V I_break'])
];
D['6-14']=[
S('Distribution, deregulation, energy audit','பகிர்மானம், தாராளமயமாக்கல், ஆற்றல் தணிக்கை',
 'Distribution is by <b>radial</b> (simple, cheap), <b>ring main</b> (supply from two sides, better reliability) or <b>interconnected</b> systems. Voltage drop on a distributor with concentrated load = I(R cos φ + X sin φ). <b>Tariffs:</b> flat rate, block rate, two-part (kW + kWh), three-part and <b>time-of-day (ToD)</b>. <b>Deregulation</b> separates generation, transmission and distribution; the Electricity Act 2003 enabled open access. An <b>energy audit</b> identifies saving opportunities; <b>ABC</b> (AT&C) losses are measured, and measures include power factor correction, efficient motors, VFDs and LED lighting.',
 'பகிர்மானம் <b>கதிர்</b> (எளிது, மலிவு), <b>வளைய பிரதான</b> (இரு பக்க வழங்கல்; நம்பகம் அதிகம்), <b>இணைந்த</b> அமைப்பு. குவிந்த சுமையில் மின்னழுத்த வீழ்ச்சி = I(R cos φ + X sin φ). <b>கட்டணம்:</b> நிலையான, தொகுதி, இரு-பகுதி (kW + kWh), மூன்று-பகுதி, <b>நேர-அடிப்படை (ToD)</b>. <b>தாராளமயமாக்கல்</b> உற்பத்தி, செலுத்து, பகிர்மானத்தைப் பிரிக்கும்; மின்சாரச் சட்டம் 2003 திறந்த அணுகலை அனுமதித்தது. <b>ஆற்றல் தணிக்கை</b> சேமிப்பு வாய்ப்புகளைக் காணும்; AT&C இழப்பு அளக்கப்படும்; pf திருத்தம், திறன்மிகு மோட்டார், VFD, LED இவை நடவடிக்கைகள்.')
];
D['6-15']=[
S('Solving Unit VI numericals','அலகு VI கணக்குகள்',
 '<ul><li>Per-unit: write base values first, convert every element, then solve and convert back.</li><li>Faults: draw the three sequence networks and join them as per fault type.</li><li>Stability: P_max = EV/X; use equal-area criterion for critical angle.</li><li>Transmission: choose short, medium or long model by length; use ABCD constants.</li><li>Protection: compute PSM and use the IDMT time formula t = TMS × 0.14/(PSM^0.02 − 1) for normal inverse.</li></ul>',
 '<ul><li>அலகு-அளவு: முதலில் அடிப்படை மதிப்புகள், அனைத்தையும் மாற்றி தீர்த்து மீண்டும் உண்மை மதிப்புக்கு.</li><li>பிழைகள்: மூன்று வரிசை வலைகளை வரைந்து பிழை வகைப்படி இணைக்கவும்.</li><li>நிலைத்தன்மை: P_max = EV/X; நெருக்கடிக் கோணத்துக்கு சம-பரப்பு விதி.</li><li>செலுத்தம்: நீளத்தைப் பொறுத்து குறுகிய/நடுத்தர/நீண்ட மாதிரி; ABCD மாறிலிகள்.</li><li>பாதுகாப்பு: PSM கண்டு IDMT சூத்திரம் t = TMS × 0.14/(PSM^0.02 − 1).</li></ul>')
];
})(window.DEEP);
