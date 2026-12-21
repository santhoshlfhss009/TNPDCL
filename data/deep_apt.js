window.DEEP=window.DEEP||{};
(function(D){
function S(he,ht,en,ta,eq){return {h:[he,ht],en:en,ta:ta,eq:eq}}
D['11-1']=[
S('BODMAS: the order of operations','BODMAS: கணக்கீட்டு வரிசை',
 'Simplification means reducing an expression to its simplest value. Always follow <b>BODMAS</b>: Brackets (innermost first: ( ) then { } then [ ]), Of, Division, Multiplication, Addition, Subtraction. “Of” means multiply and is done before division. Division and multiplication have equal rank, so go left to right; the same for addition and subtraction.',
 'சுருக்குதல் என்பது ஒரு கோவையை எளிய மதிப்புக்குக் கொண்டுவருவது. எப்போதும் <b>BODMAS</b> வரிசை: அடைப்புக்குறி (உள்ளிருந்து: ( ) பின் { } பின் [ ]), “of”, வகுத்தல், பெருக்கல், கூட்டல், கழித்தல். “of” என்பது பெருக்கல்; வகுத்தலுக்கு முன் செய்ய வேண்டும். வகுத்தலும் பெருக்கலும் சம நிலை, எனவே இடமிருந்து வலம்; கூட்டல், கழித்தலும் அவ்வாறே.',
 ['Example: 12 + 6 ÷ 3 × 2 = 12 + 2 × 2 = 12 + 4 = 16']),
S('Speed tricks','விரைவு உத்திகள்',
 '<ul><li>(a+b)² = a²+2ab+b²; (a−b)² = a²−2ab+b²; a²−b² = (a+b)(a−b).</li><li>To multiply by 5, multiply by 10 and halve. To multiply by 25, multiply by 100 and divide by 4.</li><li>Square of a number ending in 5: n5² = n(n+1) followed by 25. Example: 35² = 3×4=12 → 1225.</li><li>Convert recurring decimals: 0.3̄ = 3/9 = 1/3.</li></ul>',
 '<ul><li>(a+b)² = a²+2ab+b²; (a−b)² = a²−2ab+b²; a²−b² = (a+b)(a−b).</li><li>5-ஆல் பெருக்க 10-ஆல் பெருக்கி பாதியாக்கவும். 25-ஆல் பெருக்க 100-ஆல் பெருக்கி 4-ஆல் வகுக்கவும்.</li><li>5-ல் முடியும் எண்ணின் வர்க்கம்: n5² = n(n+1) பின் 25. எ.கா: 35² → 3×4=12 → 1225.</li><li>தொடர் தசமம்: 0.3̄ = 3/9 = 1/3.</li></ul>')
];
D['11-2']=[
S('Percentage: the idea','சதவீதம்: கருத்து',
 'Percent means “per hundred”. x% of N = x×N/100. To convert a fraction to a percent, multiply by 100: 1/8 = 12.5%. Learn the common ones: 1/2=50%, 1/3=33⅓%, 1/4=25%, 1/5=20%, 1/6=16⅔%, 1/8=12½%, 1/10=10%. <b>Successive change:</b> an increase of a% then b% gives a+b+ab/100 percent overall (use negative for a decrease).',
 'சதவீதம் என்றால் “நூறுக்கு”. N-ன் x% = x×N/100. பின்னத்தை சதவீதமாக்க 100-ஆல் பெருக்கவும்: 1/8 = 12.5%. பொதுவானவற்றை நினைவில் வைக்கவும்: 1/2=50%, 1/3=33⅓%, 1/4=25%, 1/5=20%, 1/6=16⅔%, 1/8=12½%, 1/10=10%. <b>தொடர் மாற்றம்:</b> a% உயர்ந்து பின் b% உயர்ந்தால் மொத்தம் a+b+ab/100 சதவீதம் (குறைவுக்கு எதிர்மறை).',
 ['x% of N = x·N/100','Net change = a + b + ab/100']),
S('Profit and loss','இலாபம், நட்டம்',
 'Profit = SP − CP; Loss = CP − SP. <b>Profit % = Profit/CP × 100</b> and <b>Loss % = Loss/CP × 100</b>, always on cost price. Discount is on marked price: SP = MP × (1 − d/100). Two successive discounts a% and b% equal a + b − ab/100. If an article is sold at p% profit, SP = CP(100+p)/100. <b>Worked:</b> CP ₹500, SP ₹575 → profit 75, profit % = 75/500×100 = 15%.',
 'இலாபம் = விற்பனை விலை − அடக்க விலை; நட்டம் = அடக்க − விற்பனை. <b>இலாப % = இலாபம்/அடக்க × 100</b>, <b>நட்ட % = நட்டம்/அடக்க × 100</b> — எப்போதும் அடக்க விலைக்கே. தள்ளுபடி குறித்த விலைக்கு: SP = MP × (1 − d/100). a%, b% தொடர் தள்ளுபடி = a + b − ab/100. p% இலாபத்தில் விற்றால் SP = CP(100+p)/100. <b>எ.கா:</b> அடக்க ₹500, விற்பனை ₹575 → இலாபம் 75, இலாப % = 75/500×100 = 15%.',
 ['Profit % = (SP − CP)/CP × 100','SP = MP × (100 − d)/100'])
];
D['11-3']=[
S('HCF and LCM','மீ.பொ.வ, மீ.சி.ம',
 'The <b>HCF</b> (highest common factor) is the largest number that divides all given numbers; the <b>LCM</b> is the smallest number divisible by all of them. Find both by prime factorisation: HCF takes the lowest powers of common primes, LCM takes the highest powers of all primes. For two numbers, <b>HCF × LCM = product of the numbers</b>. Use LCM for “meet again / ring together” problems and HCF for “largest equal groups / longest tape” problems.',
 '<b>மீ.பொ.வ (HCF)</b> என்பது கொடுக்கப்பட்ட எண்கள் அனைத்தையும் வகுக்கும் மிகப்பெரிய எண்; <b>மீ.சி.ம (LCM)</b> அனைத்தாலும் வகுபடும் மிகச்சிறிய எண். இரண்டையும் பகாக்காரணிப்படுத்தி காணலாம்: HCF-ல் பொது பகாஎண்களின் குறைந்த அடுக்கு, LCM-ல் அனைத்து பகாஎண்களின் அதிக அடுக்கு. இரு எண்களுக்கு <b>HCF × LCM = எண்களின் பெருக்கற்பலன்</b>. “மீண்டும் சந்திக்கும் நேரம்” கணக்கில் LCM; “பெரிய சம குழு / நீளமான நாடா” கணக்கில் HCF.',
 ['HCF × LCM = a × b','12 = 2²·3, 18 = 2·3² → HCF = 6, LCM = 36'])
];
D['11-4']=[
S('Ratio and proportion','விகிதம், விகிதாசாரம்',
 'A ratio a:b compares two quantities of the same kind. To divide N in the ratio a:b, the shares are N·a/(a+b) and N·b/(a+b). If a/b = c/d the four numbers are in <b>proportion</b>, and ad = bc. <b>Direct variation:</b> if one quantity rises the other rises in the same ratio (cost and quantity). <b>Inverse variation:</b> one rises as the other falls (men and days). <b>Mixture/alligation:</b> the ratio of quantities mixed = (dearer − mean) : (mean − cheaper).',
 'a:b என்பது ஒரே வகையான இரு அளவுகளின் ஒப்பீடு. N-ஐ a:b விகிதத்தில் பிரிக்க பங்குகள் N·a/(a+b), N·b/(a+b). a/b = c/d எனில் நான்கு எண்களும் <b>விகிதசமம்</b>; ad = bc. <b>நேர் மாறல்:</b> ஒன்று கூடினால் மற்றொன்றும் அதே விகிதத்தில் கூடும் (விலை, எண்ணிக்கை). <b>எதிர் மாறல்:</b> ஒன்று கூட மற்றொன்று குறையும் (ஆட்கள், நாட்கள்). <b>கலப்பு (alligation):</b> கலக்கும் அளவுகளின் விகிதம் = (அதிக விலை − சராசரி) : (சராசரி − குறைந்த விலை).',
 ['Share = N·a/(a+b)','Men × days = constant (inverse)'])
];
D['11-5']=[
S('Simple and compound interest','தனி வட்டி, கூட்டு வட்டி',
 '<b>Simple interest:</b> SI = P·R·T/100 and amount A = P + SI; interest is always on the original principal. <b>Compound interest:</b> interest is added to the principal each period, so A = P(1 + R/100)ⁿ and CI = A − P. For half-yearly compounding use rate R/2 and 2n periods; quarterly: R/4 and 4n. For 2 years, CI − SI = P(R/100)². <b>Worked:</b> ₹10,000 at 10% for 2 years: SI = 2000, CI = 10000×1.21 − 10000 = 2100.',
 '<b>தனி வட்டி:</b> SI = P·R·T/100; தொகை A = P + SI; வட்டி எப்போதும் அசல் மீதே. <b>கூட்டு வட்டி:</b> ஒவ்வொரு காலத்திலும் வட்டி அசலுடன் சேரும்; A = P(1 + R/100)ⁿ, CI = A − P. அரையாண்டுக் கூட்டுக்கு R/2, 2n காலம்; காலாண்டுக்கு R/4, 4n. 2 ஆண்டுக்கு CI − SI = P(R/100)². <b>எ.கா:</b> ₹10,000, 10%, 2 ஆண்டு: SI = 2000, CI = 10000×1.21 − 10000 = 2100.',
 ['SI = PRT/100','A = P(1 + R/100)ⁿ'])
];
D['11-6']=[
S('Time and work','வேலையும் காலமும்',
 'If a person finishes a job in n days, one day’s work = 1/n. When people work together, add their daily rates. <b>A and B together:</b> time = ab/(a+b). The same idea works for pipes: an inlet fills (+1/n) and an outlet empties (−1/m) per hour. Wages are shared in the ratio of work done. <b>Worked:</b> A takes 10 days, B takes 15 days → together 10×15/25 = 6 days.',
 'ஒருவர் ஒரு வேலையை n நாளில் முடித்தால் ஒரு நாள் வேலை = 1/n. பலர் சேர்ந்து செய்தால் அவர்களின் தினசரி வேலையைக் கூட்டவும். <b>A, B சேர்ந்து:</b> காலம் = ab/(a+b). குழாய்களுக்கும் இதே முறை: உள்வரும் குழாய் (+1/n), வெளியேறும் குழாய் (−1/m) ஒரு மணிக்கு. கூலி செய்த வேலையின் விகிதத்தில் பிரிக்கப்படும். <b>எ.கா:</b> A 10 நாள், B 15 நாள் → சேர்ந்து 10×15/25 = 6 நாள்.',
 ['Together = ab/(a+b)','Work = rate × time'])
];
D['11-7']=[
S('Speed, distance and time','வேகம், தூரம், காலம்',
 'Speed = Distance/Time. To convert km/h to m/s multiply by 5/18; m/s to km/h multiply by 18/5. <b>Average speed</b> for equal distances at speeds x and y is 2xy/(x+y), not the simple mean. <b>Trains:</b> the distance to cross a pole is the train length; to cross a platform it is train + platform length. For two bodies moving in opposite directions the relative speed is the sum, and in the same direction the difference. <b>Boats:</b> downstream = u + v, upstream = u − v.',
 'வேகம் = தூரம்/காலம். km/h → m/s க்கு 5/18-ஆல் பெருக்கவும்; m/s → km/h க்கு 18/5. சம தூரத்தை x, y வேகங்களில் கடந்தால் <b>சராசரி வேகம்</b> 2xy/(x+y); சாதாரண சராசரி அல்ல. <b>ரயில்:</b> கம்பத்தைக் கடக்க ரயிலின் நீளம்; நடைமேடையைக் கடக்க ரயில் + மேடை நீளம். எதிர்த் திசையில் சார்பு வேகம் கூட்டல்; ஒரே திசையில் கழித்தல். <b>படகு:</b> நீரோட்ட வழி = u + v, எதிர் = u − v.',
 ['km/h → m/s: × 5/18','Average speed = 2xy/(x+y)'])
];
D['11-8']=[
S('Number series','எண் தொடர்',
 'To find the missing term, look at the differences between neighbours. Common patterns: (1) constant difference (arithmetic); (2) constant ratio (geometric); (3) differences themselves in a pattern (e.g. +1, +2, +3); (4) squares or cubes (n², n³ ± k); (5) alternating two series; (6) prime numbers. <b>Example:</b> 2, 6, 12, 20, 30, ? → differences 4, 6, 8, 10, so the next is 30 + 12 = 42.',
 'விடுபட்ட எண்ணைக் காண அடுத்தடுத்த எண்களின் வேறுபாட்டைப் பார்க்கவும். பொது அமைப்புகள்: (1) சம வித்தியாசம்; (2) சம விகிதம்; (3) வேறுபாடுகளே ஒரு வரிசையில் (+1, +2, +3); (4) வர்க்கம், கனம் (n², n³ ± k); (5) இரு தொடர்கள் மாறி மாறி; (6) பகா எண்கள். <b>எ.கா:</b> 2, 6, 12, 20, 30, ? → வேறுபாடு 4, 6, 8, 10; அடுத்தது 30 + 12 = 42.')
];
D['11-9']=[
S('Areas, perimeters and volumes','பரப்பு, சுற்றளவு, கனஅளவு',
 '<ul><li>Rectangle: A = lb, P = 2(l+b); Square: A = a²; Triangle: A = ½bh; Circle: A = πr², C = 2πr.</li><li>Cuboid: V = lbh, surface = 2(lb+bh+hl); Cube: V = a³, surface = 6a².</li><li>Cylinder: V = πr²h, curved surface = 2πrh; Cone: V = ⅓πr²h; Sphere: V = 4/3 πr³, surface = 4πr².</li></ul>Take π = 22/7 unless told otherwise. Always check that all lengths are in the same unit.',
 '<ul><li>செவ்வகம்: A = lb, P = 2(l+b); சதுரம்: A = a²; முக்கோணம்: A = ½bh; வட்டம்: A = πr², C = 2πr.</li><li>கனசெவ்வகம்: V = lbh, புறப்பரப்பு = 2(lb+bh+hl); கனசதுரம்: V = a³, புறப்பரப்பு = 6a².</li><li>உருளை: V = πr²h, வளைபரப்பு = 2πrh; கூம்பு: V = ⅓πr²h; கோளம்: V = 4/3 πr³, புறப்பரப்பு = 4πr².</li></ul>வேறு கூறாவிட்டால் π = 22/7. அனைத்து நீளங்களும் ஒரே அலகில் உள்ளனவா என்று சரிபார்க்கவும்.')
];
D['11-10']=[
S('Reasoning: dice, directions, blood relations','பகுத்தறிவு: பகடை, திசை, உறவுமுறை',
 '<b>Dice:</b> opposite faces of a standard die add to 7 (1-6, 2-5, 3-4). <b>Directions:</b> draw a quick sketch; a right turn from North faces East, a left turn faces West. Distance between the start and end is found with Pythagoras. <b>Blood relations:</b> draw a small family tree; mother’s brother = maternal uncle, father’s sister = paternal aunt. <b>Coding–decoding:</b> find the shift or rule (e.g. each letter +2) from the example and apply it. Work slowly and sketch everything.',
 '<b>பகடை:</b> எதிர் முகங்களின் கூடுதல் 7 (1-6, 2-5, 3-4). <b>திசை:</b> விரைவு வரைபடம் போடவும்; வடக்கிலிருந்து வலப்புறம் திரும்பினால் கிழக்கு, இடப்புறம் மேற்கு. தொடக்கம்–முடிவு தூரம் பிதாகரஸ் மூலம். <b>உறவுமுறை:</b> சிறு குடும்ப மரம் வரையவும்; தாயின் சகோதரன் = தாய்மாமன், தந்தையின் சகோதரி = அத்தை. <b>குறியீட்டு முறை:</b> எடுத்துக்காட்டிலிருந்து விதியை (ஒவ்வொரு எழுத்தும் +2) கண்டு பயன்படுத்தவும். நிதானமாக வரைந்து செய்யவும்.')
];
})(window.DEEP);
