document.addEventListener('DOMContentLoaded', () => {

    const questions_data = [
        // Chapter 1: States of Matter & Phase Change - 100 Questions
        {"question": "Which state of matter has a definite volume but no definite shape?", "urdu_question": "مادے کی کونسی حالت کا حجم معین ہوتا ہے لیکن شکل معین نہیں ہوتی؟", "options": ["Solid", "Liquid", "Gas", "Plasma"], "answer": "Liquid"},
        {"question": "In which state of matter are the particles packed most tightly together?", "urdu_question": "مادے کی کس حالت میں ذرات سب سے زیادہ مضبوطی سے جڑے ہوتے ہیں؟", "options": ["Solid", "Liquid", "Gas", "Plasma"], "answer": "Solid"},
        {"question": "The process of a solid changing directly into a gas is called?", "urdu_question": "ٹھوس کا براہ راست گیس میں تبدیل ہونے کا عمل کیا کہلاتا ہے؟", "options": ["Melting", "Evaporation", "Condensation", "Sublimation"], "answer": "Sublimation"},
        {"question": "What is the SI unit of pressure?", "urdu_question": "دباؤ کی SI اکائی کیا ہے؟", "options": ["Atmosphere (atm)", "Torr", "Pascal (Pa)", "mmHg"], "answer": "Pascal (Pa)"},
        {"question": "Boyle's Law states the relationship between which two properties of a gas?", "urdu_question": "بوائل کا قانون گیس کی کن دو خصوصیات کے درمیان تعلق کو بیان کرتا ہے؟", "options": ["Pressure and Volume", "Volume and Temperature", "Pressure and Temperature", "Moles and Volume"], "answer": "Pressure and Volume"},
        {"question": "According to Charles's Law, what happens to the volume of a gas if the temperature increases?", "urdu_question": "چارلس کے قانون کے مطابق، اگر درجہ حرارت بڑھ جائے تو گیس کے حجم پر کیا اثر پڑتا ہے؟", "options": ["It increases", "It decreases", "It remains the same", "It becomes zero"], "answer": "It increases"},
        {"question": "The temperature at which a liquid's vapor pressure equals the external pressure is its...", "urdu_question": "وہ درجہ حرارت جس پر مائع کا بخاراتی دباؤ بیرونی دباؤ کے برابر ہو جائے، کیا کہلاتا ہے؟", "options": ["Melting Point", "Freezing Point", "Boiling Point", "Critical Point"], "answer": "Boiling Point"},
        {"question": "Which of the following is an example of an amorphous solid?", "urdu_question": "درج ذیل میں سے کون امورفس ٹھوس کی مثال ہے؟", "options": ["Salt (NaCl)", "Diamond", "Glass", "Ice"], "answer": "Glass"},
        {"question": "The spontaneous mixing of particles of different substances is called?", "urdu_question": "مختلف مادوں کے ذرات کا خود بخود آپس میں مل جانا کیا کہلاتا ہے؟", "options": ["Effusion", "Diffusion", "Sublimation", "Brownian Motion"], "answer": "Diffusion"},
        {"question": "What is the value of absolute zero on the Celsius scale?", "urdu_question": "سیلسیس پیمانے پر مطلق صفر (absolute zero) کی قیمت کیا ہے؟", "options": ["0°C", "273.15°C", "-273.15°C", "100°C"], "answer": "-273.15°C"},
        {"question": "The process of a gas changing into a liquid is called?", "urdu_question": "گیس کا مائع میں تبدیل ہونے کا عمل کیا کہلاتا ہے؟", "options": ["Evaporation", "Condensation", "Freezing", "Melting"], "answer": "Condensation"},
        {"question": "At higher altitudes, the boiling point of water decreases because...", "urdu_question": "زیادہ اونچائی پر پانی کا نقطہ ابال کم ہو جاتا ہے کیونکہ...", "options": ["Atmospheric pressure is higher", "Atmospheric pressure is lower", "Temperature is lower", "Gravity is weaker"], "answer": "Atmospheric pressure is lower"},
        {"question": "The resistance of a liquid to flow is known as?", "urdu_question": "مائع کے بہاؤ میں مزاحمت کو کیا کہتے ہیں؟", "options": ["Surface Tension", "Density", "Viscosity", "Vapor Pressure"], "answer": "Viscosity"},
        {"question": "The fourth state of matter, found in stars and lightning, is called?", "urdu_question": "مادے کی چوتھی حالت، جو ستاروں اور بجلی میں پائی جاتی ہے، کیا کہلاتی ہے؟", "options": ["Solid", "Liquid", "Gas", "Plasma"], "answer": "Plasma"},
        {"question": "The mathematical expression for Boyle's law is:", "urdu_question": "بوائل کے قانون کی ریاضیاتی مساوات کیا ہے؟", "options": ["V1/T1 = V2/T2", "P1V1 = P2V2", "PV = nRT", "P1/T1 = P2/T2"], "answer": "P1V1 = P2V2"},
        {"question": "The phenomenon where a single element exists in multiple physical forms is called?", "urdu_question": "وہ عمل جس میں ایک ہی عنصر کئی طبعی شکلوں میں پایا جاتا ہے، کیا کہلاتا ہے؟", "options": ["Isotopy", "Allotropy", "Isomerism", "Polymorphism"], "answer": "Allotropy"},
        {"question": "Which of these is an allotrope of carbon?", "urdu_question": "ان میں سے کون کاربن کا ایلوٹروپ ہے؟", "options": ["Ozone", "Diamond", "White Phosphorus", "Rhombic Sulphur"], "answer": "Diamond"},
        {"question": "The conversion of a liquid to a solid is called?", "urdu_question": "مائع کا ٹھوس میں تبدیل ہونا کیا کہلاتا ہے؟", "options": ["Melting", "Boiling", "Freezing", "Sublimation"], "answer": "Freezing"},
        {"question": "Evaporation is a process that causes:", "urdu_question": "عمل تبخیر (Evaporation) کا نتیجہ کیا ہوتا ہے؟", "options": ["Heating", "Cooling", "No temperature change", "An increase in pressure"], "answer": "Cooling"},
        {"question": "Which factor increases the rate of evaporation?", "urdu_question": "کون سا عنصر عمل تبخیر کی شرح کو بڑھاتا ہے؟", "options": ["Decrease in temperature", "Increase in surface area", "Increase in humidity", "Decrease in wind speed"], "answer": "Increase in surface area"},
        {"question": "Standard atmospheric pressure is equal to:", "urdu_question": "معیاری ایٹماسفیرک دباؤ کس کے برابر ہے؟", "options": ["760 atm", "100 kPa", "760 torr", "1 Pa"], "answer": "760 torr"},
        {"question": "The escape of gas molecules through a tiny hole is called?", "urdu_question": "ایک چھوٹے سوراخ سے گیس کے مالیکیولز کا فرار کیا کہلاتا ہے؟", "options": ["Diffusion", "Effusion", "Compression", "Expansion"], "answer": "Effusion"},
        {"question": "Kinetic Molecular Theory assumes that gas particles have:", "urdu_question": "کائنیٹک مالیکیولر تھیوری یہ فرض کرتی ہے کہ گیس کے ذرات رکھتے ہیں:", "options": ["Strong attractive forces", "Negligible volume", "Low kinetic energy", "A fixed position"], "answer": "Negligible volume"},
        {"question": "Pressure cookers cook food faster because the high pressure...", "urdu_question": "پریشر ککر کھانا تیزی سے پکاتے ہیں کیونکہ زیادہ دباؤ...", "options": ["Decreases the boiling point", "Increases the boiling point", "Decreases the heat", "Increases the volume of water"], "answer": "Increases the boiling point"},
        {"question": "The inward pull or force that minimizes the surface area of a liquid is called?", "urdu_question": "وہ اندرونی کھنچاؤ یا قوت جو مائع کی سطح کے رقبے کو کم کرتی ہے، کیا کہلاتی ہے؟", "options": ["Viscosity", "Surface Tension", "Capillary Action", "Vapor Pressure"], "answer": "Surface Tension"},
        {"question": "Which type of solid has a sharp, well-defined melting point?", "urdu_question": "کس قسم کے ٹھوس کا نقطہ پگھلاؤ تیز اور معین ہوتا ہے؟", "options": ["Amorphous solids", "Crystalline solids", "Glassy solids", "Polymeric solids"], "answer": "Crystalline solids"},
        {"question": "The direct conversion of a gas to a solid is known as:", "urdu_question": "گیس کا براہ راست ٹھوس میں تبدیل ہونا کیا کہلاتا ہے؟", "options": ["Sublimation", "Freezing", "Condensation", "Deposition"], "answer": "Deposition"},
        {"question": "As the temperature of a liquid increases, its viscosity...", "urdu_question": "جب مائع کا درجہ حرارت بڑھتا ہے تو اس کی لزوجت (viscosity)...", "options": ["Increases", "Decreases", "Remains the same", "Becomes zero"], "answer": "Decreases"},
        {"question": "Which of these elements is a liquid at room temperature?", "urdu_question": "ان میں سے کون سا عنصر کمرے کے درجہ حرارت پر مائع ہوتا ہے؟", "options": ["Chlorine", "Bromine", "Iodine", "Sodium"], "answer": "Bromine"},
        {"question": "The temperature scale used in Charles's Law is the:", "urdu_question": "چارلس کے قانون میں استعمال ہونے والا درجہ حرارت کا پیمانہ ہے:", "options": ["Celsius scale", "Fahrenheit scale", "Kelvin scale", "Rankine scale"], "answer": "Kelvin scale"},
        {"question": "The random motion of suspended particles in a fluid is called:", "urdu_question": "مائع میں معلق ذرات کی بے ترتیب حرکت کو کیا کہتے ہیں؟", "options": ["Diffusion", "Effusion", "Brownian Motion", "Evaporation"], "answer": "Brownian Motion"},
        {"question": "Which of the following is NOT a property of gases?", "urdu_question": "درج ذیل میں سے کون سی گیسوں کی خاصیت نہیں ہے؟", "options": ["Are highly compressible", "Have a definite shape", "Have low density", "Exert pressure"], "answer": "Have a definite shape"},
        {"question": "Diamond and graphite are allotropes of which element?", "urdu_question": "ہیرا اور گریفائٹ کس عنصر کے ایلوٹروپس ہیں؟", "options": ["Silicon", "Sulphur", "Carbon", "Phosphorus"], "answer": "Carbon"},
        {"question": "The transition temperature for sulphur between rhombic and monoclinic forms is:", "urdu_question": "سلفر کے رومبک اور مونوکلینک شکلوں کے درمیان منتقلی کا درجہ حرارت کیا ہے؟", "options": ["100°C", "96°C", "0°C", "273°C"], "answer": "96°C"},
        {"question": "What happens to the kinetic energy of gas particles when temperature is increased?", "urdu_question": "درجہ حرارت بڑھانے پر گیس کے ذرات کی حرکی توانائی کا کیا ہوتا ہے؟", "options": ["It increases", "It decreases", "It remains constant", "It becomes negative"], "answer": "It increases"},
        {"question": "Which substance shows sublimation?", "urdu_question": "کون سا مادہ سبلیمیشن کا عمل ظاہر کرتا ہے؟", "options": ["Water", "Salt", "Iodine", "Sugar"], "answer": "Iodine"},
        {"question": "The freezing point of water is:", "urdu_question": "پانی کا نقطہ انجماد کیا ہے؟", "options": ["100°C", "373 K", "0°C", "-273°C"], "answer": "0°C"},
        {"question": "If you double the pressure on a gas, its volume will be halved. This is stated by:", "urdu_question": "اگر آپ گیس پر دباؤ دوگنا کر دیں تو اس کا حجم آدھا ہو جائے گا۔ یہ کس نے بیان کیا؟", "options": ["Charles's Law", "Boyle's Law", "Avogadro's Law", "Dalton's Law"], "answer": "Boyle's Law"},
        {"question": "Ice floats on water because:", "urdu_question": "برف پانی پر کیوں تیرتی ہے؟", "options": ["Ice is heavier than water", "Ice is denser than water", "Ice is less dense than water", "Ice has a crystalline structure"], "answer": "Ice is less dense than water"},
        {"question": "The pressure exerted by the vapors of a liquid in equilibrium with the liquid is called:", "urdu_question": "مائع کے ساتھ توازن میں اس کے بخارات کے ذریعے ڈالے جانے والے دباؤ کو کیا کہتے ہیں؟", "options": ["Atmospheric pressure", "Vapor pressure", "Partial pressure", "Absolute pressure"], "answer": "Vapor pressure"},
        {"question": "Which force is responsible for the spherical shape of liquid drops?", "urdu_question": "مائع کے قطروں کی گول شکل کے لیے کون سی قوت ذمہ دار ہے؟", "options": ["Viscosity", "Gravity", "Surface Tension", "Adhesion"], "answer": "Surface Tension"},
        {"question": "A substance that can flow is called a:", "urdu_question": "ایک مادہ جو بہہ سکتا ہے، کیا کہلاتا ہے؟", "options": ["Solid", "Crystal", "Fluid", "Amorphous solid"], "answer": "Fluid"},
        {"question": "Which of the following are considered fluids?", "urdu_question": "درج ذیل میں سے کن کو سیال (fluids) سمجھا جاتا ہے؟", "options": ["Solids and liquids", "Liquids and gases", "Gases and solids", "Only liquids"], "answer": "Liquids and gases"},
        {"question": "The boiling point of a liquid depends on:", "urdu_question": "ایک مائع کا نقطہ ابال کس پر منحصر ہے؟", "options": ["The volume of the liquid", "The external pressure", "The shape of the container", "The color of the liquid"], "answer": "The external pressure"},
        {"question": "Which process is the opposite of evaporation?", "urdu_question": "کون سا عمل عمل تبخیر کے برعکس ہے؟", "options": ["Melting", "Condensation", "Freezing", "Sublimation"], "answer": "Condensation"},
        {"question": "The melting point of a solid is the same as its:", "urdu_question": "ایک ٹھوس کا نقطہ پگھلاؤ اس کے _______ کے برابر ہوتا ہے۔", "options": ["Boiling point", "Freezing point", "Critical point", "Triple point"], "answer": "Freezing point"},
        {"question": "1 atm of pressure is equal to how many Pascals?", "urdu_question": "1 ایٹماسفیئر دباؤ کتنے پاسکل کے برابر ہوتا ہے؟", "options": ["101.325 Pa", "1013.25 Pa", "10132.5 Pa", "101325 Pa"], "answer": "101325 Pa"},
        {"question": "According to Kinetic theory, collisions between gas particles are:", "urdu_question": "کائنیٹک تھیوری کے مطابق، گیس کے ذرات کے درمیان تصادم ہوتے ہیں:", "options": ["Inelastic", "Perfectly elastic", "Sometimes elastic", "Chemical reactions"], "answer": "Perfectly elastic"},
        {"question": "Which of these has the highest density?", "urdu_question": "ان میں سے کس کی کثافت سب سے زیادہ ہے؟", "options": ["Water vapor", "Liquid water", "Ice", "Steam"], "answer": "Liquid water"},
        {"question": "The process of a solid melting is an:", "urdu_question": "ٹھوس کے پگھلنے کا عمل ایک _______ ہے۔", "options": ["Exothermic process", "Endothermic process", "Neutral process", "Chemical process"], "answer": "Endothermic process"},
        {"question": "A barometer is used to measure:", "urdu_question": "بیرومیٹر کیا ناپنے کے لیے استعمال ہوتا ہے؟", "options": ["Temperature", "Atmospheric pressure", "Volume", "Humidity"], "answer": "Atmospheric pressure"},
        {"question": "The most disordered state of matter is:", "urdu_question": "مادے کی سب سے بے ترتیب حالت کون سی ہے؟", "options": ["Solid", "Liquid", "Gas", "Crystalline Solid"], "answer": "Gas"},
        {"question": "In Boyle's law, which quantity is kept constant?", "urdu_question": "بوائل کے قانون میں، کون سی مقدار مستقل رکھی جاتی ہے؟", "options": ["Pressure", "Volume", "Temperature", "Moles"], "answer": "Temperature"},
        {"question": "In Charles's law, which quantity is kept constant?", "urdu_question": "چارلس کے قانون میں، کون سی مقدار مستقل رکھی جاتی ہے؟", "options": ["Pressure", "Volume", "Temperature", "Moles"], "answer": "Pressure"},
        {"question": "The orderly three-dimensional arrangement of particles in a crystalline solid is called a:", "urdu_question": "کرسٹلائن ٹھوس میں ذرات کی منظم سہ جہتی ترتیب کو کیا کہتے ہیں؟", "options": ["Unit cell", "Crystal lattice", "Molecule", "Amorphous structure"], "answer": "Crystal lattice"},
        {"question": "Which factor does NOT affect vapor pressure?", "urdu_question": "کون سا عنصر بخاراتی دباؤ پر اثر انداز نہیں ہوتا؟", "options": ["Temperature", "Intermolecular forces", "Surface area", "Nature of the liquid"], "answer": "Surface area"},
        {"question": "The existence of white phosphorus and red phosphorus is an example of:", "urdu_question": "سفید فاسفورس اور سرخ فاسفورس کا وجود کس کی مثال ہے؟", "options": ["Isotopy", "Allotropy", "Isomerism", "Radioactivity"], "answer": "Allotropy"},
        {"question": "The phase change from gas to plasma is called:", "urdu_question": "گیس سے پلازما میں فیز کی تبدیلی کو کیا کہتے ہیں؟", "options": ["Ionization", "Recombination", "Condensation", "Evaporation"], "answer": "Ionization"},
        {"question": "Liquids with strong intermolecular forces tend to have:", "urdu_question": "مضبوط انٹر مالیکیولر قوتوں والے مائعات رکھتے ہیں:", "options": ["Low boiling points", "High vapor pressure", "Low viscosity", "High surface tension"], "answer": "High surface tension"},
        {"question": "Dry ice is the solid form of:", "urdu_question": "خشک برف کس کی ٹھوس شکل ہے؟", "options": ["Water", "Ammonia", "Carbon dioxide", "Nitrogen"], "answer": "Carbon dioxide"},
        {"question": "At the melting point, a substance exists as:", "urdu_question": "نقطہ پگھلاؤ پر، ایک مادہ پایا جاتا ہے:", "options": ["Solid only", "Liquid only", "Both solid and liquid in equilibrium", "Gas only"], "answer": "Both solid and liquid in equilibrium"},
        {"question": "The particles in a liquid can:", "urdu_question": "مائع میں ذرات کر سکتے ہیں:", "options": ["Only vibrate", "Vibrate and slide past one another", "Move randomly and far apart", "Are fixed in position"], "answer": "Vibrate and slide past one another"},
        {"question": "Which gas law relates volume and temperature at constant pressure?", "urdu_question": "کون سا گیس قانون مستقل دباؤ پر حجم اور درجہ حرارت کا تعلق بیان کرتا ہے؟", "options": ["Boyle's Law", "Charles's Law", "Avogadro's Law", "Ideal Gas Law"], "answer": "Charles's Law"},
        {"question": "The opposite process of freezing is:", "urdu_question": "انجماد کا الٹ عمل ہے:", "options": ["Melting", "Boiling", "Condensing", "Evaporating"], "answer": "Melting"},
        {"question": "Which of these is a unit of pressure?", "urdu_question": "ان میں سے کون سی دباؤ کی اکائی ہے؟", "options": ["Pascal", "Newton", "Joule", "Watt"], "answer": "Pascal"},
        {"question": "The absolute temperature scale is also known as the:", "urdu_question": "مطلق درجہ حرارت کے پیمانے کو _______ بھی کہا جاتا ہے۔", "options": ["Celsius scale", "Fahrenheit scale", "Kelvin scale", "Pressure scale"], "answer": "Kelvin scale"},
        {"question": "What is the physical state of water at 4°C?", "urdu_question": "4°C پر پانی کی طبعی حالت کیا ہوتی ہے؟", "options": ["Solid (Ice)", "Liquid", "Gas (Steam)", "Plasma"], "answer": "Liquid"},
        {"question": "Which process releases energy into the surroundings (exothermic)?", "urdu_question": "کون سا عمل ماحول میں توانائی خارج کرتا ہے (حرارت زا)؟", "options": ["Melting", "Boiling", "Freezing", "Sublimation"], "answer": "Freezing"},
        {"question": "A liquid with low viscosity flows:", "urdu_question": "کم لزوجت والا مائع بہتا ہے:", "options": ["Slowly", "Easily", "Not at all", "Only when heated"], "answer": "Easily"},
        {"question": "The zig-zag motion of gas particles is a result of:", "urdu_question": "گیس کے ذرات کی ٹیڑھی میڑھی حرکت کس کا نتیجہ ہے؟", "options": ["Gravity", "Their color", "Collisions with other particles", "Magnetic fields"], "answer": "Collisions with other particles"},
        {"question": "What happens to the density of most substances when they change from liquid to solid?", "urdu_question": "جب زیادہ تر مادے مائع سے ٹھوس میں تبدیل ہوتے ہیں تو ان کی کثافت کا کیا ہوتا ہے؟", "options": ["It increases", "It decreases", "It remains the same", "It becomes zero"], "answer": "It increases"},
        {"question": "The smallest repeating unit of a crystal lattice is called a:", "urdu_question": "کرسٹل لیٹس کی سب سے چھوٹی دہرائی جانے والی اکائی کو کیا کہتے ہیں؟", "options": ["Molecule", "Atom", "Unit Cell", "Lattice Point"], "answer": "Unit Cell"},
        {"question": "Which of these will diffuse the fastest at the same temperature?", "urdu_question": "ایک ہی درجہ حرارت پر ان میں سے کون سب سے تیزی سے پھیلے گا؟", "options": ["Hydrogen (H2)", "Oxygen (O2)", "Carbon Dioxide (CO2)", "Nitrogen (N2)"], "answer": "Hydrogen (H2)"},
        {"question": "The boiling point of water at 1 atm is:", "urdu_question": "1 ایٹماسفیئر پر پانی کا نقطہ ابال ہے:", "options": ["0°C", "273 K", "100°C", "98.6°F"], "answer": "100°C"},
        {"question": "Amorphous solids are also known as:", "urdu_question": "امورفس ٹھوس کو _______ بھی کہا جاتا ہے۔", "options": ["True solids", "Supercooled liquids", "Crystalline solids", "Ionic solids"], "answer": "Supercooled liquids"},
        {"question": "Which property is characteristic of solids?", "urdu_question": "کون سی خاصیت ٹھوس کی خصوصیت ہے؟", "options": ["Fluidity", "Compressibility", "Rigidity", "Low density"], "answer": "Rigidity"},
        {"question": "Which of the following is NOT a state of matter?", "urdu_question": "درج ذیل میں سے کون مادے کی حالت نہیں ہے؟", "options": ["Solid", "Liquid", "Energy", "Gas"], "answer": "Energy"},
        {"question": "The phase transition from solid to liquid is:", "urdu_question": "ٹھوس سے مائع میں فیز کی منتقلی ہے:", "options": ["Freezing", "Melting", "Boiling", "Sublimation"], "answer": "Melting"},
        {"question": "A gas can be compressed because its particles are:", "urdu_question": "ایک گیس کو دبایا جا سکتا ہے کیونکہ اس کے ذرات:", "options": ["Very large", "Far apart", "Tightly packed", "In fixed positions"], "answer": "Far apart"},
        {"question": "The boiling point of a liquid is the temperature at which its vapor pressure is equal to:", "urdu_question": "مائع کا نقطہ ابال وہ درجہ حرارت ہے جس پر اس کا بخاراتی دباؤ برابر ہوتا ہے:", "options": ["Its own weight", "Zero", "The surrounding pressure", "100 atm"], "answer": "The surrounding pressure"},
        {"question": "Which state of matter completely fills any container it is put in?", "urdu_question": "مادے کی کونسی حالت کسی بھی برتن کو مکمل طور پر بھر دیتی ہے جس میں اسے ڈالا جائے؟", "options": ["Solid", "Liquid", "Gas", "All of them"], "answer": "Gas"},
        {"question": "The 'feel' of a liquid or its internal friction is called:", "urdu_question": "مائع کا 'احساس' یا اس کی اندرونی رگڑ کو کیا کہتے ہیں؟", "options": ["Density", "Surface tension", "Viscosity", "Vapor pressure"], "answer": "Viscosity"},
        {"question": "What is the relationship between volume and temperature in Charles's Law?", "urdu_question": "چارلس کے قانون میں حجم اور درجہ حرارت کے درمیان کیا تعلق ہے؟", "options": ["Inverse", "Direct", "No relationship", "Exponential"], "answer": "Direct"},
        {"question": "The solid state of water is known as:", "urdu_question": "پانی کی ٹھوس حالت کو کیا کہا جاتا ہے؟", "options": ["Steam", "Vapor", "Liquid", "Ice"], "answer": "Ice"},
        {"question": "What causes gas pressure?", "urdu_question": "گیس کا دباؤ کس وجہ سے ہوتا ہے؟", "options": ["The weight of the gas", "Collisions of particles with the container walls", "The attraction between particles", "The volume of the particles"], "answer": "Collisions of particles with the container walls"},
        {"question": "To convert from Celsius to Kelvin, you add:", "urdu_question": "سیلسیس سے کیلون میں تبدیل کرنے کے لیے، آپ جمع کرتے ہیں:", "options": ["100", "273", "32", "0"], "answer": "273"},
        {"question": "When a substance in a closed container undergoes evaporation, it eventually reaches a state of:", "urdu_question": "جب ایک بند برتن میں کوئی مادہ عمل تبخیر سے گزرتا ہے، تو وہ آخر کار _______ کی حالت تک پہنچ جاتا ہے۔", "options": ["Static equilibrium", "Dynamic equilibrium", "Freezing", "Boiling"], "answer": "Dynamic equilibrium"},
        {"question": "Which of the following has the weakest intermolecular forces?", "urdu_question": "درج ذیل میں سے کس میں سب سے کمزور انٹر مالیکیولر قوتیں ہیں؟", "options": ["Water (liquid)", "Iron (solid)", "Oxygen (gas)", "Mercury (liquid)"], "answer": "Oxygen (gas)"},
        {"question": "The transition temperature is a temperature at which:", "urdu_question": "منتقلی کا درجہ حرارت وہ درجہ حرارت ہے جس پر:", "options": ["A substance boils", "A substance melts", "Two allotropic forms co-exist", "A gas becomes a plasma"], "answer": "Two allotropic forms co-exist"},
        {"question": "The structure of plastic is an example of a(n):", "urdu_question": "پلاسٹک کی ساخت کس کی مثال ہے؟", "options": ["Crystalline solid", "Amorphous solid", "Liquid", "Gas"], "answer": "Amorphous solid"},
        {"question": "What is the relationship between pressure and volume in Boyle's Law?", "urdu_question": "بوائل کے قانون میں دباؤ اور حجم کے درمیان کیا تعلق ہے؟", "options": ["Direct", "Inverse", "Linear", "No relationship"], "answer": "Inverse"},
        {"question": "The gas state of water is known as:", "urdu_question": "پانی کی گیسی حالت کو کیا کہا جاتا ہے؟", "options": ["Ice", "Liquid", "Steam or Vapor", "Plasma"], "answer": "Steam or Vapor"},
        {"question": "At absolute zero, the kinetic energy of particles is theoretically:", "urdu_question": "مطلق صفر پر، ذرات کی حرکی توانائی نظریاتی طور پر ہوتی ہے:", "options": ["Maximum", "Infinite", "Minimum or zero", "Negative"], "answer": "Minimum or zero"},
        {"question": "Which of these is a property of liquids?", "urdu_question": "ان میں سے کون سی مائعات کی خاصیت ہے؟", "options": ["Fixed shape", "Highly compressible", "Can flow", "Particles are in fixed positions"], "answer": "Can flow"},
        {"question": "The particles in a solid primarily exhibit which type of motion?", "urdu_question": "ٹھوس میں ذرات بنیادی طور پر کس قسم کی حرکت کا مظاہرہ کرتے ہیں؟", "options": ["Translational", "Rotational", "Vibrational", "Random"], "answer": "Vibrational"}
    ];
    
    // --- State and DOM Elements ---
    let phoneRecords = JSON.parse(localStorage.getItem('phoneRecords')) || [];
    let questions = [];
    let current_question_index = 0;
    let score = 0;
    let correctAnswers = 0;
    let incorrectAnswers = 0;
    let userName = '';
    let userDetail = '';
    let userPhone = '';
    let timerId = null;

    const allScreens = document.querySelectorAll('.screen');
    const loginScreen = document.getElementById('login-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultsScreen = document.getElementById('results-screen');
    
    const nameEntry = document.getElementById('name-entry');
    const detailEntry = document.getElementById('detail-entry');
    const phoneEntry = document.getElementById('phone-entry');
    const startQuizBtn = document.getElementById('start-quiz-btn');
    
    const welcomeText = document.querySelector('.welcome-text');
    const progressLabel = document.getElementById('progress-label');
    const scoreLabel = document.getElementById('score-label');
    const questionEng = document.getElementById('question-eng');
    const questionUrdu = document.getElementById('question-urdu');
    const optionsContainer = document.getElementById('options-container');
    const feedbackLabel = document.getElementById('feedback-label');
    const answerInput = document.getElementById('answer-input');

    const resultsSummary = document.getElementById('results-summary');
    const playAgainBtn = document.getElementById('play-again-btn');
    const mainMenuBtn = document.getElementById('main-menu-btn');
    
    const recordModal = document.getElementById('record-modal');
    const viewRecordBtn = document.getElementById('view-record-btn');
    const closeBtn = recordModal.querySelector('.close-button');
    const recordDetails = document.getElementById('record-details');
    const printRecordBtn = document.getElementById('print-record-btn');
    
    const sidebarUnlockView = document.getElementById('sidebar-unlock-view');
    const sidebarContentView = document.getElementById('sidebar-content-view');
    const unlockRecordsBtn = document.getElementById('unlock-records-btn');
    const adminPasswordInput = document.getElementById('admin-password');
    const backToMenuBtn = document.getElementById('back-to-menu-btn');

    // --- Core Functions ---
    
    function shuffleArray(array) {
        return [...array].sort(() => Math.random() - 0.5);
    }

    function showScreen(screen) {
        allScreens.forEach(s => s.classList.remove('active'));
        screen.classList.add('active');
    }
    
    function validateForm() {
        const isNameValid = nameEntry.value.trim() !== '';
        const isDetailValid = detailEntry.value.trim() !== '';
        const isPhoneValid = /^\d{11}$/.test(phoneEntry.value.trim());
        startQuizBtn.disabled = !(isNameValid && isDetailValid && isPhoneValid);
    }

    function startQuiz() {
        userName = nameEntry.value.trim();
        userDetail = detailEntry.value.trim();
        userPhone = phoneEntry.value.trim(); 

        const record = { name: userName, phone: userPhone, date: new Date().toLocaleDateString() };
        phoneRecords.push(record);
        localStorage.setItem('phoneRecords', JSON.stringify(phoneRecords));
        if (!sidebarContentView.classList.contains('hidden')) {
            loadRecordsToSidebar();
        }
        
        current_question_index = 0;
        score = 0;
        correctAnswers = 0;
        incorrectAnswers = 0;
        questions = shuffleArray(questions_data);
        
        welcomeText.textContent = `Welcome, ${userName}!`;
        scoreLabel.textContent = `Score: ${score}`;
        
        document.querySelector('.subtitle').textContent = 'Chapter 1: States of Matter & Phase Change';
        document.querySelector('.quiz-title').textContent = 'Chapter 1 Quiz';
        
        showScreen(quizScreen);
        displayQuestion();
    }

    function displayQuestion() {
        clearTimeout(timerId);
        feedbackLabel.innerHTML = "";
        optionsContainer.innerHTML = "";
        answerInput.value = "";
        answerInput.disabled = false;
        answerInput.focus();

        if (current_question_index < questions.length) {
            const q_data = questions[current_question_index];
            progressLabel.textContent = `Question: ${current_question_index + 1} / ${questions.length}`;
            questionEng.textContent = q_data.question;
            questionUrdu.textContent = q_data.urdu_question;

            q_data.options.forEach(option => {
                const div = document.createElement('div');
                div.className = 'option-display';
                div.textContent = option;
                optionsContainer.appendChild(div);
            });
            
            answerInput.dataset.correct = q_data.answer;
        } else {
            showResults();
        }
    }

    function checkAnswer() {
        const userAnswer = answerInput.value.trim();
        const correctAnswer = answerInput.dataset.correct;
        
        // Block further checks once an answer is submitted
        if (answerInput.disabled) return;

        answerInput.disabled = true;

        if (userAnswer.toLowerCase() === correctAnswer.toLowerCase()) {
            score++;
            correctAnswers++;
            feedbackLabel.innerHTML = `<span style="color: var(--correct-color);">Correct! (درست)</span>`;
        } else {
            incorrectAnswers++;
            feedbackLabel.innerHTML = `<span style="color: var(--wrong-color);">Wrong! (غلط)</span><br><span style="color: var(--primary-text);">Correct was: ${correctAnswer}</span>`;
        }
        
        // Highlight correct and wrong options
        document.querySelectorAll('.option-display').forEach(opt => {
            if (opt.textContent.toLowerCase() === correctAnswer.toLowerCase()) {
                opt.classList.add('correct');
            } else if (opt.textContent.toLowerCase() === userAnswer.toLowerCase()) {
                opt.classList.add('wrong');
            }
        });

        scoreLabel.textContent = `Score: ${score}`;
        timerId = setTimeout(nextQuestion, 2500);
    }
    
    function nextQuestion() {
        current_question_index++;
        displayQuestion();
    }

    function showResults() {
        const percentage = questions.length > 0 ? (score / questions.length) * 100 : 0;
        resultsSummary.innerHTML = `
            You answered ${score} out of ${questions.length} questions correctly.<br>
            <span class="urdu">آپ نے ${questions.length} میں سے ${score} سوالات کے صحیح جواب دیے۔</span><br>
            <strong>Final Score: ${percentage.toFixed(2)}%</strong>
        `;
        showScreen(resultsScreen);
    }

    function showLoginScreen() {
        nameEntry.value = "";
        detailEntry.value = "";
        phoneEntry.value = "";
        startQuizBtn.disabled = true;
        document.querySelector('.subtitle').textContent = 'Chapter 1: States of Matter & Phase Change';
        showScreen(loginScreen);
    }

    function showPlayerRecordModal() {
        const totalAttempted = current_question_index;
        const percentage = totalAttempted > 0 ? (score / totalAttempted) * 100 : 0;
        
        recordDetails.innerHTML = `
            <p><strong>Name (نام):</strong> ${userName}</p>
            <p><strong>Class/Roll No (کلاس/رول نمبر):</strong> ${userDetail}</p>
            <p><strong>Phone No (فون نمبر):</strong> ${userPhone}</p>
            <p><strong>Attempted (حل شدہ سوالات):</strong> ${totalAttempted}</p>
            <p class="correct"><strong>Correct (درست جوابات):</strong> ${correctAnswers}</p>
            <p class="wrong"><strong>Incorrect (غلط جوابات):</strong> ${incorrectAnswers}</p>
            <p><strong>Score (اسکور):</strong> ${score}</p>
            <p class="percentage"><strong>Percentage (فیصد):</strong> ${percentage.toFixed(2)}%</p>
        `;
        recordModal.style.display = "flex";
    }

    function printRecord() {
        const recordText = `Name: ${userName}\nClass/Roll No: ${userDetail}\nPhone No: ${userPhone}\n${recordDetails.innerText}`;
        const blob = new Blob([`Shaheen School & Coaching Center\n--- Player Quiz Record ---\nChapter 1: States of Matter & Phase Change\n\n${recordText}`], { type: 'text/plain' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${userName}_ch1_quiz_record.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(a.href);
    }

    function loadRecordsToSidebar() {
        sidebarContentView.innerHTML = '';
        if (phoneRecords.length === 0) {
            sidebarContentView.innerHTML = "<p>No records yet.</p>";
        } else {
            [...phoneRecords].reverse().forEach((record, index) => {
                const originalIndex = phoneRecords.length - 1 - index;
                const item = document.createElement('div');
                item.className = 'sidebar-record';
                
                const recordText = document.createElement('span');
                recordText.textContent = `${record.name} - ${record.phone}`;

                const deleteBtn = document.createElement('span');
                deleteBtn.className = 'delete-record-btn';
                deleteBtn.innerHTML = '&times;';
                deleteBtn.dataset.index = originalIndex;

                item.appendChild(recordText);
                item.appendChild(deleteBtn);
                sidebarContentView.appendChild(item);
            });
        }
    }
    
    // --- Event Listeners ---
    nameEntry.addEventListener('input', validateForm);
    detailEntry.addEventListener('input', validateForm);
    phoneEntry.addEventListener('input', validateForm);
    
    startQuizBtn.addEventListener('click', startQuiz);
    playAgainBtn.addEventListener('click', startQuiz);
    mainMenuBtn.addEventListener('click', showLoginScreen);
    
    viewRecordBtn.addEventListener('click', showPlayerRecordModal);
    closeBtn.addEventListener('click', () => recordModal.style.display = 'none');
    printRecordBtn.addEventListener('click', printRecord);
    
    backToMenuBtn.addEventListener('click', showLoginScreen);
    
    answerInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            checkAnswer();
        }
    });

    sidebarContentView.addEventListener('click', (event) => {
        if (event.target.classList.contains('delete-record-btn')) {
            const recordIndex = parseInt(event.target.dataset.index, 10);
            if (confirm('Are you sure you want to delete this record?')) {
                phoneRecords.splice(recordIndex, 1);
                localStorage.setItem('phoneRecords', JSON.stringify(phoneRecords));
                loadRecordsToSidebar();
            }
        }
    });

    unlockRecordsBtn.addEventListener('click', () => {
        if (adminPasswordInput.value === '521') {
            sidebarUnlockView.classList.add('hidden');
            sidebarContentView.classList.remove('hidden');
            loadRecordsToSidebar();
            sessionStorage.setItem('adminUnlocked', 'true');
        } else {
            alert('Incorrect Password!');
            adminPasswordInput.value = '';
        }
    });

    window.addEventListener('click', (event) => {
        if (event.target == recordModal) {
            recordModal.style.display = 'none';
        }
    });

    // Initial load for sidebar
    if (sessionStorage.getItem('adminUnlocked') === 'true') {
        sidebarUnlockView.classList.add('hidden');
        sidebarContentView.classList.remove('hidden');
        loadRecordsToSidebar();
    }
});