// Dane świata gry: kraje, kluby, akcje meczowe, zdarzenia. Wszystkie kluby i nazwiska są zmyślone.
const SK = ['TEM','STR','POD','TEC','OBR','FIZ','MEN'];
const SKN = {TEM:'Pace',STR:'Shooting',POD:'Passing',TEC:'Technique',OBR:'Defending',FIZ:'Physical',MEN:'Mentality'};
const SKG = {TEM:'Reflexes',STR:'Kicking',POD:'Passing',TEC:'Handling',OBR:'Positioning',FIZ:'Physical',MEN:'Mentality'};
// pozycja: [nazwa, grupa, x, y na boisku (atak w prawo)]
const POS = {
  BR:['Goalkeeper','GK',.05,.5], LO:['Left-back','DEF',.27,.14], ŚO:['Centre-back','DEF',.2,.38], PO:['Right-back','DEF',.27,.86],
  DP:['Defensive midfielder','MID',.38,.5], LP:['Left midfielder','WING',.5,.14], ŚP:['Central midfielder','MID',.48,.4], PP:['Right midfielder','WING',.5,.86],
  OP:['Attacking midfielder','MID',.6,.55], LS:['Left winger','WING',.7,.15], PS:['Right winger','WING',.7,.85], N:['Striker','ATT',.76,.5]};
// skróty na ekranie; klucze zostają, bo są w zapisach gry
const PSH = {BR:'GK',LO:'LB',ŚO:'CB',PO:'RB',DP:'DM',LP:'LM',ŚP:'CM',PP:'RM',OP:'AM',LS:'LW',PS:'RW',N:'ST'};
const WG = {
  GK:{TEM:.25,TEC:.25,OBR:.25,FIZ:.1,MEN:.1,POD:.05,STR:0}, DEF:{OBR:.38,FIZ:.2,TEM:.15,MEN:.12,POD:.1,TEC:.05,STR:0},
  MID:{POD:.3,TEC:.22,MEN:.15,FIZ:.12,OBR:.11,STR:.1,TEM:0}, WING:{TEM:.28,TEC:.27,POD:.17,STR:.15,MEN:.07,FIZ:.06,OBR:0},
  ATT:{STR:.38,TEC:.18,TEM:.16,MEN:.12,FIZ:.11,POD:.05,OBR:0}};
const GRN = {GK:'goalkeepers',DEF:'defenders',MID:'midfielders',WING:'wingers',ATT:'strikers'};
// flagi: kierunek pasów + kolory, albo krzyż
const NAT = {
  pl:['Poland',78,'h#fff,#dc3545',1], en:['England',87,'+#fff,#d02c3a',1], es:['Spain',88,'h#c8202f,#f6c42c,#f6c42c,#c8202f',1], de:['Germany',85,'h#161616,#d6332c,#f4c531',1],
  it:['Italy',84,'v#1f9150,#fff,#cf3140',1], fr:['France',88,'v#254a9c,#fff,#e03a44',1], pt:['Portugal',85,'v#1c7a45,#1c7a45,#d52f35,#d52f35,#d52f35',1], nl:['Netherlands',84,'h#b5293a,#fff,#27508f',1],
  be:['Belgium',81,'v#161616,#f3cf3f,#dd3545',1], hr:['Croatia',81,'h#e0313c,#fff,#233f8f',1], dk:['Denmark',79,'n#c9243a,#fff',1], se:['Sweden',77,'n#1c65a6,#f7cb35',1],
  ch:['Switzerland',78,'c#d62c33,#fff',1], at:['Austria',77,'h#d93340,#fff,#d93340',1], ua:['Ukraine',77,'h#2c6fc1,#f8d640',1], cz:['Czechia',76,'h#fff,#d22f3a',1],
  br:['Brazil',87,'o#1d9150,#f6d338,#27468f',0], ar:['Argentina',88,'h#7ab7e4,#fff,#7ab7e4',0], us:['USA',76,'h#c23344,#fff,#c23344,#fff,#c23344',0], jp:['Japan',78,'o#fff,#c8203a,#c8203a',0],
  ma:['Morocco',82,'o#c02a33,#1d7547,#c02a33',0], ng:['Nigeria',76,'v#1b8a52,#fff,#1b8a52',0], sn:['Senegal',78,'v#1c8d50,#f7dd45,#dc2f3b',0], mx:['Mexico',77,'v#1c7450,#fff,#ca2738',0]};
const CC = ['pl','en','es','de','it','fr'];
const LG = {
  pl:{n:['Eagle League','Eagle League 2','Eagle League 3'],s:[[56,73],[44,57],[38,49]],tax:19,w:.8,lang:'Polish',cup:'Poland Cup'},
  en:{n:['Royal League','Royal League 2','Royal League 3'],s:[[69,90],[51,67],[42,54]],tax:40,w:1.5,lang:'English',cup:'England Cup'},
  es:{n:['Iberian League','Iberian League 2','Iberian League 3'],s:[[67,90],[50,65],[41,53]],tax:30,w:1.15,lang:'Spanish',cup:'Spain Cup'},
  de:{n:['Federal League','Federal League 2','Federal League 3'],s:[[67,89],[50,66],[41,53]],tax:35,w:1.15,lang:'German',cup:'Germany Cup'},
  it:{n:['Italica League','Italica League 2','Italica League 3'],s:[[66,88],[49,64],[40,52]],tax:32,w:1.1,lang:'Italian',cup:'Italy Cup'},
  fr:{n:['Gallic League','Gallic League 2','Gallic League 3'],s:[[64,88],[49,63],[40,52]],tax:33,w:1.05,lang:'French',cup:'France Cup'}};
// 24 kluby na kraj: 12 najwyższej ligi (od najsilniejszego), potem 12 zaplecza
const CLN = {
pl:'Syrena Warsaw|Koziołki Poznań|Smok Krakow|Sowa Częstochowa|Neptun Gdańsk|Kuźnia Zabrze|Tkacz Łódź|Krasnal Wrocław|Żubr Białystok|Kotwica Szczecin|Szyb Katowice|Koziorożec Lublin|Piernik Toruń|Bryza Gdynia|Olimpijczyk Opole|Wieża Radom|Dzwon Kielce|Rzeka Bydgoszcz|Brama Rzeszów|Jeziorak Olsztyn|Hejnał Tarnów|Winnica Zielona Góra|Skała Nowy Sącz|Mewa Koszalin',
en:'Manchester Bees|London Gunpowder|Liverpool Mersey|West London Lions|Newcastle Tyne|Birmingham Forge|North London Crown|Brighton Pier|Nottingham Oaks|Leeds Roses|Wolverton Pack|Southampton Docks|Sheffield Steel|Leicester Hunt|Norwich Larks|Bristol Harbour|Cardiff Dragons|Derby Rams Town|Coventry Spires|Hull Trawlers|Stoke Kilns|Preston Mill|Plymouth Sail|Oxford Quill',
es:'Corona Madrid|Barcelona Catalana|Madrid Oso|Seville Giralda|Bilbao Hierro|Valencia Naranja|San Sebastián Bahía|Betica Sur|Vigo Mar|Malaga Sol|Zaragoza León|Palma Isla|Gijón Norte|Cadiz Faro|Granada Alta|La Coruña Torre|Alicante Costa|Murcia Huerta|Valladolid Pisuerga|Oviedo Azul|Cordoba Patio|Santander Ola|Burgos Cid|Almeria Desierto',
de:'Munich Isar|Dortmund Zeche|Leipzig Messe|Leverkusen Werk|Berlin Bär|Frankfurt Main|Stuttgart Neckar|Hamburg Hafen|Bremen Musikanten|Cologne Dom|Mainz Druck|Freiburg Wald|Gelsenkirchen Kohle|Hanover Leine|Nuremberg Burg|Düsseldorf Rhein|Karlsruhe Fächer|Bochum Stahl|Kiel Förde|Augsburg Fugger|Dresden Elbe|Bielefeld Teuto|Rostock Kogge|Magdeburg Halb',
it:'Milan Biscione|Turin Toro Nero|Naples Vesuvio|Milan Duomo|Rome Lupa|Rome Aquila|Bergamo Alta|Florence Giglio|Bologna Torri|Genoa Lanterna|Verona Arena|Udine Friuli|Palermo Conca|Bari Levante|Parma Ducale|Cagliari Mori|Venice Leone|Lecce Barocco|Empoli Vetro|Perugia Grifo|Ancona Dorica|Pisa Torre|Modena Motori|Trieste Bora',
fr:'Paris Lumière|Marseille Phare|Lyon Rhône|Monaco Rocher|Lille Nord|Nice Azur|Rennes Hermine|Lens Mineurs|Strasbourg Cigogne|Nantes Loire|Bordeaux Vigne|Montpellier Soleil|Toulouse Violette|Saint-Étienne Forge|Reims Sacre|Brest Rade|Metz Lorraine|Grenoble Alpes|Dijon Moutarde|Caen Normand|Ajaccio Maquis|Le Havre Port|Tours Château|Angers Ardoise'};
// trzecia liga: po 12 klubów na kraj, numery od 144
const CL3 = {
pl:'Płomień Legnica|Orzeł Suwałki|Bór Piła|Hutnik Elbląg|Czarni Zamość|Fala Kołobrzeg|Górnik Jaworzno|Lotnik Mielec|Dąb Leszno|Iskra Siedlce|Warta Konin|Gryf Słupsk',
en:'Reading Biscuits|Swindon Rail|Wigan Cotton|Exeter Ramparts|Lincoln Bells|York Minster|Carlisle Border|Blackpool Lights|Ipswich Plough|Luton Hatters Row|Burton Brew|Bath Romans',
es:'Huelva Mina|Lugo Muralla|Cartagena Puerto|Albacete Navaja|Logroño Rioja|Salamanca Plaza|Cáceres Cigüeña|Girona Onyar|Tarragona Arco|León Catedral|Jaén Olivo|Toledo Espada',
de:'Aachen Kaiser|Kassel Herkules|Ulm Münster|Münster Pleister|Lübeck Holsten|Erfurt Krämer|Jena Optik|Trier Porta|Würzburg Franken|Regensburg Donau|Osnabrück Hase|Cottbus Spree',
it:'Catania Etna|Foggia Grano|Siena Palio|Ravenna Mosaico|Cremona Violino|Ferrara Estense|Livorno Porto|Salerno Golfo|Vicenza Palladio|Como Lago|Taranto Ionio|Novara Riso',
fr:'Nancy Chardon|Amiens Somme|Troyes Champagne|Orléans Pucelle|Limoges Porcelaine|Avignon Pont|Pau Pyrénées|Valence Drôme|Nîmes Arènes|Colmar Alsace|Laval Mayenne|Bayonne Basque'};
const NM = {
pl:'Nowak Kowal Wrona Zając Sikora Dudek Baran Wilk Lis Mazur Krawiec Górski Pawlik Stępień Czajka Jastrząb Urban Bielik',
en:'Walker Hughes Barnes Cole Foster Reed Shaw Marsh Doyle Bennett Pike Holt Archer Webb Quinn Nash Frost Ellis',
es:'Navarro Ibáñez Molina Vega Soto Rivas Campos Lorca Prieto Duarte Alonso Mora Santos Bravo Rey Paredes Luna Gil',
de:'Schwarz Becker Vogel Krüger Lang Brandt Winter Roth Keller Busch Seidel Horn Jansen Falk Pohl Stark Adler Thiel',
it:'Ferri Romano Esposito Greco Conti Rinaldi Marini Costa Villa Serra Longo Gallo Leone Bruno Testa Riva Sala Monti',
fr:'Moreau Girard Lefort Mercier Blanc Faure Roche Dumas Garnier Noël Perrin Renaud Colin Brun Lambert Marchand Diallo Keita'};
const LOOK = {skin:['#f6d9bf','#e6b88f','#c98f62','#9a6240','#6b4029'],hair:['#241a16','#5a3826','#a8672f','#dcb35c','#b9b9b4','#a83a2c'],style:['Short','Mohawk','Long','Curly','Bald','Bun']};
const BG = {
  ulica:['Street football','Dribbling and cheek from the neighbourhood pitch',{TEC:5,TEM:3,POD:-3,OBR:-3,FIZ:-2}],
  akad:['Academy','Solid basics and a good football brain',{POD:3,MEN:4,FIZ:-3,TEM:-2,TEC:-1}],
  atleta:['Athletics','Runs faster and longer than the rest',{TEM:5,FIZ:5,TEC:-4,POD:-3,STR:-2}]};
const STY = {
  lis:['Fox in the box','STR'], wieza:['Powerhouse','FIZ'], magik:['Magician','TEC'], rakieta:['Speedster','TEM'], mozg:['Playmaker','POD'], skala:['The Rock','OBR'], lider:['Ice cold','MEN']};

/* Akcje. opt: t tytuł, s umiejętności, b szansa bazowa, r nagroda:
   gol | ast:p (kolega strzela z szansą p) | dalej:id | plus | stop ;  z porażka: nic | kontra:p | faul | karny ; f polot (bonus oceny)
   dr: akcja rysowana: s tylko strzał, p tylko podanie, sp jedno i drugie; bez dr wybór z listy (opcje służą wtedy też symulacji) */
const MOM = {
 sam:{dr:'sp',g:'ATT WING MID',l:[.84,.5],x:'Through the defence! Only the keeper to beat.',o:[
  {t:'Low by the post',s:['STR','MEN'],b:.46,r:'gol'},{t:'Round the keeper',s:['TEC','TEM'],b:.4,r:'gol',f:.2},{t:'Chip the keeper',s:['TEC'],b:.33,r:'gol',f:.4}]},
 pole:{g:'ATT',l:[.86,.42],x:'A cross comes in and you have a defender on your back.',o:[
  {t:'Header to the far corner',s:['FIZ','STR'],b:.31,r:'gol'},{t:'Lay it off to a teammate',s:['FIZ','POD'],b:.58,r:'ast:.34'},{t:'Overhead kick',s:['TEC','STR'],b:.14,r:'gol',f:.8}]},
 szesn:{dr:'s',g:'ATT MID WING',l:[.77,.5],x:'The ball drops at your feet just outside the box.',o:[
  {t:'Hit it first time',s:['STR'],b:.24,r:'gol',f:.2},{t:'Control it and beat your man',s:['TEC'],b:.52,r:'dalej:sam',z:'nic'},{t:'Lay it out wide',s:['POD'],b:.74,r:'ast:.18'}]},
 skrz:{g:'WING ATT',l:[.72,.14],x:'You\'re on the touchline with one defender in front of you.',o:[
  {t:'Beat him for pace',s:['TEM'],b:.5,r:'dalej:kon',z:'nic'},{t:'Cut inside and shoot',s:['TEC','STR'],b:.24,r:'gol',f:.3},{t:'Cross it early',s:['POD'],b:.6,r:'ast:.25'}]},
 kon:{dr:'p',g:'',l:[.9,.2],x:'The defender is beaten! You\'re at the byline.',o:[
  {t:'Cut it back to the spot',s:['POD','MEN'],b:.62,r:'ast:.55'},{t:'Shoot from a tight angle',s:['STR'],b:.29,r:'gol',f:.2},{t:'Nutmeg and drive at goal',s:['TEC'],b:.36,r:'dalej:sam',f:.4}]},
 kontra:{g:'ATT WING',l:[.62,.45],x:'Counter-attack! Three on two and you\'re carrying the ball.',o:[
  {t:'Through ball to a teammate',s:['POD'],b:.52,r:'ast:.5'},{t:'Go all the way alone',s:['TEM','TEC'],b:.42,r:'dalej:sam',f:.2},{t:'Slow down and keep the ball',s:['MEN'],b:.86,r:'plus'}]},
 wolny:{dr:'sp',g:'MID WING ATT',l:[.74,.42],x:'Free kick outside the box. The wall is set and it\'s all yours.',o:[
  {t:'Over the wall, top corner',s:['TEC','STR'],b:.17,r:'gol',f:.4},{t:'Hard and low under the wall',s:['STR','MEN'],b:.15,r:'gol',f:.3},{t:'Cross it to the centre-back',s:['POD'],b:.58,r:'ast:.28'}]},
 karny:{dr:'s',g:'',l:[.885,.5],pen:1,x:'Penalty! The keeper dances on his line, the ball is on the spot.',o:[
  {t:'Placed by the post',s:['STR','MEN'],b:.76,r:'gol'},{t:'Power under the bar',s:['STR'],b:.73,r:'gol'},{t:'Panenka',s:['TEC','MEN'],b:.6,r:'gol',f:.4}]},
 rozg:{dr:'p',g:'MID',l:[.55,.5],x:'You turn with the ball in midfield. Your striker runs into space.',o:[
  {t:'Through ball',s:['POD','TEC'],b:.42,r:'ast:.5',f:.1},{t:'Switch the play',s:['POD'],b:.62,r:'ast:.2'},{t:'Safe pass sideways',s:['MEN'],b:.9,r:'plus'}]},
 press:{g:'MID',l:[.42,.5],x:'Two opponents press you and your keeper has just played it your way.',o:[
  {t:'Turn out of the press',s:['TEC'],b:.5,r:'dalej:rozg',z:'kontra:.35',f:.2},{t:'Play a one-two',s:['POD','MEN'],b:.68,r:'plus',z:'kontra:.25'},{t:'Clear it into touch',s:['FIZ'],b:.94,r:'plus'}]},
 dyst:{dr:'sp',g:'MID',l:[.7,.55],x:'They\'ve dropped deep. The crowd is shouting: shoot!',o:[
  {t:'Rocket from distance',s:['STR'],b:.15,r:'gol',f:.4},{t:'Carry it into the box',s:['TEC','TEM'],b:.36,r:'dalej:sam'},{t:'One-two with the striker',s:['POD'],b:.5,r:'ast:.38'}]},
 odb:{g:'MID DEF',l:[.35,.45],x:'An opponent carries the ball through the middle, looking for a pass.',o:[
  {t:'Slide tackle',s:['OBR','FIZ'],b:.5,r:'stop',z:'faul',f:.1},{t:'Intercept the pass',s:['OBR','MEN'],b:.54,r:'stop',z:'kontra:.3'},{t:'Hold him up and wait for help',s:['MEN'],b:.76,r:'plus',z:'kontra:.2'}]},
 jeden:{g:'DEF',l:[.17,.4],x:'Their striker is running straight at you. Only the keeper is behind you.',o:[
  {t:'Clean slide tackle',s:['OBR'],b:.5,r:'stop',z:'karny',f:.2},{t:'Push him out wide',s:['FIZ','OBR'],b:.6,r:'stop',z:'kontra:.35'},{t:'Track back and block the shot',s:['TEM'],b:.52,r:'stop',z:'kontra:.4'}]},
 wrzut:{g:'DEF',l:[.12,.52],x:'A cross into your box, heading for the far post.',o:[
  {t:'Head it clear',s:['FIZ','OBR'],b:.62,r:'stop',z:'kontra:.35'},{t:'Nod it calmly to the keeper',s:['MEN','TEC'],b:.5,r:'stop',z:'kontra:.5',f:.2},{t:'Block off the striker',s:['FIZ'],b:.66,r:'plus',z:'karny'}]},
 roznyA:{g:'DEF',l:[.9,.45],x:'Corner for your team. You\'re going up for it.',o:[
  {t:'Attack the near post',s:['FIZ','MEN'],b:.2,r:'gol'},{t:'Leap at the far post',s:['FIZ'],b:.18,r:'gol',f:.1},{t:'Screen for a teammate',s:['MEN'],b:.6,r:'ast:.22'}]},
 wypr:{dr:'p',g:'DEF',l:[.28,.3],x:'You have the ball at the back and plenty of space ahead.',o:[
  {t:'Drive forward with the ball',s:['TEM','TEC'],b:.46,r:'dalej:rozg',z:'kontra:.35',f:.2},{t:'Long ball over the top',s:['POD'],b:.4,r:'ast:.4'},{t:'Short to the midfielder',s:['POD','MEN'],b:.88,r:'plus'}]},
 // pojedynki: duel 'czas' (refleks) albo 'tap' (stukanie); jedyna opcja opisuje skutek wygranej i porażki
 poj1:{duel:'czas',g:'WING ATT MID',l:[.7,.26],x:'A defender squares up to you, one on one. Beat him!',o:[{t:'Dribble',s:['TEC','TEM'],b:.5,r:'dalej:sam',z:'kontra:.2',f:.2}]},
 poj2:{duel:'tap',g:'ATT WING',l:[.66,.44],x:'A long ball over the top. Race the defender to it!',o:[{t:'Sprint',s:['TEM'],b:.5,r:'dalej:sam',z:'nic'}]},
 poj3:{duel:'czas',g:'ATT',l:[.88,.44],x:'A high ball into the box. Win the header and set up a teammate!',o:[{t:'Header',s:['FIZ','STR'],b:.5,r:'ast:.45',z:'nic'}]},
 poj4:{duel:'tap',g:'MID',l:[.52,.48],x:'Shoulder to shoulder in midfield. The ball is anyone\'s!',o:[{t:'Shoulder battle',s:['FIZ'],b:.5,r:'dalej:rozg',z:'kontra:.3'}]},
 poj5:{duel:'tap',g:'DEF',l:[.22,.34],x:'The winger is getting away from you. Catch him!',o:[{t:'Chase',s:['TEM'],b:.5,r:'stop',z:'kontra:.5'}]},
 poj6:{duel:'czas',g:'DEF MID',l:[.3,.5],x:'An opponent tries to go past you. Time it right and win the ball!',o:[{t:'Tackle',s:['OBR'],b:.5,r:'stop',z:'faul',f:.1}]},
 poj7:{duel:'czas',g:'GK',l:[.06,.5],x:'The striker is through on you. Win this test of nerves!',o:[{t:'Duel with the striker',s:['TEM','OBR'],b:.46,r:'stop',z:'gol',f:.2}]},
 obr1:{g:'GK',l:[.045,.5],x:'One on one with you! He\'s closing in on the box.',o:[
  {t:'Come out and narrow the angle',s:['OBR','TEM'],b:.5,r:'stop',z:'gol'},{t:'Stay on your line',s:['TEM'],b:.44,r:'stop',z:'gol'},{t:'Dive at his feet',s:['TEC','MEN'],b:.46,r:'stop',z:'gol',f:.3}]},
 obr2:{g:'GK',l:[.04,.48],x:'A fierce shot from outside the box, heading for the top corner!',o:[
  {t:'Tip it over for a corner',s:['TEM','FIZ'],b:.7,r:'stop',z:'gol'},{t:'Catch the ball',s:['TEC'],b:.58,r:'stop',z:'gol',f:.2},{t:'Spectacular one-handed save',s:['TEM','TEC'],b:.6,r:'stop',z:'gol',f:.3}]},
 obr3:{g:'GK',l:[.06,.45],x:'A cross into the six-yard box, bodies everywhere.',o:[
  {t:'Punch it clear',s:['FIZ'],b:.74,r:'stop',z:'kontra:.5'},{t:'Come out and claim it',s:['TEC','OBR'],b:.62,r:'stop',z:'kontra:.6',f:.2},{t:'Wait for the shot',s:['TEM'],b:.64,r:'stop',z:'gol'}]},
 wykop:{dr:'p',g:'GK',l:[.07,.5],x:'The ball is in your hands and they haven\'t got back yet.',o:[
  {t:'Quick throw to the winger',s:['POD'],b:.55,r:'ast:.3',z:'kontra:.15'},{t:'Long kick to the striker',s:['STR'],b:.42,r:'ast:.35'},{t:'Calm the game down',s:['MEN'],b:.94,r:'plus'}]},
 karnyB:{g:'',l:[.04,.5],pen:1,x:'Penalty to the opposition. You\'re on the line and the stadium holds its breath.',o:[
  {t:'Dive left',s:['TEM'],b:.27,r:'stop',z:'gol'},{t:'Dive right',s:['TEM'],b:.27,r:'stop',z:'gol'},{t:'Read his foot to the end',s:['OBR','MEN'],b:.3,r:'stop',z:'gol',f:.3}]}};

// zdarzenia poza boiskiem; efekty: m morale, c trener, k kibice, s sława, e energia, h pieniądze (× tygodniówka), x umiejętność, r relacje z klubem
const EV = [
 ['A reporter asks about the manager','“Is the manager getting the best out of you?” The camera is rolling.',[['Praise the manager',{c:5,s:1}],['Say honestly you want to play more',{c:-6,s:4,k:2,r:-3}],['No comment',{m:1}]]],
 ['Dressing room party','The lads are celebrating the captain\'s birthday. It will be a late one.',[['Party until morning',{m:8,e:-22,c:-3}],['Drop in for an hour',{m:4,e:-6}],['Stay at home',{m:-2,e:6}]]],
 ['The kid with a poster','A young fan has waited three hours outside the training ground for your autograph.',[['Sign it and give him your shirt',{k:5,s:1,m:3}],['Quick autograph and into the car',{k:2}],['Walk past',{k:-5,m:-2}]]],
 ['Extra training','The assistant offers an hour of work on your weaker side.',[['Stay behind',{e:-12,x:'slaba',c:3}],['Ask to work on your strength',{e:-12,x:'atut'}],['Say no, your body needs rest',{e:5,c:-2}]]],
 ['Photo online','Someone posted a photo of you with fast food at midnight.',[['Make a joke of it',{s:4,k:2,c:-2}],['Apologise',{c:2,s:-1}],['Block the comments',{k:-4}]]],
 ['Training ground bust-up','Your rival for a place goes in hard on you. For the second time.',[['Get him back on the next play',{m:3,c:-5}],['Talk to him after training',{m:2,c:2,x:'MEN'}],['Ignore it',{m:-3}]]],
 ['A call from home','Your family needs help with a renovation.',[['Send money',{h:-2,m:6}],['Go and help',{e:-15,m:8}],['Explain you can\'t right now',{m:-5}]]],
 ['School visit','The club needs someone to meet the children.',[['Volunteer',{k:5,r:5,e:-5}],['Not this time',{r:-3}]]],
 ['A shady adviser','A stranger promises to double your savings in a month.',[['Invest three weeks\' wages',{h:'ryzyko'}],['No, thank you',{m:1}]]],
 ['The manager asks how you feel','You feel a slight twinge in your thigh. The manager is looking at you.',[['Admit it and rest',{e:18,c:1}],['Say everything is fine',{c:3,e:-10}]]],
 ['Football podcast','A popular podcast invites you for a two-hour chat.',[['Tell them everything',{s:6,e:-6,r:-5}],['Talk about the team',{s:3,r:4,e:-6}],['Decline',{}]]],
 ['The captain has advice','“You think too much on the pitch.” He suggests watching games together.',[['Sit down with him and the video',{x:'MEN',e:-4,m:2}],['I prefer my own way',{m:1,c:-1}]]],
 ['Boos from the touchline','A group of fans boos you at an open training session.',[['Go over and talk',{k:6,m:-1}],['Answer with a goal in the practice game',{k:2,m:3}],['Head for the dressing room',{k:-4,m:-4}]]],
 ['Charity match','You\'re invited to a Sunday match for a hospice.',[['Play',{e:-14,k:5,s:3,m:4}],['Donate a week\'s wages',{h:-1,k:4,m:3}],['Decline',{k:-1}]]],
 ['The chairman calls in the evening','The club is planning a season ticket campaign and wants your face on the posters. For free.',[['Agree',{r:7,k:3,e:-6}],['Agree, for a week\'s wages',{h:1,r:-4}],['Refuse',{r:-6,m:2}]]],
 ['Late for the bus','Your alarm didn\'t go off. The team bus waited fifteen minutes for you.',[['Apologise and pay the fine',{h:-.5,r:2}],['Blame the traffic',{r:-5,c:-3}],['Buy the team lunch',{h:-1,m:4,c:2}]]],
 ['The rival\'s shirt','A holiday photo shows you in the shirt of the club\'s biggest rival.',[['Delete it and apologise',{r:-1,k:-1}],['It\'s only a shirt',{r:-7,k:-6,s:5}],['Auction it for the hospital',{r:4,k:3,s:2}]]],
 ['The club is cutting costs','The director asks the players to wait for their bonuses.',[['Agree straight away',{h:-1,r:9}],['Agree after talking to the lads',{r:3,m:1}],['Demand your money on time',{r:-7,m:2}]]]];
// ruchy wobec klubu, jeden w tygodniu; 'pod' prośba o podwyżkę, 'tra' prośba o transfer
const CLUB = [
 ['Train with the juniors','An afternoon at the club academy',{r:5,e:-12}],
 ['Meet the club sponsors','Dinner, handshakes and photos',{r:4,s:1,e:-8}],
 ['Support the academy','Give the club a week of your wages',{r:9,k:3,h:-1}],
 ['Praise the club in an interview','Warm words about the board and the fans',{r:3,k:2,m:-1}],
 ['Demand a pay rise','The club dislikes these talks, and each one in a season gets harder',{r:-4},'pod'],
 ['Criticise the board in the media','It will make headlines',{r:-10,s:5,k:3}],
 ['Skip training','A day off without asking',{r:-7,c:-4,e:28,m:4}],
 ['Ask for a transfer','You will get more offers in the next window',{r:-18,k:-10},'tra']];

const SHOP = [
 ['korki','Custom boots',2500,'Match actions +1%'],['mata','Home gym',9000,'Training gives 5% more'],['fizjo','Personal physio',30000,'Nights restore 3 more energy'],
 ['trener','Personal coach',75000,'Training gives 12% more'],['mieszk','Flat with a view',220000,'Higher everyday morale'],['auto','Sports car',140000,'+4 fame'],
 ['menta','Sports psychologist',180000,'Match actions +2%'],['krio','Cryo chamber',450000,'Nights restore 4 more energy'],['fund',"Children's foundation",900000,'+15 fans, +6 fame'],['dom','House with a pitch',3000000,'Better morale and training']];
// sponsorzy (marki zmyślone): [nazwa, kategoria, sława, stawka tygodniowa]
const SPCAT=['Local','Boots','Clothing','Drinks','Tech and games','Luxury'];
const SPON = [['Corner Bakery',0,0,120],["Uncle Bob's Kebab",0,3,200],['City Taxis',0,7,350],['Bright Smile Dentist',0,12,600],
['Muddy Studs',1,12,900],['Swiftfoot',1,30,3500],['Thunderkick',1,50,8000],['Goldenstud',1,78,24000],
['Sock Republic',2,15,700],['Offside Wear',2,34,4200],['Northcurve',2,58,9000],['Maison Gavroche',2,86,34000],
['Fizzy Fox',3,20,1300],['Turbo Moose Energy',3,40,5000],['Pure Glacier Water',3,62,10000],
['Pixel Penalty',4,25,2000],['Hoot Phones',4,52,8000],['Galaxy Kick',4,75,20000],
['Tick & Tock Watches',5,48,7000],['Comet Motors',5,68,15000],['Aurelio Watches',5,85,32000]];
const ACT = {
 odp:['Rest',16,'Energy up'],fiz:['Physio',24,'Lots of energy, costs money'],med:['Media',-4,'Fame and fans'],jez:['Language lesson',-3,'Settle into the team faster'],bli:['Time with family',4,'Morale up'],roz:['Talk to manager',-2,'Better bond with the manager'],ana:['Opponent analysis',-3,'+2% in the next match']};
