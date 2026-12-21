/* Basic-level questions for Unit I (foundations). Hand written. */
(function(){var Q=window.QB_ADD;
// Lesson 1: charge, current, voltage
Q(1,1,'E',"The SI unit of electric charge is:",["Ampere","Coulomb","Volt","Weber"],1,"Charge is measured in coulomb (C). 1 A = 1 C/s.");
Q(1,1,'E',"The charge on one electron is about:",["1.6 × 10⁻¹⁹ C","1.6 × 10⁻³¹ C","9.1 × 10⁻¹⁹ C","1.6 × 10¹⁹ C"],0,"Electron charge magnitude e = 1.6 × 10⁻¹⁹ C (9.1 × 10⁻³¹ kg is its mass).");
Q(1,1,'E',"A current of 3 A flows for 10 s. The charge that passes is:",["0.3 C","3.3 C","13 C","30 C"],3,"Q = I t = 3 × 10 = 30 C.");
Q(1,1,'E',"One volt is equal to:",["1 J/C","1 C/J","1 A/s","1 W·A"],0,"Voltage is energy per unit charge: 1 V = 1 J/C.");
Q(1,1,'E',"An ammeter is connected:",["In parallel with the load","In series with the load","Across the supply only","Across a capacitor only"],1,"An ammeter has very low resistance and is placed in series to measure the current through it.");
Q(1,1,'E',"A voltmeter should have:",["Very low resistance","Zero resistance","Very high resistance","Resistance equal to the load"],2,"A voltmeter is placed in parallel and must draw almost no current, so its resistance is very high.");
Q(1,1,'E',"Which of the following is a good insulator?",["Copper","Silver","Aluminium","PVC"],3,"PVC has almost no free electrons; the other three are metals.");
Q(1,1,'E',"Conventional current direction is from:",["Negative to positive terminal","Positive to negative terminal","Ground to neutral","Neutral to phase"],1,"Conventional current flows + to −, while the electrons move − to +.");
// Lesson 2: Ohm's law, resistance
Q(1,1,'E',"If the voltage across a fixed resistor is doubled, the current becomes:",["Half","The same","Double","Four times"],2,"By Ohm's law I = V/R, so I is proportional to V.");
Q(1,1,'E',"A 230 V supply drives 2 A through a heater. Its resistance is:",["115 Ω","460 Ω","57.5 Ω","2 Ω"],0,"R = V/I = 230/2 = 115 Ω.");
Q(1,1,'M',"A wire of resistance R is stretched to double its length (volume constant). The new resistance is:",["R/2","2R","4R","R"],2,"Length doubles, area halves: R = ρL/A becomes 2 × 2 = 4 times.");
Q(1,1,'E',"The unit of conductance is:",["Ohm","Mho or siemens","Farad","Henry"],1,"G = 1/R is measured in siemens (S), formerly mho.");
Q(1,1,'E',"The resistance of a pure metal conductor with rising temperature:",["Decreases","Increases","Remains constant","Becomes zero"],1,"Metals have a positive temperature coefficient; R rises with temperature.");
Q(1,1,'E',"Resistance of a conductor is directly proportional to:",["Its area of cross-section","Its length","The square of its area","The applied voltage"],1,"R = ρL/A: proportional to length and inversely proportional to area.");
Q(1,1,'M',"The resistance of a wire of diameter d is R. If the diameter is doubled with the same length and material, the resistance becomes:",["R/2","R/4","2R","4R"],1,"Area ∝ d², so doubling d makes the area 4 times and R becomes R/4.");
Q(1,1,'E',"Which material has a negative temperature coefficient of resistance?",["Copper","Aluminium","Carbon","Silver"],2,"Carbon and semiconductors lose resistance as temperature rises.");
// Lesson 3: power and energy
Q(1,1,'E',"The power consumed by a 10 Ω resistor carrying 3 A is:",["30 W","90 W","9 W","300 W"],1,"P = I²R = 9 × 10 = 90 W.");
Q(1,1,'E',"One unit of electrical energy (kWh) equals:",["3600 J","36000 J","3.6 × 10⁶ J","746 J"],2,"1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J.");
Q(1,1,'E',"A 60 W bulb works for 5 hours. The energy used is:",["0.3 kWh","3 kWh","12 kWh","0.12 kWh"],0,"E = 60 × 5 = 300 Wh = 0.3 kWh.");
Q(1,1,'E',"1 horsepower (mechanical) in watts is:",["100","476","746","1000"],2,"1 HP = 746 W.");
Q(1,1,'M',"A lamp rated 230 V is run at 115 V. Assuming constant resistance, its power becomes:",["Half","One quarter","Double","Same"],1,"P = V²/R, so halving V gives one quarter of the power.");
Q(1,1,'E',"A motor takes 2 kW and delivers 1.6 kW. Its efficiency is:",["125%","80%","60%","20%"],1,"η = 1.6/2 = 0.8 = 80%.");
Q(1,1,'E',"Heat produced in a resistor is proportional to:",["I","I²","1/I","I³"],1,"Joule's law H = I²Rt.");
Q(1,1,'E',"A 2 kW heater runs for 4 hours a day for 30 days. The units consumed are:",["8","60","120","240"],3,"2 kW × 4 h × 30 = 240 kWh = 240 units.");
// Lesson 4: series-parallel basics
Q(1,1,'E',"In a series circuit, which quantity is the same in every component?",["Voltage","Current","Power","Resistance"],1,"A series loop has only one path, so the same current flows through every element.");
Q(1,1,'E',"Household appliances are connected in:",["Series","Parallel","Series-parallel with a fuse in each","Delta"],1,"In parallel, each appliance gets the full supply voltage and works independently.");
Q(1,1,'E',"The equivalent resistance of 4 Ω and 4 Ω in series is:",["2 Ω","4 Ω","8 Ω","16 Ω"],2,"Series: 4 + 4 = 8 Ω.");
Q(1,1,'E',"Two 20 Ω resistors in parallel are equivalent to:",["40 Ω","10 Ω","20 Ω","5 Ω"],1,"Equal resistors in parallel: R/n = 20/2 = 10 Ω.");
Q(1,1,'E',"The total resistance of a parallel circuit is always:",["Larger than the largest branch","Equal to the sum","Smaller than the smallest branch","Equal to the average"],2,"Each added path lowers the total resistance.");
Q(1,1,'E',"Three resistors 2 Ω, 3 Ω and 6 Ω are in parallel. The equivalent is:",["11 Ω","1 Ω","2 Ω","0.5 Ω"],1,"1/R = 1/2 + 1/3 + 1/6 = 1, so R = 1 Ω.");
Q(1,1,'M',"A 100 W and a 40 W bulb (both 230 V) are connected in series across 230 V. Which glows brighter?",["The 100 W bulb","The 40 W bulb","Both equally","Neither glows"],1,"The 40 W bulb has the higher resistance (R = V²/P). In series the same current gives P = I²R, which is larger for the bigger R.");
Q(1,1,'E',"A 9 V battery is connected across 3 Ω and 6 Ω in series. The current is:",["1 A","3 A","0.5 A","2 A"],0,"I = 9/(3 + 6) = 1 A.");
// Lesson 5: magnetism and induction (into Unit I topic 4/AC & basic)
Q(1,4,'E',"The SI unit of magnetic flux is:",["Tesla","Weber","Henry","Gauss"],1,"Flux is in weber (Wb); flux density is in tesla (T = Wb/m²).");
Q(1,4,'E',"Faraday's law states that the induced emf is proportional to:",["The flux","The rate of change of flux linkage","The resistance of the coil","The current in the coil"],1,"e = N dΦ/dt.");
Q(1,4,'E',"Lenz's law says that the induced emf:",["Aids the change that produces it","Opposes the change that produces it","Is always zero","Is always maximum"],1,"The minus sign in e = −N dΦ/dt shows opposition to the change.");
Q(1,4,'E',"Which rule gives the direction of induced emf in a generator?",["Fleming's left-hand rule","Fleming's right-hand rule","Maxwell's cork-screw rule only","Ampere's law only"],1,"Right hand: generator. Left hand: motor.");
Q(1,4,'E',"A conductor 2 m long carries 5 A at right angles to a 0.4 T field. The force is:",["2 N","4 N","8 N","10 N"],1,"F = B I L = 0.4 × 5 × 2 = 4 N.");
Q(1,4,'E',"The unit of inductance is:",["Farad","Henry","Weber","Siemens"],1,"Inductance L is measured in henry (H).");
Q(1,4,'E',"A magnet moved steadily at constant speed inside a coil produces emf only if:",["The flux linked with the coil changes","The magnet is heavy","The coil is open","The coil has no turns"],0,"Emf appears only while the flux linkage changes.");
Q(1,4,'M',"Energy stored in a 2 H inductor carrying 3 A is:",["6 J","9 J","18 J","12 J"],1,"W = ½ L I² = 0.5 × 2 × 9 = 9 J.");
// Lesson 6: AC basics
Q(1,4,'E',"The frequency of the Indian power supply is:",["25 Hz","50 Hz","60 Hz","100 Hz"],1,"India uses 50 Hz; the time period is 20 ms.");
Q(1,4,'E',"The time period of a 50 Hz wave is:",["50 ms","5 ms","2 ms","20 ms"],3,"T = 1/f = 1/50 = 0.02 s = 20 ms.");
Q(1,4,'E',"The RMS value of a sine wave of peak 100 V is about:",["70.7 V","63.7 V","100 V","141 V"],0,"Vrms = Vm/√2 = 70.7 V (63.7 V is the average).");
Q(1,4,'E',"The peak value of a 230 V RMS supply is nearly:",["230 V","325 V","400 V","163 V"],1,"Vm = 230 × 1.414 = 325 V.");
Q(1,4,'E',"The phase difference between the three phase voltages of a balanced supply is:",["60°","90°","120°","180°"],2,"Balanced three-phase voltages are 120° apart.");
Q(1,4,'E',"Which is the main reason AC is used for power transmission?",["AC is safer","Voltage can be changed easily with transformers","AC has no losses","DC cannot flow in wires"],1,"Transformers step voltage up for low-loss transmission and down for use.");
Q(1,4,'E',"The line voltage of a 415 V three-phase star system has a phase voltage of about:",["415 V","240 V","720 V","138 V"],1,"Vph = 415/√3 = 240 V.");
Q(1,4,'E',"A transformer changes the frequency of the supply:",["Doubling it","Halving it","Never","Only for 3-phase"],2,"A transformer changes voltage and current levels but not frequency.");
// Lesson 7: units
Q(1,1,'E',"2200 µF expressed in farad is:",["2.2 × 10⁻³ F","2.2 × 10⁻⁶ F","2.2 F","2.2 × 10³ F"],0,"2200 × 10⁻⁶ = 2.2 × 10⁻³ F.");
Q(1,1,'E',"The prefix 'mega' stands for:",["10³","10⁶","10⁹","10⁻⁶"],1,"Mega = 10⁶; kilo = 10³; giga = 10⁹; micro = 10⁻⁶.");
Q(1,1,'E',"50 mH expressed in henry is:",["0.5 H","5 H","0.05 H","0.005 H"],2,"50 × 10⁻³ = 0.05 H.");
Q(1,1,'E',"The unit of apparent power is:",["Watt","VAR","VA","Joule"],2,"Apparent power S = VI is in volt-ampere (VA); P in W; Q in VAR.");
Q(1,1,'E',"The unit of magnetic flux density is:",["Weber","Tesla","Henry","Ampere-turn"],1,"B is in tesla = Wb/m².");
// Lesson 8: maths
Q(1,4,'E',"The magnitude of the complex number 6 + j8 is:",["14","10","12","7"],1,"√(36 + 64) = 10.");
Q(1,4,'E',"j × j equals:",["1","−1","j","−j"],1,"By definition j² = −1.");
Q(1,4,'E',"cos 60° equals:",["0.866","0.707","0.5","1"],2,"cos60° = 0.5 and sin60° = 0.866.");
Q(1,4,'M',"1/j equals:",["j","−j","1","−1"],1,"1/j = j/j² = −j.");
Q(1,7,'E',"After one time constant, a charging capacitor reaches what fraction of its final voltage?",["50%","63.2%","86.5%","95%"],1,"1 − e⁻¹ = 0.632.");
Q(1,7,'E',"After about how many time constants is a transient considered complete?",["1","2","5","10"],2,"At 5τ the response is at 99.3% of its final value.");
})();
