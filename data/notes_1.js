/* Concept notes, Unit I (written for this site). Key: 'unit-topic' */
window.NOTES=window.NOTES||{};
(function(N){
N['1-1']={title:'Circuit elements, KVL and KCL',
intro:'Every circuit problem starts with two laws. KCL says current into a node equals current out (charge is conserved). KVL says the voltages around any closed loop add to zero (energy is conserved). Resistors obey v = iR, inductors v = L di/dt and capacitors i = C dv/dt.',
points:['Series: same current, voltages add, resistances add. Parallel: same voltage, currents add, conductances add.','Voltage divider (series): the bigger resistor gets the bigger share of voltage. Current divider (parallel): the smaller resistor gets the bigger share of current.','An ideal voltage source has zero internal resistance (short it to deactivate). An ideal current source has infinite resistance (open it to deactivate).','Inductor: acts as a short for DC at steady state. Capacitor: acts as an open circuit for DC at steady state.','Source transformation: voltage source Vs with series R equals current source Vs/R with parallel R.'],
formulas:['P = VI = I²R = V²/R','Energy in L = ½LI², in C = ½CV²','Series C: 1/C = Σ1/C; parallel C: C = ΣC','Delta→star: R_Y = (product of two adjacent delta arms)/(sum of delta arms)'],
worked:[{q:'A 24 V source feeds 4 Ω in series with (6 Ω ∥ 3 Ω). Find the source current.',steps:['6 Ω ∥ 3 Ω = (6×3)/(6+3) = 2 Ω','Total R = 4 + 2 = 6 Ω','I = 24/6'],a:'4 A'}],
traps:['Parallel resistance is always less than the smallest branch.','Do not use the current-divider formula with the resistor itself in the numerator: it is the other resistor.','Capacitors in series combine like resistors in parallel.'],
tamil:'தொடரில் (series) மின்னோட்டம் ஒன்றே; இணையில் (parallel) மின்னழுத்தம் ஒன்றே.'};
N['1-2']={title:'Mesh and nodal analysis',
intro:'Mesh analysis writes KVL around independent loops and solves for loop currents. Nodal analysis writes KCL at nodes and solves for node voltages. Choose the method with fewer equations.',
points:['Number of nodal equations = N − 1. Number of independent meshes = b − n + 1.','Current source in a mesh: that mesh current is known (or form a supermesh if the source is shared).','Voltage source between two non-reference nodes: form a supernode, add the equation V_a − V_b = Vs.','Matrix forms: [R][I] = [V] for mesh, [G][V] = [I] for nodal. Both matrices are symmetric for networks without dependent sources.'],
formulas:['Nodal: Σ(V_k − V_node)/R = 0','Mesh: Σ R·I = Σ V (with signs by loop direction)','Node voltage with one current source I into R1∥R2 to ground: V = I·(R1∥R2)'],
worked:[{q:'A 6 A source feeds a node with 4 Ω and 12 Ω to ground. Find the node voltage.',steps:['G = 1/4 + 1/12 = 1/3 S','V = I/G = 6 × 3'],a:'18 V'}],
traps:['Many voltage sources: prefer nodal. Many current sources: prefer mesh.','Sign errors: pick one loop direction (clockwise) for all meshes.'],
tamil:'N node இருந்தால் N−1 சமன்பாடுகள்; b−n+1 mesh சமன்பாடுகள்.'};
N['1-3']={title:'Network theorems (DC and AC)',
intro:'Theorems turn a complicated network into something simple. Superposition handles several sources, Thevenin/Norton reduce everything seen by a load to one source and one resistance, and maximum power transfer tells you the best load.',
points:['Superposition: linear circuits only; deactivate other sources (voltage → short, current → open). Not valid for power.','Thevenin: Vth = open-circuit voltage; Rth = resistance looking back with sources deactivated (or Vth/Isc).','Norton: IN = short-circuit current; RN = Rth. Vth = IN·RN.','Maximum power transfer: RL = Rth (DC), ZL = Zth* (AC, conjugate). Efficiency at that point is only 50%.','Reciprocity: in a linear passive network, swapping source and ammeter gives the same reading. Millman combines parallel voltage sources. Tellegen: Σ v·i = 0 over a network.'],
formulas:['Pmax = Vth²/(4Rth)','Vth = V·R2/(R1+R2) for a source V, series R1, load across R2','Rth = R1 ∥ R2 in that case'],
worked:[{q:'Vth = 30 V, Rth = 20 Ω. Maximum load power?',steps:['RL = 20 Ω','Pmax = 30²/(4×20) = 900/80'],a:'11.25 W'}],
traps:['In Thevenin resistance, deactivate only independent sources, not dependent ones.','Max power transfer is not max efficiency: efficiency is 50%.'],
tamil:'RL = Rth ஆக இருந்தால் அதிகபட்ச சக்தி; திறன் 50%.'};
N['1-4']={title:'Sinusoidal steady state',
intro:'In AC circuits we use phasors: magnitude (RMS) and phase. Inductors lead voltage by 90° (current lags), capacitors lag (current leads). Impedance Z = R + jX combines them.',
points:['RMS = Vm/√2 = 0.707Vm. Average over a half cycle = 2Vm/π = 0.637Vm. Form factor = 1.11, peak factor = 1.414.','XL = ωL = 2πfL (rises with frequency). XC = 1/(ωC) (falls with frequency).','Series RL: Z = √(R² + XL²), pf = R/Z lagging. Series RC: pf leading.','Waveform with DC offset: Vrms² = Vdc² + (Vm²)/2.','Admittance Y = 1/Z = G + jB. Parallel branches add admittances.'],
formulas:['Z = R + j(XL − XC), |Z| = √(R² + X²)','φ = tan⁻¹(X/R)','ω = 2πf','Vrms² = Vdc² + Vm²/2'],
worked:[{q:'R = 3 Ω and XL = 4 Ω on 100 V. Find current and pf.',steps:['Z = √(9+16) = 5 Ω','I = 100/5 = 20 A','pf = 3/5 = 0.6 lagging'],a:'20 A, 0.6 lagging'}],
traps:['Meters read RMS, not peak.','Add reactances (X) not impedances, in series.'],
tamil:'RMS = உச்சம்/√2; XL = 2πfL, XC = 1/2πfC.'};
N['1-5']={title:'AC power and power factor',
intro:'Real power P (watts) does work. Reactive power Q (VAR) shuttles between source and L/C. Apparent power S (VA) = V·I. They form the power triangle: S² = P² + Q². Power factor = cosφ = P/S.',
points:['P = VI cosφ, Q = VI sinφ, S = VI.','Low pf means more current for the same real power: bigger losses and cable size. Utilities penalise it.','pf correction: add shunt capacitors to supply the lagging reactive power. Real power is unchanged.','Capacitor kVAR needed = P(tanφ1 − tanφ2). Capacitance C = Qc/(ωV²).','Maximum power transfer in AC needs ZL = Zth*.'],
formulas:['Qc = P(tanφ1 − tanφ2)','pf = P/S = R/Z','S = √(P² + Q²)'],
worked:[{q:'100 kW at 0.8 lagging is corrected to unity pf. Capacitor kVAR?',steps:['cosφ1 = 0.8 → tanφ1 = 0.75','Qc = 100 × (0.75 − 0)'],a:'75 kVAR'}],
traps:['pf correction lowers the line current, but the load current is unchanged.','Do not use cosφ2 = 1 − cosφ1; always use tan.'],
tamil:'பவர் பேக்டர் சரிசெய்ய capacitor; Qc = P(tanφ1 − tanφ2).'};
N['1-6']={title:'Resonance',
intro:'Resonance occurs when XL = XC. At that frequency the circuit looks purely resistive. Series resonance gives minimum impedance and maximum current. Parallel (tank) resonance gives maximum impedance.',
points:['f0 = 1/(2π√(LC)).','Series: Z = R, current is maximum and in phase with voltage. Q = XL/R = (1/R)√(L/C). Voltage across L or C = Q × supply voltage (voltage magnification).','Bandwidth BW = f0/Q = f2 − f1. Higher Q means a sharper, narrower response.','Parallel (ideal): impedance is infinite, line current is minimum. Practical coil: Zr ≈ L/(CR).','Half-power frequencies: current falls to 0.707 of its maximum.'],
formulas:['f0 = 1/(2π√LC)','Q = XL/R','BW = f0/Q','Zr(parallel) ≈ L/(CR)'],
worked:[{q:'L = 1 mH, C = 10 µF. Find f0.',steps:['LC = 10⁻³ × 10⁻⁵ = 10⁻⁸','√LC = 10⁻⁴','f0 = 1/(2π×10⁻⁴)'],a:'≈ 1591 Hz'}],
traps:['Series resonance: low impedance. Parallel resonance: high impedance. Do not mix them up.','The resonant frequency does not depend on R.'],
tamil:'தொடர் அதிர்வில் மின்னோட்டம் அதிகபட்சம்; இணை அதிர்வில் மின்தடை அதிகபட்சம்.'};
N['1-7']={title:'Transient response (RL, RC, RLC)',
intro:'When a switch operates, currents and voltages move from the old steady state to a new one. The speed is set by the time constant τ. Inductor current and capacitor voltage cannot jump.',
points:['τ(RL) = L/R, τ(RC) = RC. After 5τ the transient is over (99.3%).','General first-order solution: x(t) = x(∞) + [x(0⁺) − x(∞)] e^(−t/τ).','Charging RC: vC = V(1 − e^(−t/τ)). At t = τ it reaches 63.2%.','Series RLC: ζ = (R/2)√(C/L). ζ > 1 overdamped, ζ = 1 critical, ζ < 1 underdamped, R = 0 undamped (oscillation).','Initial conditions: inductor ≈ open at t = 0⁺ if its initial current is zero; capacitor ≈ short if initially uncharged.'],
formulas:['i(t) = I(1 − e^(−t/τ)) for RL charging','ζ = (R/2)√(C/L)','ωd = ωn√(1 − ζ²)'],
worked:[{q:'RL: R = 10 Ω, L = 2 H, step of 20 V. Final current and τ?',steps:['I(∞) = 20/10 = 2 A','τ = L/R = 2/10'],a:'2 A, 0.2 s'}],
traps:['Time constant of RL is L/R, not R/L.','At t = 0⁺ use continuity of iL and vC only.'],
tamil:'τ(RL) = L/R, τ(RC) = RC; 5τ-க்குப் பிறகு நிலையான நிலை.'};
N['1-8']={title:'Two-port networks',
intro:'A two-port is a black box with an input pair and an output pair. Its behaviour is described by a set of four parameters: Z, Y, ABCD (transmission) or h.',
points:['Z-parameters: V1 = Z11 I1 + Z12 I2, V2 = Z21 I1 + Z22 I2. Z11 = V1/I1 with port 2 open.','Y-parameters: Y11 = I1/V1 with port 2 shorted.','ABCD: V1 = A V2 − B I2, I1 = C V2 − D I2. Cascading networks: multiply ABCD matrices.','Reciprocal: Z12 = Z21, Y12 = Y21, AD − BC = 1. Symmetrical: A = D (and Z11 = Z22).','Series Z: A = 1, B = Z, C = 0, D = 1. Shunt Y: A = 1, B = 0, C = Y, D = 1.'],
formulas:['T-network: Z11 = Ra + Rc, Z12 = Rc, Z22 = Rb + Rc','AD − BC = 1 (reciprocal)'],
worked:[{q:'T-network arms 10 Ω, 3 Ω and shunt 4 Ω. Z11?',steps:['Z11 = Ra + Rc = 10 + 4'],a:'14 Ω'}],
traps:['Cascade → multiply ABCD. Parallel → add Y. Series → add Z.'],
tamil:'Reciprocal என்றால் Z12 = Z21 மற்றும் AD − BC = 1.'};
N['1-9']={title:'Three-phase circuits',
intro:'Three equal voltages 120° apart. Balanced loads draw equal currents and the neutral current is zero. Star and delta are the two connections.',
points:['Star: VL = √3 Vph, IL = Iph. Delta: VL = Vph, IL = √3 Iph.','Power (any connection, balanced): P = √3 VL IL cosφ, Q = √3 VL IL sinφ, S = √3 VL IL.','Delta ↔ star for equal arms: R_Y = R_Δ/3.','Two-wattmeter method: P = W1 + W2. pf angle: tanφ = √3 (W1 − W2)/(W1 + W2). W1 = W2 → pf = 1; one meter zero → pf = 0.5; one negative → pf < 0.5.','Phase sequence RYB is positive; interchanging two lines reverses it.'],
formulas:['P = √3 VL IL cosφ','W1 = VL IL cos(30° − φ), W2 = VL IL cos(30° + φ)'],
worked:[{q:'Balanced load: 400 V, 10 A, pf 0.8. Power?',steps:['P = 1.732 × 400 × 10 × 0.8'],a:'≈ 5.54 kW'}],
traps:['The angle φ in cosφ is the angle between phase voltage and phase current, not line quantities.','Delta load across a given line voltage draws 3 times the power of the same resistors in star.'],
tamil:'Star: VL = √3 Vph; Delta: IL = √3 Iph.'};
N['1-10']={title:'Unit I problem-solving method',
intro:'For numericals, follow the same routine every time: draw, label, pick the law, solve, sanity-check.',
points:['Draw the circuit and mark known values. Convert units first (mH → H, µF → F).','Pick the shortest tool: divider for two resistors, Thevenin for a changing load, power triangle for pf problems.','Check: parallel resistance below the smallest branch? pf between 0 and 1? current in a series loop equal everywhere?','Eliminate options: units and magnitude often kill two of the four choices.','Practise with the timed tests: 25 questions in this unit means about 25 × 54 s per question.'],
formulas:['Voltage divider: V·R2/(R1+R2)','Current divider: I·R_other/(R1+R2)','Pmax = Vth²/(4Rth)','f0 = 1/(2π√LC)','Qc = P(tanφ1 − tanφ2)'],
worked:[],traps:['Use the Mistakes page to re-do wrong questions until they leave the list.'],tamil:'முதலில் அலகுகளை மாற்றுங்கள்; பிறகு சூத்திரம்.'};
})(window.NOTES);
