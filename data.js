// Format: name | quantity | priority E/R/O | estimated unit EUR | brand suggestions
const seed = {
'🚗 Transport & Travel':`Newborn car seat|1|E|230|Cybex;Bugaboo by Nuna;Britax Römer
Bugaboo stroller|1|E|650|Bugaboo Butterfly 2;Bugaboo Dragonfly
ISOFIX base|1|R|200|Cybex;Nuna;Britax Römer
Stroller car seat adapters|1|E|50|Bugaboo
Newborn carrycot (Dragonfly)|1|R|250|Bugaboo
Rain cover|1|R|35|Bugaboo;Reer;Hauck
Mosquito net|1|R|15|Bugaboo;Reer;Hauck
Stroller blanket|1|R|25|Lässig;Jollein;Done by Deer
Changing backpack|1|R|60|Lässig;Skip Hop;Babymoov
Portable changing mat|1|R|15|Lässig;Skip Hop;Babymoov
Baby carrier or wrap|1|O|100|Ergobaby;BabyBjörn;Manduca
Car sunshades|2|O|10|Reer;Hauck;Diono
Baby car mirror|1|O|15|Reer;Britax Römer;Diono
Stroller cup holder|1|O|25|Bugaboo
Stroller organiser|1|O|35|Bugaboo;Lässig;Skip Hop`,
'🌙 Sleeping & Bedroom':`Cot or bedside crib|1|E|180|IKEA;roba;Chicco
Firm flat mattress|1|E|90|Träumeland;Julius Zöllner;IKEA
Fitted sheets|3|E|12|IKEA;Julius Zöllner;Jollein
Waterproof mattress protectors|2|E|15|IKEA;Julius Zöllner;Träumeland
Newborn sleeping bags|3|E|30|Alvi;Ergobaby;Julius Zöllner
Baby monitor with camera|1|R|80|Philips Avent;VTech;Motorola
Room thermometer|1|R|12|Reer;Beurer;Braun
Night light|1|R|20|VTech;Chicco;IKEA
White noise machine|1|O|35|Yogasleep;Tommee Tippee;Zazu
Blackout curtains|1|O|40|IKEA;Lidl;JYSK
Clothes organiser|1|O|20|IKEA;roba;Lässig
Laundry basket|1|O|15|IKEA;Rotho;Curver`,
'🛁 Bathing & Hygiene':`Baby bathtub|1|E|30|Rotho Babydesign;Stokke;OKBaby
Newborn bath support|1|R|25|Angelcare;OKBaby;Rotho
Bath thermometer|1|E|10|Reer;NUK;Philips Avent
Hooded towels|3|E|15|Jollein;Lässig;IKEA
Soft washcloths|5|E|3|IKEA;Lässig;Jollein
Fragrance-free baby wash|1|E|5|Babylove;Bübchen;Mustela
Baby shampoo|1|R|5|Babylove;Bübchen;Mustela
Baby moisturiser|1|R|8|Babylove;La Roche-Posay;Mustela
Soft hairbrush|1|R|8|NUK;Chicco;Reer
Baby nail scissors or file|1|R|9|NUK;Chicco;Reer
Bath rinse cup|1|O|8|Skip Hop;Munchkin;Rotho
Bath organiser|1|O|12|IKEA;Skip Hop;Munchkin`,
'🧸 Nappies & Changing':`Newborn nappies (packs)|2|E|7|Pampers;Babylove;Lupilu
Size 1 nappies (packs)|2|E|8|Pampers;Babylove;Lupilu
Fragrance-free wipes (packs)|4|E|2|WaterWipes;Babylove;Pampers
Cotton pads|2|E|2|Babylove;Babydream;Lupilu
Barrier cream|1|E|6|Bepanthen;Babylove;Bübchen
Changing mat|1|E|25|Julius Zöllner;roba;Rotho
Changing dresser|1|R|150|IKEA;roba;Pinolino
Nappy bin|1|R|35|Angelcare;Tommee Tippee;Rotho
Disposal bags|1|R|5|Babylove;Babydream;Angelcare
Changing mat covers|2|R|12|Jollein;Lässig;Julius Zöllner
Nappy organiser|1|R|15|IKEA;Lässig;Skip Hop
Reusable changing liners|2|O|10|Lässig;Bambino Mio;Pop-in`,
'👕 Baby Clothes':`Bodysuits size 50/56|6|E|5|H&M;C&A;Next
Bodysuits size 62|6|E|5|H&M;C&A;Next
Sleepsuits|8|E|8|H&M;C&A;Next
Trousers|4|R|8|H&M;C&A;Next
Socks (pairs)|6|E|2|H&M;C&A;Next
Outdoor hats|2|E|7|H&M;Sterntaler;C&A
Cardigans|2|R|15|H&M;C&A;Next
Warm outdoor suit|1|E|35|H&M;C&A;Sterntaler
Muslin cloths|10|E|4|Lässig;Jollein;aden + anais
Bibs|5|R|4|Lässig;Mushie;BabyBjörn
Going-home outfit|1|E|20|H&M;C&A;Next
Hangers|10|O|1|IKEA;H&M;JYSK`,
'🍼 Breastfeeding & Feeding':`Nursing bras|3|E|20|H&M;Medela;Bravado
Breast pads|2|E|5|Lansinoh;Medela;Babylove
Nipple cream|1|R|10|Lansinoh;Medela;Multi-Mam
Feeding pillow|1|R|40|Theraline;Doomoo;Boppy
Electric breast pump|1|R|100|Medela;Momcozy;Lansinoh
Milk storage bags|1|R|12|Medela;Lansinoh;Momcozy
Newborn bottles|4|R|10|NUK;MAM;Philips Avent
Slow-flow teats|2|R|7|NUK;MAM;Philips Avent
Bottle brush|1|R|7|NUK;MAM;Philips Avent
Drying rack|1|R|15|Boon;NUK;Philips Avent
Steriliser|1|R|60|Philips Avent;NUK;MAM
Burp cloths|6|R|4|Lässig;Jollein;aden + anais
Bottle warmer|1|O|35|Philips Avent;NUK;Momcozy
Feeding armchair|1|O|200|IKEA;JYSK;HOMCOM
Portable bottle warmer|1|O|50|Momcozy;Babymoov;Tommee Tippee
Pacifiers|2|O|6|NUK;MAM;Philips Avent
Pacifier box|1|O|5|NUK;MAM;Mushie
PRE formula if needed|1|O|15|Aptamil;HiPP;Beba
Formula dispenser|1|O|8|NUK;MAM;Philips Avent`,
'🩺 Medicine & First Aid':`Digital rectal thermometer|1|E|12|Braun;Beurer;Reer
Sterile saline nasal drops|1|E|5|
Nasal aspirator|1|R|12|Nosiboo;NUK;Frida Baby
Sterile gauze|1|R|5|
First aid kit|1|R|20|Hartmann;Söhngen;Reer
Dosing syringe|1|R|3|
Vitamin D (confirm with doctor)|1|R|0|
Baby scale|1|O|40|Beurer;Chicco;Reer
Paracetamol (medical advice only)|1|O|0|
Colic drops (if recommended)|1|O|0|
Humidifier if needed|1|O|40|Beurer;Philips;Levoit`,
'🌈 Entertainment & Development':`Play mat|1|R|40|Done by Deer;Fisher-Price;Tiny Love
Tummy time mat|1|R|25|Tiny Love;Fisher-Price;Done by Deer
Black-white sensory cards|1|R|10|Wee Gallery;Lilliputiens;Baby Einstein
Baby bouncer (supervised awake use)|1|O|100|BabyBjörn;Ergobaby;Chicco
Rattles|2|O|8|Haba;Oball;Sophie la girafe
Sensory books|2|O|10|Lamaze;Done by Deer;Haba
Soft toys (not for cot)|1|O|20|Jellycat;Steiff;Little Dutch
Baby gym|1|O|50|Tiny Love;Fisher-Price;Done by Deer
Baby-safe mirror|1|O|12|Haba;Skip Hop;Fisher-Price
Teething toys for later|2|O|10|Mushie;NUK;Sophie la girafe`,
'🧺 Household & Cleaning':`Fragrance-free detergent|1|E|10|Frosch;Denkmit;Persil Sensitive
Hand soap|2|E|2|Denkmit;Frosch;Sebamed
Drying rack|1|R|25|Leifheit;Vileda;IKEA
Bottle washing detergent|1|R|5|NUK;Frosch;Babylove
Laundry bags|2|R|5|IKEA;Leifheit;Vileda
Storage baskets|3|R|10|IKEA;Rotho;Curver
Rubbish bags|2|R|3|Swirl;Denkmit;Profissimo
Cleaning cloths|1|R|5|Vileda;Profissimo;Leifheit
Air purifier|1|O|100|Philips;Levoit;Xiaomi
Drawer dividers|1|O|10|IKEA;Rotho;JYSK`,
'🤍 Postpartum Recovery':`Maternity pads|2|E|6|Samu;Lansinoh;Babylove
High-waisted underwear|4|E|5|H&M;C&A;Lindex
Disposable postpartum underwear|1|R|10|Frida Mom;Lansinoh;Samu
Perineal cooling pads|1|R|15|Frida Mom;Lansinoh;Multi-Mam
Breast hot/cold pads|1|R|15|Lansinoh;Medela;Momcozy
Nursing clothes|2|R|25|H&M;C&A;Seraphine
Frozen meals|1|R|40|
Healthy snacks|1|R|15|
Recovery cushion|1|O|25|Theraline;Doomoo;Frida Mom`,
'🏥 Hospital Bag — Baby':`Pack bodysuits × 3|1|E|0|
Pack sleepsuits × 3|1|E|0|
Pack socks × 2|1|E|0|
Pack outdoor hat|1|E|0|
Pack going-home outfit|1|E|0|
Pack nappies and wipes|1|E|0|
Pack muslins × 2|1|E|0|
Install car seat|1|E|0|
Pack travel blanket|1|R|0|
Pack pacifier if wanted|1|O|0|`,
'🌷 Hospital Bag — Mum':`Nightgowns|2|E|0|
Dressing gown|1|E|0|
Slippers|1|E|0|
Pack maternity underwear and pads|1|E|0|
Pack nursing bras and breast pads|1|E|0|
Toothbrush and toothpaste|1|E|0|
Shampoo and shower gel|1|E|0|
Going-home clothes|1|E|0|
Phone charger|1|E|0|
Water bottle|1|E|0|
Lip balm and hair ties|1|R|0|
Snacks|1|R|0|
Long charging cable|1|R|0|
Perineal wash bottle|1|R|0|`,
'💙 Hospital Bag — Dad':`Identification documents|1|E|0|
Phone charger|1|E|0|
Power bank|1|R|0|
Change of clothes|1|R|0|
Toiletries|1|R|0|
Snacks and drinks|1|R|0|
Comfortable shoes|1|R|0|
Headphones|1|O|0|`,
'📋 Documents & Appointments':`Mutterpass|1|E|0|
Health insurance card|1|E|0|
Parents identification documents|1|E|0|
Marriage certificate|1|E|0|
Hospital birth registration|1|E|0|
Find Hebamme|1|E|0|
Find Kinderarzt|1|E|0|
Prepare Elternzeit|1|R|0|
Prepare Elterngeld|1|R|0|
Prepare Kindergeld|1|R|0|
Register baby health insurance after birth|1|R|0|
Obtain birth certificate after birth|1|R|0|
Arrange U2/U3 examinations|1|R|0|`};
