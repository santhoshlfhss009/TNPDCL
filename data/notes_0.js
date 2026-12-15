/* Foundation lessons (from zero). Key '0-n'. Written for this site. */
window.NOTES=window.NOTES||{};
(function(N){
N['0-1']={title:'Charge, current and voltage: what electricity is',
intro:'Everything is made of atoms. Some materials (metals) let outer electrons move freely. When these electrons are pushed in one direction, we get an electric current. The push is the voltage. Think of water in a pipe: current is the flow rate, voltage is the pressure, resistance is how narrow the pipe is.',
points:['Charge Q is measured in coulomb (C). One electron carries 1.6 × 10⁻¹⁹ C.','Current I = charge per second = Q/t. Unit: ampere (A). 1 A = 1 C/s.','Voltage V = energy per unit charge = W/Q. Unit: volt (V). 1 V = 1 J/C.','Conventional current flows from + to −. The electrons actually move from − to +.','Conductors (copper, aluminium) have many free electrons. Insulators (rubber, glass, PVC) have almost none. Semiconductors (silicon) are in between.','Ammeter goes in series with the circuit. Voltmeter goes in parallel across the component.'],
formulas:['I = Q/t','V = W/Q','Q = I × t'],
worked:[{q:'A current of 5 A flows for 2 minutes. How much charge passes?',steps:['t = 2 × 60 = 120 s','Q = I × t = 5 × 120'],a:'600 C'}],
traps:['Convert minutes and hours to seconds before using Q = I t.','Current direction (conventional) is opposite to electron flow.'],
tamil:'மின்னோட்டம் = நொடிக்கு பாயும் மின்சுமை (I = Q/t). மின்னழுத்தம் என்பது தள்ளும் விசை.'};
N['0-2']={title:'Resistance and Ohm’s law',
intro:'Resistance is how much a material opposes current. Ohm’s law says that for a resistor at constant temperature, the current is proportional to the voltage across it: V = I × R.',
points:['Unit of resistance: ohm (Ω). 1 Ω = 1 V/A.','R = ρL/A. Longer wire: more R. Thicker wire (bigger A): less R. ρ (resistivity) depends on the material.','Conductance G = 1/R, unit siemens (S).','Temperature: metals have positive temperature coefficient (R rises with temperature). Carbon, semiconductors and insulators: R falls with temperature.','Colour code gives resistor values; the tolerance band tells the allowed error.','Doubling the length of a wire doubles R. Doubling the diameter divides R by 4.'],
formulas:['V = IR','R = ρL/A','Rt = R0(1 + αΔt)'],
worked:[{q:'A heater element draws 4 A on 230 V. Find its resistance.',steps:['R = V/I = 230/4'],a:'57.5 Ω'}],
traps:['Stretching a wire to double its length makes its area half, so R becomes 4 times, not 2 times (volume stays the same).','Ohm’s law does not hold for diodes or lamps whose resistance changes with temperature.'],
tamil:'V = I × R. கம்பி நீளமாக இருந்தால் தடை அதிகம்; தடிமனாக இருந்தால் தடை குறைவு.'};
N['0-3']={title:'Power and energy, and reading your bill',
intro:'Power is how fast energy is used. Energy is power multiplied by time. The electricity bill is charged in units: 1 unit = 1 kWh.',
points:['P = V × I = I²R = V²/R. Unit: watt (W). 1 W = 1 J/s.','Energy W = P × t. Unit: joule (J) or kWh. 1 kWh = 3.6 × 10⁶ J.','1 HP (mechanical) = 746 W.','Units consumed = (watts × hours)/1000.','Efficiency η = output power / input power × 100%. Losses = input − output.','Heating effect: H = I²Rt joules (Joule’s law). This is why cables heat up and why fuses melt.'],
formulas:['P = VI = I²R = V²/R','E = P t','η = Pout/Pin','1 kWh = 3.6 MJ'],
worked:[{q:'A 1000 W heater runs 3 hours daily for 30 days. Units used?',steps:['Energy/day = 1 kW × 3 h = 3 kWh','For 30 days: 3 × 30'],a:'90 units'}],
traps:['Do not mix W and kW: divide by 1000 once.','A 100 W bulb on half the voltage uses one quarter of the power (P ∝ V²), not half.'],
tamil:'1 யூனிட் = 1 kWh = 1000 W × 1 மணி நேரம்.'};
N['0-4']={title:'Series and parallel connections',
intro:'Components can be joined end to end (series) or side by side (parallel). Knowing the rules for each gets you through most basic circuit questions.',
points:['Series: same current everywhere. Voltages add. Rtotal = R1 + R2 + …','Parallel: same voltage across each branch. Currents add. 1/Rtotal = 1/R1 + 1/R2 + …','Two resistors in parallel: R = R1R2/(R1+R2). Equal resistors: R/n.','In series, one open circuit stops the whole loop (old festival lights). In parallel, branches work independently (house wiring).','Household appliances are connected in parallel.','Ammeter has very low resistance; voltmeter has very high resistance.'],
formulas:['Rs = R1 + R2 + R3','1/Rp = 1/R1 + 1/R2 + 1/R3','Rp(two) = R1R2/(R1+R2)'],
worked:[{q:'Find the resistance of 12 Ω and 6 Ω in parallel.',steps:['R = (12 × 6)/(12 + 6) = 72/18'],a:'4 Ω'}],
traps:['Parallel total is always smaller than the smallest resistor.','For capacitors the rules are swapped: parallel adds, series reciprocal-adds.'],
tamil:'தொடரில் தடைகள் கூடும்; இணையில் மொத்த தடை குறையும்.'};
N['0-5']={title:'Magnetism and electromagnetic induction',
intro:'A current-carrying wire creates a magnetic field. A changing magnetic field creates a voltage. These two facts are behind every motor, generator and transformer you will study in Units IV and V.',
points:['Magnetic flux Φ in weber (Wb). Flux density B = Φ/A in tesla (T).','Right-hand thumb rule gives the direction of the field around a current.','Faraday’s law: induced emf e = N dΦ/dt. More turns or faster change gives more emf.','Lenz’s law: the induced emf opposes the change that caused it (hence the minus sign).','Fleming’s right-hand rule: generator (find emf direction). Fleming’s left-hand rule: motor (find force direction).','Force on a conductor: F = B I L (when the wire is perpendicular to the field).','Self inductance L: emf = L di/dt. Unit: henry (H).'],
formulas:['e = N dΦ/dt','F = BIL','e = BLv (conductor moving in a field)','Energy in inductor = ½LI²'],
worked:[{q:'A conductor 0.5 m long moves at 10 m/s across a field of 0.8 T. Induced emf?',steps:['e = B L v = 0.8 × 0.5 × 10'],a:'4 V'}],
traps:['Motor uses the left hand; generator uses the right hand.','A steady (unchanging) flux induces no emf.'],
tamil:'மாறும் காந்தப்பாயம் மின்னழுத்தத்தை உருவாக்கும் (ஃபாரடே விதி). அதுவே ஜெனரேட்டர், டிரான்ஸ்பார்மர் தத்துவம்.'};
N['0-6']={title:'DC, AC, frequency and the three-phase idea',
intro:'DC (battery) has a constant direction. AC (grid supply) reverses direction many times a second in a sine wave. India’s grid uses 50 Hz. Power stations generate three-phase AC because it is more economical to transmit and gives smooth power.',
points:['Frequency f = cycles per second (Hz). Time period T = 1/f. In India f = 50 Hz, T = 20 ms.','v = Vm sin(ωt), ω = 2πf (rad/s).','The RMS value is the DC value that gives the same heating. RMS = Vm/√2. A 230 V supply has a peak of about 325 V.','Three-phase: three voltages of the same size, 120° apart. Line voltage = √3 × phase voltage in star (415 V line, 240 V phase).','Why AC for transmission: transformers can step voltage up (less current, less loss) and down easily. DC cannot use a simple transformer.','Why three-phase: uses less conductor material for the same power, gives constant power and self-starting motors.'],
formulas:['T = 1/f','ω = 2πf','Vrms = Vm/√2','VL = √3 Vph (star)'],
worked:[{q:'Peak voltage of a supply is 311 V. Find the RMS value.',steps:['Vrms = 311/√2 = 311/1.414'],a:'≈ 220 V'}],
traps:['Meters and ratings (230 V) are always RMS values.','Frequency of the supply stays the same through a transformer.'],
tamil:'இந்தியாவில் 50 Hz, ஒரு சுழற்சி 20 ms. RMS = உச்சம்/√2.'};
N['0-7']={title:'Units, prefixes and conversions',
intro:'Many wrong answers come from unit mistakes, not from the physics. Learn the prefixes and the SI units once and you will save marks in every unit.',
points:['Prefixes: kilo 10³, mega 10⁶, giga 10⁹, milli 10⁻³, micro 10⁻⁶, nano 10⁻⁹, pico 10⁻¹².','Convert first: mH → H (×10⁻³), µF → F (×10⁻⁶), kV → V (×10³), MVA → VA (×10⁶).','Units: voltage volt, current ampere, resistance ohm, capacitance farad, inductance henry, power watt, energy joule, frequency hertz, flux weber, flux density tesla, magnetomotive force ampere-turn.','VA is apparent power, W is real power, VAR is reactive power. Never mix them.','Per-unit and percentage values are ratios with no unit.'],
formulas:['1 kWh = 3.6 × 10⁶ J','1 HP = 746 W','1 Wb = 10⁸ lines (maxwell)'],
worked:[{q:'Convert 2500 µF into farad and 0.4 mH into henry.',steps:['2500 µF = 2500 × 10⁻⁶ F = 2.5 × 10⁻³ F','0.4 mH = 0.4 × 10⁻³ H'],a:'2.5 mF and 4 × 10⁻⁴ H'}],
traps:['Capacitance in µF but formulas need F.','Mega is 10⁶ and milli is 10⁻³: not interchangeable.'],
tamil:'கணக்கு போடுவதற்கு முன் எல்லா அலகுகளையும் SI அலகுக்கு மாற்றுங்கள்.'};
N['0-8']={title:'Maths you need: algebra, trigonometry, complex numbers, exponentials',
intro:'You need only a small toolbox: solve two equations in two unknowns, sine/cosine of common angles, simple complex numbers (for AC phasors) and the exponential (for transients).',
points:['Two-equation solving (substitution/elimination) is used in mesh and nodal analysis.','sin30 = 0.5, cos30 = 0.866, sin45 = cos45 = 0.707, sin60 = 0.866, cos60 = 0.5, tan45 = 1. cos0 = 1, cos90 = 0.','In a right triangle: sin = opp/hyp, cos = adj/hyp, tan = opp/adj. Pythagoras: h² = a² + b².','Complex number z = a + jb has magnitude √(a² + b²) and angle tan⁻¹(b/a). j² = −1. Multiply magnitudes and add angles; divide magnitudes and subtract angles.','Rectangular to polar: use it for Z = R + jX. Polar to rectangular: a = r cosθ, b = r sinθ.','e⁻¹ = 0.368, 1 − e⁻¹ = 0.632. After 5 time constants e⁻⁵ ≈ 0.007.','Percentage change and ratio problems (efficiency, regulation) are plain arithmetic: practise them without a calculator.'],
formulas:['|a + jb| = √(a² + b²)','θ = tan⁻¹(b/a)','sin²θ + cos²θ = 1','e^(jθ) = cosθ + j sinθ'],
worked:[{q:'Find the magnitude and angle of Z = 3 + j4.',steps:['|Z| = √(9 + 16) = 5','θ = tan⁻¹(4/3)'],a:'5 ∠ 53.1°'}],
traps:['tan⁻¹ of a negative real part needs the correct quadrant.','j² = −1, so 1/j = −j.'],
tamil:'3 + j4 = 5∠53.1°. இது AC கணக்குகளுக்கு அடிப்படை.'};
})(window.NOTES);
