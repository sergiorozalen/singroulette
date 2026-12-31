// The songs. Edit freely: the game reads whatever is here.
// Each "#" line sets the group for the songs under it: language (en, es), voice (f woman, m man, g duet or group), mood (1 sober, 2 tipsy, 3 drunk).
// Then one song per line: YouTube id | title | artist
const SONGS = `
#en f 1
BPRoNqB2XK8|Someone Like You|Adele
x8SpSPBeeUE|Make You Feel My Love|Adele
r9lVYyhkqUU|Jolene|Dolly Parton
7rmxIEjMNX0|Torn|Natalie Imbruglia
m497f9hB9Gs|Ironic|Alanis Morissette
yH2mILMKC-0|Valerie|Mark Ronson & Amy Winehouse
fO4wsNsXtDg|Flowers|Miley Cyrus
dJa-R_Pdyo0|Espresso|Sabrina Carpenter
Wm6-X6yPHVI|Fast Car|Tracy Chapman
vg79oI8qrmg|Thank You|Dido
nturlhtt7WA|Back to Black|Amy Winehouse
9sVKwwSvvLw|Always Remember Us This Way|Lady Gaga
M5Q0eiMzup0|If I Ain't Got You|Alicia Keys
C3y6jGCXiUA|Drivers License|Olivia Rodrigo
J_yZFlbnHxU|Birds of a Feather|Billie Eilish
zmrme4ulxIY|Time After Time|Cyndi Lauper
85zr83teaug|A Thousand Years|Christina Perri
#en f 2
st-yPBxRVPM|I Wanna Dance with Somebody|Whitney Houston
-Fg7m1ZqkxI|Girls Just Want to Have Fun|Cyndi Lauper
VwVuEZeM264|Man! I Feel Like a Woman!|Shania Twain
OqQz92Od-HU|9 to 5|Dolly Parton
ZqY3eONjX5k|Love Story|Taylor Swift
-i5MU14JLdw|Shake It Off|Taylor Swift
KUKyy4r-BO4|Firework|Katy Perry
d4L7iymCVHk|Pink Pony Club|Chappell Roan
n24s-klOW0c|Believe|Cher
3XKP4ffgXLE|Like a Virgin|Madonna
B8S0l--gHgA|Since U Been Gone|Kelly Clarkson
lhr_pPAJ0C4|Murder on the Dancefloor|Sophie Ellis-Bextor
hMF4h0gYN-0|Roar|Katy Perry
kfa-26JfdDA|Party in the USA|Miley Cyrus
qG520Uw8lUA|Call Me Maybe|Carly Rae Jepsen
nK9hD9_SAdU|Levitating|Dua Lipa
TsEYfkT4eF8|New Rules|Dua Lipa
Ep0-h-rGHRk|Bad Romance|Lady Gaga
u2K-525UPUA|A Thousand Miles|Vanessa Carlton
OJorUj0JA3w|Oops!... I Did It Again|Britney Spears
3hc24MkUdhM|Please Please Please|Sabrina Carpenter
mTW-Ut83PPU|Like a Prayer|Madonna
#en f 3
-dLeErrD9Oo|Total Eclipse of the Heart|Bonnie Tyler
FsUa8P-L2Ag|I Will Survive|Gloria Gaynor
cdgU8YmD3Kc|My Heart Will Go On|Celine Dion
8kotNQ07ZEw|I Will Always Love You|Whitney Houston
eiTOcxAmyLA|All by Myself|Celine Dion
PYpU2TxIzAM|...Baby One More Time|Britney Spears
prgoLEZTit0|Toxic|Britney Spears
O52enkT7pFE|Holding Out for a Hero|Bonnie Tyler
BBdPnDnmPzc|You Oughta Know|Alanis Morissette
X8Mygx8B54Y|The Best|Tina Turner
DjkCfplHxww|Good Luck, Babe!|Chappell Roan
QRo_bA0UZqs|Proud Mary|Tina Turner
CS1Xf9hfUCk|I Have Nothing|Whitney Houston
q2VpIxVFCRk|It's All Coming Back to Me Now|Celine Dion
b3iox_qUaUE|Chandelier|Sia
LOd3u6FtkAk|Rolling in the Deep|Adele
S78RmvtH79Y|Wrecking Ball|Miley Cyrus
AqYrOoZpsjg|Before He Cheats|Carrie Underwood
L409x_gvwm8|good 4 u|Olivia Rodrigo
ifCAfAzOBJM|Let It Go|Idina Menzel
#en m 1
sPMA1tqWuf4|Perfect|Ed Sheeran
s2XQ76mFwno|Your Song|Elton John
OU3699R53rs|Stand by Me|Ben E. King
nJRLaEwIKMU|Hallelujah|Jeff Buckley
VvjWl7lvrnk|Fly Me to the Moon|Frank Sinatra
gd4mB-zUcO8|Can't Help Falling in Love|Elvis Presley
Ug_OM0WzVmA|Let Her Go|Passenger
zvjhSC9_tjA|Ain't No Sunshine|Bill Withers
WDXiPavQjNg|Wonderful Tonight|Eric Clapton
JyKfmLkq3BU|As It Was|Harry Styles
0H3KpRuwBZ8|Someone You Loved|Lewis Capaldi
Dd9W3PthynU|Thinking Out Loud|Ed Sheeran
kn8YiDSYcq4|I'm Yours|Jason Mraz
MR70Dg0_o1A|Imagine|John Lennon
nkaOdoxNTB0|What a Wonderful World|Louis Armstrong
7C8034DlmIM|Stay with Me|Sam Smith
XWq1hK6XtjU|Riptide|Vance Joy
#en m 2
eXqBhDAlVCc|Billie Jean|Michael Jackson
G_icpb4-Qog|Faith|George Michael
1TIeDbnzp9M|Careless Whisper|George Michael
xrYUNv_qRVg|Uptown Girl|Billy Joel
vKrfesstaYg|I'm Still Standing|Elton John
Z6Zr01BfjBM|Suspicious Minds|Elvis Presley
9h5Z2UISS9g|Rock DJ|Robbie Williams
1M-QReIV_oM|Let's Dance|David Bowie
tOAs-c5jiuQ|Livin' la Vida Loca|Ricky Martin
95EeZWBvD8s|Locked Out of Heaven|Bruno Mars
o71_MatpYV0|Shape of You|Ed Sheeran
u_072m3oWT0|Can't Take My Eyes Off You|Frankie Valli
yPaHm9w-EEw|Beautiful Things|Benson Boone
Gart4SIWnX0|Cheerleader|Omi
1a5SWpp9Wfg|Baby|Justin Bieber
#en m 3
srLoAl1mhFw|Sweet Caroline|Neil Diamond
pGFEj-Dv3-0|Angels|Robbie Williams
tAEek8nO11c|My Way|Frank Sinatra
AiICGcP5SzM|Delilah|Tom Jones
iNQVPJdKbpA|It's Not Unusual|Tom Jones
8leAAwMIigI|Never Gonna Give You Up|Rick Astley
rW2541x8VzY|Piano Man|Billy Joel
HqpJ8W80TVY|Rocket Man|Elton John
CmER6_swceY|Ice Ice Baby|Vanilla Ice
H2v54GjhhmQ|Copacabana|Barry Manilow
ei-VpgPozgQ|Ring of Fire|Johnny Cash
7aNW9hRKYA8|Take Me Home, Country Roads|John Denver
2bb67GtsI80|Take Me to Church|Hozier
uixkkqOQoD0|Hello|Lionel Richie
-h6zdzLK-hE|Lose Control|Teddy Swims
#en g 1
_nHT_k9Rswc|Shallow|Lady Gaga & Bradley Cooper
R_EXyGWI9rU|Wonderwall|Oasis
XZN3DaxqFuQ|Yellow|Coldplay
OhRUYf_yn_s|Let It Be|The Beatles
OaXvO6MW7LY|Islands in the Stream|Kenny Rogers & Dolly Parton
RpvbNiC6u_4|Dreams|Fleetwood Mac
gKjIiaAXfDs|Every Breath You Take|The Police
l5shwZTwHec|Somewhere Only We Know|Keane
3ynrjCFX_1A|Linger|The Cranberries
tzbsJjq7MME|Hotel California|Eagles
9pnmzgzx8Y8|With or Without You|U2
bi0hyLXusjo|Iris|Goo Goo Dolls
uw3zzQ-5g4o|Yesterday|The Beatles
dqIzep89HBw|Unchained Melody|The Righteous Brothers
yYgFs1_BUV0|Endless Love|Lionel Richie & Diana Ross
3f2X_gIJ_u4|A Million Dreams|The Greatest Showman
toHUpXZRgTQ|Somebody That I Used to Know|Gotye & Kimbra
#en g 2
WHayJZ3eMcE|Dancing Queen|ABBA
1YN5Emwwoss|Mamma Mia|ABBA
BTDPZQGqjY8|Wannabe|Spice Girls
Q4n99u6L9K8|Don't Go Breaking My Heart|Elton John & Kiki Dee
EVNFbhrJC-o|Summer Nights|Grease
5-4X6Ck-_0c|You're the One That I Want|Grease
RXCCXdSLB_4|Don't You Want Me|The Human League
bC4ER15Hj10|Take On Me|a-ha
hVwtABjAH0c|Stayin' Alive|Bee Gees
rGyX_pchRuA|Wake Me Up Before You Go-Go|Wham!
qWst8V-P9qw|Uptown Funk|Mark Ronson & Bruno Mars
NxilU56kPu0|I Want It That Way|Backstreet Boys
gWCGFjSH5HI|Golden|KPop Demon Hunters
SLrJwiLsa9A|What Makes You Beautiful|One Direction
YwP9YSnOayk|Breaking Free|High School Musical
VmXansa3xTg|Hey, Soul Sister|Train
V9aFf48jLPQ|Dynamite|BTS
MOEOT4EvfLo|Have You Ever Seen the Rain|Creedence Clearwater Revival
PqX8aA6w4bM|Sugar|Maroon 5
#en g 3
9Lxm0iSnKNc|Bohemian Rhapsody|Queen
Ep6G3P2v5ZA|Livin' on a Prayer|Bon Jovi
c1X3Lg7RVkk|Mr. Brightside|The Killers
GH5Brf0JPtA|Don't Look Back in Anger|Oasis
hb54rsJDT1g|I'm Gonna Be (500 Miles)|The Proclaimers
c8wn2fMYvns|Don't Stop Believin'|Journey
KUiPFviDAvg|We Are the Champions|Queen
G962z-4OL9E|Don't Stop Me Now|Queen
jzJYaBI8VJo|Tubthumping|Chumbawamba
wwQCD7Youiw|Y.M.C.A.|Village People
WdvCOnYsME4|Come On Eileen|Dexys Midnight Runners
bPCNwfUxNKU|(I've Had) The Time of My Life|Bill Medley & Jennifer Warnes
AQOt75axc0Y|Barbie Girl|Aqua
m8CEEkqQiiY|Zombie|The Cranberries
jbK7Ps-7Gfc|Teenage Dirtbag|Wheatus
s9Qc54Jp-6M|I Don't Want to Miss a Thing|Aerosmith
oLShwvZopls|What's Up?|4 Non Blondes
3WLy3AblvmQ|Creep|Radiohead
frpfRwGv6KU|Bring Me to Life|Evanescence
83ZFZPhxskc|Eye of the Tiger|Survivor
y3rHoAicOo4|It's My Life|Bon Jovi
FZqeU0TnNRM|The Winner Takes It All|ABBA
y_IIuMX0rHA|I Want to Break Free|Queen
enmHYsoCMkQ|Hey Jude|The Beatles
p1r1DHgYm9Y|I Want to Know What Love Is|Foreigner
zAbT9dr1R30|Alone|Heart
#es f 1
FV8nes2mEUQ|Antología|Shakira
OgKjV4PeKOc|Inevitable|Shakira
O5qfwBHFTyk|La soledad|Laura Pausini
EY_yAoLSa40|Limón y sal|Julieta Venegas
-xiQRsRm1is|Me voy|Julieta Venegas
ar18GgY9uyc|Por qué te vas|Jeanette
l_uXAPrHDQU|Soy rebelde|Jeanette
MlvUar0fP2k|Blanco y negro|Malú
nEmb3Q-ZiRE|Amor eterno|Rocío Dúrcal
i5TkpIBJh0M|Piensa en mí|Luz Casal
6kCprDlnxuE|6 de febrero|Aitana
FCCK1gpiqY0|Con la miel en los labios|Aitana
#es f 2
i7c3PQuRx6A|Fiesta|Raffaella Carrà
-KAYakBQ10o|Hay que venir al sur|Raffaella Carrà
I-d5Ajymk_U|Suerte|Shakira
20pdbrySDqI|BZRP Music Sessions #53|Shakira
wvPZm3sCQh8|Despechá|Rosalía
AJL7Jb0HoGE|La vida es un carnaval|Celia Cruz
g6welGexWN8|La chica ye-ye|Concha Velasco
cYNe-rgLodM|Tómbola|Marisol
5trvteiwpvQ|Bidi bidi bom bom|Selena
QKcnn65Jf3M|Como la flor|Selena
6E6o1zyVces|Todos me miran|Gloria Trevi
AKCUsOAELTs|SloMo|Chanel
fMQCbtKFskA|Antes muerta que sencilla|María Isabel
JquPpfYn7Uw|Nochentera|Vicco
sH_xuXARW2M|Soltera|Shakira
7VNJWoVgQVk|Loba|Shakira
FDaE9SgBtB4|Waka Waka (Esto es África)|Shakira
RbJe6mcqIPo|Si antes te hubiera conocido|Karol G
4kktZtZDjQo|Las solteras|Lola Indigo
4O6XWHefvTQ|Esa diva|Melody
wN7IA4HFiBs|El baúl de los recuerdos|Karina
#es f 3
V0n0X19EMlI|Como yo te amo|Rocío Jurado
YvRdy0wckcs|Se nos rompió el amor|Rocío Jurado
8zxIUZeZu_I|Como una ola|Rocío Jurado
MhI1ZOOhc7Y|La gata bajo la lluvia|Rocío Dúrcal
kNo6O-N1X1o|Costumbres|Rocío Dúrcal
IZqPoMyP3SI|Sobreviviré|Mónica Naranjo
4QYgdNOJ4YI|Desátame|Mónica Naranjo
-JOA6do32mo|Rata de dos patas|Paquita la del Barrio
kjmvbueJSEo|Un año de amor|Luz Casal
Dt1iQVG7Ftc|Pena, penita, pena|Lola Flores
T4koClaucAk|Potra salvaje|Isabel Aaiún
#es m 1
61RIAnruNOk|Corazón partío|Alejandro Sanz
9x-Xx_uXQyI|A Dios le pido|Juanes
xjNdiI35JmU|La camisa negra|Juanes
R32tR0AnPq0|Bailar pegados|Sergio Dalma
dMyHzRjXRek|Mediterráneo|Joan Manuel Serrat
wHqxDcnjhwo|Y nos dieron las diez|Joaquín Sabina
tP_qPszF214|19 días y 500 noches|Joaquín Sabina
l_e6ID-wTHs|Burbujas de amor|Juan Luis Guerra
s3OEsd-I_r8|Solamente tú|Pablo Alborán
TujUVB7ZbwA|Mi historia entre tus dedos|Gianluca Grignani
MwzA1iZGa7Q|Dejaría todo|Chayanne
LDX_ifhICYk|Si no estás|Íñigo Quintero
#es m 2
2k5IVqw5-X8|Bailando|Enrique Iglesias
hVW2G5CzrrI|Despacito|Luis Fonsi
7JixobgHhYA|Vivir mi vida|Marc Anthony
_M57hm9zQIc|Danza Kuduro|Don Omar
5kTywfvLzw4|Tacones rojos|Sebastián Yatra
_Wm454Unz8I|Suavemente|Elvis Crespo
hWcTF_lLhIk|Bulería|David Bisbal
ka5YJSyN8lI|Ave María|David Bisbal
DeBuHxF0rFA|Torero|Chayanne
xAJKyYamEL0|Propuesta indecente|Romeo Santos
9Cj4SdQOOXc|Soy un truhán, soy un señor|Julio Iglesias
v4QzNGBelOk|Caminando por la vida|Melendi
Km1nV6nbXh4|La bilirrubina|Juan Luis Guerra
AywkZs9Jf70|Será porque te amo|Sergio Dalma
fj1zglhEIgQ|Me has invitado a bailar|Dani Fernández
QNZkxrcwQAE|La bachata|Manuel Turizo
MZwDVO_18Ig|Felices los 4|Maluma
_6aFdf3vCVA|Ay, ay, ay|David Bisbal
JurFKjXeWZQ|Buenos Aires|Luis Fonsi
#es m 3
sIH-BX56mcY|Mi gran noche|Raphael
jJEY7aSRzoE|Escándalo|Raphael
OMWahyEJooY|Vivir así es morir de amor|Camilo Sesto
i6CBH_jDkD8|El rey|Vicente Fernández
CI-ew0Qg32g|Mujeres divinas|Vicente Fernández
LeQPAPC86gs|Libre|Nino Bravo
MUAjTGceHAM|Un beso y una flor|Nino Bravo
qM8XcTDeleA|Que viva España|Manolo Escobar
Wf3jpcl9mnU|Mi carro|Manolo Escobar
3XOO6WmgOrM|Amante bandido|Miguel Bosé
n33adUFoeS8|Gavilán o paloma|José José
ZhcHadU8vxA|Volando voy|Camarón de la Isla
KtSydPBrAZE|Búscate un hombre que te quiera|El Arrebato
QfQv2w5lcwc|A mi manera|My Way in Spanish
U_PjYN9lRIk|Mujeres y vino|Manolo Escobar
rVgVKpDisOg|Color esperanza|Diego Torres
#es g 1
v1f9nZMlco0|Rosas|La Oreja de Van Gogh
JKRpNZuNOao|Jueves|La Oreja de Van Gogh
JLT7-IFv4H4|Eres tú|Mocedades
VjNhDWjZnVY|Hijo de la luna|Mecano
k4cngzwxr4M|Mujer contra mujer|Mecano
Xkxkm_GV6Cg|La flaca|Jarabe de Palo
l74cWsopq0Q|Sin ti no soy nada|Amaral
chb9iV0WsKU|De música ligera|Soda Stereo
2mDc8XfsSDU|Chica de ayer|Nacha Pop
ngNTFq2vdYY|Rayando el sol|Maná
rYEAMDo1qvQ|Princesas|Pereza
dLO5e7fepKk|Vivo por ella|Andrea Bocelli & Marta Sánchez
EL9SRPfn8oM|La playa|La Oreja de Van Gogh
RlbnJAvuFYA|Moriría por vos|Amaral
NDotOYeUWFI|El secreto de las tortugas|Maldita Nerea
#es g 2
PoEKHZ_pSu4|Aserejé|Las Ketchup
p4gAiilP1H4|Me colé en una fiesta|Mecano
I9UQlSRaXHE|Hoy no me puedo levantar|Mecano
wII5S4_Pic0|Zorra|Nebulossa
PD3in5baNDA|A quién le importa|Alaska y Dinarama
As4RW0HayHM|Venezia|Hombres G
Nc1YbpG0X6Y|Yo quiero bailar|Sonia y Selena
FtJBFjiTF9M|Obsesión|Aventura
-uY1O0lx5L0|La bicicleta|Carlos Vives & Shakira
FynXV_rvm6M|La tortura|Shakira & Alejandro Sanz
1Ez0qWEF7bY|Bamboleo|Gipsy Kings
0IzWvEM6WTk|Noches de bohemia|Navajita Plateá
e7LjugT4fvM|Colgando en tus manos|Carlos Baute & Marta Sánchez
opDNeGKLW6I|Sin documentos|Los Rodríguez
Yhasl7xIVY4|Marta, Sebas, Guille y los demás|Amaral
rd_57HN-CSU|Cómo te atreves|Morat
8Apbg9_-Dgs|Clavaíto|Chanel & Abraham Mateo
8XUqej6sg-Q|La bamba|Los Lobos
HpFrFLZM1Hc|Oye mi amor|Maná
kzn0Abzpl80|Akureyri|Aitana & Sebastián Yatra
#es g 3
LsWYt2vDBJA|Devuélveme a mi chica|Hombres G
rzt4Y430w2k|Macarena|Los del Río
AGDd36pgHgQ|Te estoy amando locamente|Las Grecas
enBGStvJzMA|La raja de tu falda|Estopa
qFgt474GC9U|Tu calorro|Estopa
nz9wLfUfbn4|Lamento boliviano|Enanitos Verdes
-NhDxrvnk0A|Clavado en un bar|Maná
hGdUDzXRuo4|No puedo vivir sin ti|El Canto del Loco
VmyxJilvHuc|Soldadito marinero|Fito & Fitipaldis
fBL5i-DuOog|Entre dos tierras|Héroes del Silencio
LcCyrEkiKrE|20 de abril|Celtas Cortos
w_fNa783Smo|Resistiré|Dúo Dinámico
5PXVycKX-3w|Olvídame y pega la vuelta|Pimpinela
-1iEOi59cvI|Amigos para siempre|Los Manolos
zwTs5c_BJ4E|Que te quería|La 5ª Estación
`;
