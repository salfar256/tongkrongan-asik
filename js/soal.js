import { KUNCI_HERO } from './mlbb.js';

// BANK SOAL
// Satu baris = satu soal. Tambah, ubah, atau hapus baris sesuka hati.
//
// lelang   : Pertanyaan # jumlah jawaban # kunci1; kunci2; ...
//            Jumlah diisi hanya jika jawabannya terbatas (kuncinya lengkap) dan menjadi batas tawaran.
//            Blok bertanda "pai: true" menjadi bidang ilmu di paket Pendidikan Agama Islam.
//            Jika jumlah kosong, kunci dianggap "contoh jawaban".
// penyusup : kata satu | kata dua
// mungkin  : lanjutan kalimat "Siapa yang paling mungkin ..."

const PAKET_MENTAH = {
  umum: {
    nama: 'Umum', ikon: '☕',
    lelang: `
Sebutkan merek mi instan
Sebutkan nama kota di Jawa Barat##Bandung; Bogor; Bekasi; Depok; Cirebon; Sukabumi; Cimahi; Tasikmalaya; Banjar
Sebutkan provinsi di Indonesia
Sebutkan makanan yang digoreng
Sebutkan jenis kerupuk atau keripik
Sebutkan benda yang ada di warung kopi
Sebutkan hewan berkaki empat
Sebutkan buah yang berwarna kuning saat matang##Pisang; Mangga; Nanas; Pepaya; Lemon; Belimbing
Sebutkan merek sepeda motor atau tipenya
Sebutkan nama negara di Asia
Sebutkan nama negara berawalan huruf M##Malaysia; Maroko; Mesir; Meksiko; Myanmar; Maladewa; Mongolia; Mali
Sebutkan alasan orang telat datang
Sebutkan aplikasi yang ada di HP kebanyakan orang
Sebutkan jenis sambal
Sebutkan alat dapur
Sebutkan alat tukang bangunan
Sebutkan makanan yang dibungkus daun##Lontong; Lemper; Nagasari; Pepes; Arem-arem; Tempe; Lepet; Ketupat
Sebutkan nama jalan di sekitar sini
Sebutkan pemain sepak bola dunia
Sebutkan klub sepak bola Indonesia
Sebutkan cabang olahraga yang memakai bola
Sebutkan olahan ayam
Sebutkan olahan singkong##Getuk; Combro; Misro; Tape; Keripik; Opak; Tiwul; Gaplek
Sebutkan benda yang harus dicas
Sebutkan kata yang berakhiran "-an"
Sebutkan gaya andalan saat difoto
Sebutkan profesi yang memakai seragam
Sebutkan benda yang selalu hilang saat dicari
Sebutkan minuman saset
Sebutkan bumbu dapur
Sebutkan sayuran berwarna hijau
Sebutkan jenis ikan
Sebutkan permainan tradisional##Congklak; Gobak sodor; Kelereng; Layangan; Egrang; Petak umpet; Engklek; Bentengan
Sebutkan gunung di Indonesia
Sebutkan pulau di Indonesia
Sebutkan benda berbentuk bulat
Sebutkan suara hewan sambil ditirukan
Sebutkan alat musik
Sebutkan jajanan masa kecil
Sebutkan hal yang bikin emosi saat berkendara
Sebutkan kalimat khas ibu-ibu saat marah
Sebutkan isi tas ransel
Sebutkan bahasa daerah di Indonesia
Sebutkan pahlawan nasional
Sebutkan warna selain merah, kuning, dan hijau
Sebutkan nama teman yang pernah satu kelas denganmu
Sebutkan tempat wisata di Bogor
Sebutkan hewan yang bisa terbang
Sebutkan kendaraan umum
Sebutkan benda yang lebih kecil dari koin`,
    penyusup: `
kopi | teh
bakso | mi ayam
nasi goreng | nasi uduk
sate | cilok
motor | sepeda
angkot | bus
bantal | guling
sandal | sepatu
payung | jas hujan
sendok | garpu
kipas angin | AC
kasur | sofa
gitar | ukulele
hujan | gerimis
pantai | kolam renang
gunung | bukit
kucing | kelinci
ayam | bebek
nyamuk | lalat
cicak | tokek
semangka | melon
durian | nangka
jeruk | lemon
rendang | semur
pempek | siomay
martabak | terang bulan
es teh | es jeruk
kerupuk | keripik
dompet | tas
jam tangan | gelang
kacamata | masker
sabun | sampo
sikat gigi | sisir
cermin | jendela
lampu | lilin
pasar | minimarket
sekolah | tempat les
dokter | perawat
polisi | satpam
pilot | masinis
sepak bola | futsal
badminton | tenis meja
layangan | drone
ulang tahun | pernikahan
WhatsApp | Telegram
televisi | proyektor
charger | power bank
bensin | oli
helm | topi
mudik | liburan`,
    mungkin: `
nyasar padahal pakai Maps
bilang "otw" padahal masih di kasur
ketiduran saat rapat
menghabiskan gorengan duluan
lupa bawa dompet saat mau bayar
menangis menonton film kartun
jadi orang terkaya sepuluh tahun lagi
viral karena hal konyol
bertahan paling lama di pulau terpencil
panik duluan saat ada kecoak terbang
membalas chat tiga hari kemudian
salah kirim pesan ke grup keluarga
tertawa di saat yang tidak tepat
beli barang diskon yang tidak dibutuhkan
lupa kunci motor masih menggantung
jadi ketua RT
kuat makan pedas level tertinggi
paling rapi menyimpan barang
bisa tidur di mana saja
memulai diet besok, terus besok lagi
menjawab "terserah" lalu protes
jadi komentator sepak bola
berani masuk rumah kosong sendirian
hafal semua lirik lagu iklan
bicara sendiri saat berpikir
kehilangan sandal
bangun paling pagi saat liburan
menawar harga sampai penjualnya menyerah
diajak foto oleh orang asing
membuka usaha dan sukses
memecahkan gelas saat bertamu
menyetir sambil bernyanyi keras
menolong orang tanpa diminta
lupa hari ulang tahun temannya
menghabiskan kuota paling cepat
jadi penengah saat teman bertengkar
menyimpan ribuan tangkapan layar
tersesat di mal
memberi nasihat yang tidak ia lakukan sendiri
pulang paling akhir dari tongkrongan
jadi pelawak tunggal
menang lomba makan kerupuk
membawa bekal ke mana-mana
kaget oleh suara notifikasinya sendiri
paling jago menyimpan rahasia
membaca buku sampai tamat dalam sehari
menonton video tutorial lalu tetap gagal
mengajak nongkrong tetapi datang terakhir
mentraktir semua orang malam ini
memenangkan permainan ini`,
  },

  mlbb: {
    nama: 'Mobile Legends', ikon: '🎮',
    lelang: `
Sebutkan hero Mobile Legends apa saja
Sebutkan hero Tank##Tigreal; Franco; Akai; Khufra; Atlas; Johnson; Grock; Lolita; Belerick; Minotaur; Gloo; Hylos
Sebutkan hero Marksman##Layla; Miya; Bruno; Clint; Moskov; Karrie; Claude; Granger; Wanwan; Brody; Beatrix; Melissa
Sebutkan hero Mage##Eudora; Nana; Cyclops; Gord; Kagura; Valir; Pharsa; Vale; Cecilion; Yve; Xavier; Lylia
Sebutkan hero Assassin##Saber; Karina; Fanny; Hayabusa; Natalia; Lancelot; Helcurt; Gusion; Hanzo; Ling; Benedetta; Aamon
Sebutkan hero Fighter##Zilong; Alucard; Balmond; Chou; Alpha; Sun; Ruby; Leomord; Thamuz; Badang; Yu Zhong; Paquito
Sebutkan hero Support##Rafaela; Estes; Angela; Diggie; Floryn; Mathilda; Faramis
Sebutkan hero perempuan##Layla; Miya; Kagura; Fanny; Karina; Freya; Lesley; Guinevere; Odette; Nana
Sebutkan hero laki-laki##Tigreal; Alucard; Zilong; Chou; Gusion; Bruno; Clint; Granger; Lancelot
Sebutkan hero berawalan huruf A##Akai; Alucard; Alpha; Aldous; Angela; Argus; Atlas; Aurora; Aamon; Aulus; Arlott
Sebutkan hero berawalan huruf L##Layla; Lancelot; Lapu-Lapu; Leomord; Lesley; Ling; Lolita; Lunox; Luo Yi; Lylia
Sebutkan hero berawalan huruf B##Balmond; Bane; Bruno; Badang; Barats; Baxia; Beatrix; Belerick; Benedetta; Brody
Sebutkan hero berawalan huruf M##Miya; Minotaur; Moskov; Martis; Minsitthar; Masha; Mathilda; Melissa
Sebutkan hero yang punya skill hook atau tarikan##Franco; Atlas; Kaja
Sebutkan hero yang bisa menghilang##Natalia; Aamon; Lesley; Miya
Sebutkan hero yang gesit dan banyak dash##Lancelot; Gusion; Ling; Fanny; Benedetta; Wanwan; Hayabusa
Sebutkan hero yang bisa menyembuhkan teman##Rafaela; Estes; Floryn; Angela; Minotaur; Mathilda
Sebutkan urutan rank dari bawah##Warrior; Elite; Master; Grandmaster; Epic; Legend; Mythic
Sebutkan battle spell##Flicker; Retribution; Execute; Sprint; Purify; Inspire; Aegis; Petrify; Vengeance; Flameshot; Arrival; Revitalize
Sebutkan item attack##Blade of Despair; Endless Battle; Berserker's Fury; Windtalker; Malefic Roar; Haas's Claws; Demon Hunter Sword
Sebutkan item defense##Immortality; Antique Cuirass; Athena's Shield; Dominance Ice; Blade Armor; Cursed Helmet; Thunder Belt; Oracle
Sebutkan item magic##Lightning Truncheon; Holy Crystal; Blood Wings; Genius Wand; Divine Glaive; Glowing Wand; Ice Queen Wand; Enchanted Talisman
Sebutkan emblem##Tank; Assassin; Mage; Marksman; Fighter; Support; Common
Sebutkan alasan pemain saat kalah
Sebutkan kalimat yang sering muncul di chat saat tim kalah (yang sopan)
Sebutkan istilah dalam Mobile Legends##Push; Gank; Farming; Roam; Savage; Maniac; War; Last hit; Feeder; AFK; Recall
Sebutkan kelakuan pemain yang bikin satu tim kesal
Sebutkan tim esports Mobile Legends##RRQ Hoshi; ONIC; EVOS; Bigetron; Alter Ego; Geek Fam; Dewa United
Sebutkan hero yang memakai pedang##Alucard; Tigreal; Lancelot; Saber; Ling
Sebutkan hero yang memakai senjata api atau senapan##Layla; Clint; Granger; Lesley; Beatrix
Sebutkan hero yang bentuknya bukan manusia biasa##Nana; Belerick; Gloo; Akai; Minotaur; Diggie; Cyclops; Baxia; Uranus
Sebutkan hero yang wajib kamu ban
Sebutkan hero yang cocok untuk pemula##Layla; Miya; Zilong; Tigreal; Eudora; Balmond; Saber
Sebutkan makhluk atau objektif di map##Turtle; Lord; Buff merah; Buff biru; Lithowanderer; Minion; Turret`,
    penyusup: `
Layla | Miya
Tigreal | Franco
Gusion | Lancelot
Fanny | Ling
Zilong | Alucard
Eudora | Aurora
Nana | Diggie
Estes | Rafaela
Chou | Paquito
Hayabusa | Hanzo
Bruno | Clint
Kagura | Kadita
Atlas | Khufra
Johnson | Jawhead
Lesley | Granger
Balmond | Ruby
Angela | Floryn
Selena | Karina
Cyclops | Gord
Turtle | Lord
turret | minion
Flicker | Sprint
Retribution | Execute
Savage | Maniac
Mythic | Legend
Epic | Grandmaster
Gold Lane | EXP Lane
jungler | roamer
buff merah | buff biru
skin | emote
Immortality | Athena's Shield
Blade of Despair | Endless Battle
push turret | farming
ranked | classic
AFK | lag
ban hero | pick hero`,
    mungkin: `
menyalahkan sinyal setiap kali kalah
memilih hero yang belum pernah dimainkan saat ranked
recall padahal turret sedang diserang
naik ke Mythic duluan musim depan
tidak pernah melihat map
mencuri kill teman lalu bilang "maaf ya"
membeli skin padahal jarang main
bilang "satu match lagi" sampai subuh
memakai Layla terus-menerus
terkena hook Franco berkali-kali
paling sabar menghadapi satu tim yang ribut
memberi perintah tetapi mati duluan
mendapat Savage lalu bercerita seminggu
mengejar musuh sampai ke base lawan
lupa membeli item
turun rank tetapi tetap tersenyum
jadi roamer sejati tanpa mengeluh
dipanggil ibunya di tengah war
jadi pro player
jadi caster pertandingan
mati karena mengejar minion
bersembunyi di semak satu menit penuh
merebut buff jungler
baterainya habis saat late game
main lebih jago kalau ditonton
main lebih kacau kalau ditonton
kabur saat war lalu mengambil Lord sendirian
berteriak paling keras saat menang
memainkan semua role dengan baik
menghapus gamenya lalu memasangnya lagi besok`,
  },

  pesantren: {
    nama: 'Pondok Pesantren', ikon: '🕌',
    lelang: `
Sebutkan barang wajib di lemari santri##Sarung; Peci; Kitab; Sabun; Sajadah; Mukena; Baju koko; Al-Qur'an
Sebutkan alasan santri terlambat ke masjid
Sebutkan alasan santri izin pulang
Sebutkan kitab yang dikaji di pesantren##Safinatun Najah; Jurumiyah; Ta'lim Muta'allim; Fathul Qarib; Bulughul Maram; Alfiyah; Tafsir Jalalain
Sebutkan jabatan pengurus pondok##Lurah; Keamanan; Kebersihan; Pendidikan; Bendahara; Sekretaris; Kesehatan; Ubudiyah
Sebutkan pondok pesantren di Indonesia##Lirboyo; Tebuireng; Sidogiri; Gontor; Ploso; Tambakberas; Sarang; Cipasung; Buntet; Krapyak
Sebutkan lauk khas dapur pondok##Tempe; Tahu; Telur; Ikan asin; Sayur asem; Sambal; Kerupuk
Sebutkan kegiatan santri dari bangun sampai tidur
Sebutkan jenis takziran atau hukuman mendidik di pondok##Membersihkan kamar mandi; Menulis istighfar; Berdiri; Membaca Al-Qur'an; Menyapu halaman; Hafalan
Sebutkan barang yang sering tertukar di pondok##Sandal; Sarung; Gayung; Sabun; Peci; Ember
Sebutkan shalawat atau pembacaan maulid##Shalawat Nariyah; Shalawat Badar; Simtudduror; Barzanji; Diba'; Burdah; Thibbil Qulub
Sebutkan benda yang ada di masjid
Sebutkan nama kamar atau asrama yang cocok untuk pondok
Sebutkan benda yang ada di kamar santri
Sebutkan kegiatan malam Jumat di pondok##Yasinan; Tahlilan; Maulidan; Muhadharah; Ziarah; Shalawatan; Istighasah
Sebutkan lomba saat Hari Santri##Baca kitab; Hafalan nadhom; Pidato; Hadrah; Kaligrafi; Cerdas cermat; Adzan; Futsal sarung
Sebutkan sebutan untuk pengasuh atau guru di pesantren##Kiai; Nyai; Gus; Ning; Ustaz; Ustazah; Abah; Umi; Ajengan; Buya
Sebutkan makanan yang biasa dibawa saat kunjungan wali santri
Sebutkan hal yang dilakukan santri saat listrik padam
Sebutkan metode belajar di pesantren##Bandongan; Sorogan; Musyawarah; Hafalan; Bahtsul masail; Lalaran; Muthala'ah
Sebutkan nasihat kiai yang paling kamu ingat
Sebutkan barang yang disita keamanan pondok
Sebutkan hal yang dirindukan setelah lulus dari pondok
Sebutkan kosakata bahasa Arab benda di kelas##Kitabun; Qalamun; Sabburatun; Kursiyyun; Maktabun; Babun; Nafidzatun
Sebutkan kalimat khas pengurus saat membangunkan santri
Sebutkan jajanan favorit di koperasi pondok
Sebutkan cara menghilangkan kantuk saat ngaji`,
    penyusup: `
santri | siswa
kiai | ustaz
sarung | mukena
peci | sorban
asrama | kos
ngaji bandongan | sorogan
kitab kuning | buku pelajaran
masjid | musala
adzan | iqamah
wudhu | tayamum
khataman | tasyakuran
haul | maulid
hadrah | qasidah
takziran | piket
keamanan | kebersihan
dapur umum | koperasi
sowan | silaturahmi
boyong | mudik
hafalan | muthala'ah
bel | kentongan
tahlilan | istighasah
ziarah | wisata
sandal jepit | bakiak
ember | gayung
nadhom | shalawat
muhadharah | khutbah
Tarawih | Tahajud
sahur | buka puasa
bedug | rebana
liburan pondok | kunjungan wali santri`,
    mungkin: `
sandalnya paling sering hilang di masjid
ketiduran saat ngaji tetapi bisa menjawab pertanyaan
jadi kiai besar suatu hari nanti
paling dulu sampai di dapur saat bel makan
antre mandi paling lama
menghafal satu halaman hanya dalam sepuluh menit
menyimpan makanan rahasia di lemari
kena takzir karena menertawakan temannya yang kena takzir
paling lama saat sowan karena keasyikan mengobrol
jadi lurah pondok
memaknai kitab sambil terkantuk sampai tulisannya miring
menangis saat hari pertama mondok
paling rindu pondok setelah lulus
bangun sebelum bel tahajud
meminjam sarung dan lupa mengembalikan
paling semangat kalau ada berkat
jadi imam Tarawih tercepat
memegang mik hadrah dan tidak mau gantian
hafal jadwal piket semua orang kecuali jadwalnya sendiri
tidur di masjid dan terkunci di dalam
menulis surat izin dengan alasan paling kreatif
mencuci baju seminggu sekali sekaligus satu ember penuh
jadi santri kesayangan ibu dapur
mendirikan pesantren sendiri
paling jago khithabah tanpa teks
membangunkan orang lain lalu ia tidur lagi
lupa nomor kamarnya sendiri
menghabiskan uang saku di hari pertama
jadi dai terkenal
paling telaten merawat kitabnya
kabur dari piket dengan alasan sakit perut
mengucap "nggih" padahal belum paham
paling cepat hafal nadhom
jadi juara lomba baca kitab`,
  },

  nahwu: {
    pai: true, nama: 'Nahwu',
    lelang: `
Sebutkan huruf jar (menurut Alfiyah)#20#Min; Ila; Hatta; Khala; Hasya; 'Ada; Fi; 'An; 'Ala; Mudz; Mundzu; Rubba; Lam; Kay; Wawu; Ta'; Kaf; Ba'; La'alla; Mata
Sebutkan kana wa akhwatuha#13#Kana; Amsa; Ashbaha; Adhha; Zhalla; Bata; Shara; Laisa; Ma zala; Manfakka; Ma fati'a; Ma bariha; Ma dama
Sebutkan inna wa akhwatuha#6#Inna; Anna; Lakinna; Ka'anna; Laita; La'alla
Sebutkan zhanna wa akhwatuha (menurut Jurumiyah)#10#Zhanantu; Hasibtu; Khiltu; Za'amtu; Ra'aitu; 'Alimtu; Wajadtu; Ittakhadztu; Ja'altu; Sami'tu
Sebutkan isim-isim yang dibaca rafa' (marfu'atul asma')#7#Fa'il; Na'ibul fa'il; Mubtada'; Khabar; Isim kana; Khabar inna; Tabi' (na'at, 'athaf, taukid, badal)
Sebutkan isim-isim yang dibaca nashab (manshubatul asma')##Maf'ul bih; Mashdar; Zharaf zaman; Zharaf makan; Hal; Tamyiz; Mustatsna; Isim la; Munada; Maf'ul min ajlih; Maf'ul ma'ah; Khabar kana; Isim inna; Tabi'
Sebutkan asma'ul khamsah#5#Abuka; Akhuka; Hamuka; Fuka; Dzu malin
Sebutkan af'alul khamsah (wazan-wazannya)#5#Yaf'alani; Taf'alani; Yaf'aluna; Taf'aluna; Taf'alina
Sebutkan dhamir munfashil yang rafa'#12#Huwa; Huma; Hum; Hiya; Hunna; Anta; Antuma; Antum; Anti; Antunna; Ana; Nahnu
Sebutkan 'amil nashab fi'il mudhari' (menurut Jurumiyah)#10#An; Lan; Idzan; Kay; Lam kay; Lam juhud; Hatta; Jawab dengan fa'; Jawab dengan wawu; Au
Sebutkan 'amil jazm (menurut Jurumiyah)#18#Lam; Lamma; Alam; Alamma; Lam amr/du'a; La nahi/du'a; In; Ma; Man; Mahma; Idzma; Ayyun; Mata; Ayyana; Aina; Anna; Haitsuma; Kaifama
Sebutkan huruf 'athaf (menurut Jurumiyah)#10#Wawu; Fa'; Tsumma; Au; Am; Imma; Bal; La; Lakin; Hatta
Sebutkan tanda-tanda i'rab nashab#5#Fathah; Alif; Kasrah; Ya'; Membuang nun
Sebutkan tanda-tanda i'rab rafa'#4#Dhammah; Wawu; Alif; Nun
Sebutkan adat istitsna' (menurut Jurumiyah)#8#Illa; Ghairu; Siwa; Suwa; Sawa'; Khala; 'Ada; Hasya
Sebutkan isim isyarah##Hadza; Hadzihi; Hadzani; Hatani; Ha'ula'i; Dzalika; Tilka; Ula'ika
Sebutkan isim maushul##Alladzi; Allati; Alladzani; Allatani; Alladzina; Allawati; Man; Ma
Sebutkan kata tanya dalam bahasa Arab##Man; Ma; Mata; Aina; Kaifa; Kam; Ayyun; Hal; Limadza
Sebutkan kitab nahwu##Jurumiyah; 'Imrithi; Mutammimah; Alfiyah; Syarah Ibnu 'Aqil; Qathrun Nada; Nahwu Wadhih; Jami'ud Durus`,
    penyusup: `
mubtada' | khabar
fa'il | na'ibul fa'il
isim | fi'il
mu'rab | mabni
rafa' | nashab
hal | tamyiz
na'at | 'athaf
taukid | badal
kana | inna
fathah | kasrah
fi'il madhi | fi'il mudhari'
nakirah | ma'rifat
mudhaf | mudhaf ilaih
isim isyarah | isim maushul
Jurumiyah | 'Imrithi
mufrad | jamak`,
    mungkin: `
bisa meng-i'rab tetapi lupa artinya
menghafal Alfiyah paling cepat
meng-i'rab tulisan di spanduk
bangun tidur langsung menjawab "mubtada'"
tertukar antara hal dan tamyiz
mengoreksi harakat pembaca berita
jadi pengarang syarah Jurumiyah
menjawab "marfu'" untuk semua pertanyaan
melagukan nadhom di kamar mandi
paling sabar mengajari teman yang belum paham i'rab
memberi nama anaknya Zaid karena contoh nahwu
bertanya kenapa Zaid selalu memukul Amr`,
  },

  shorof: {
    pai: true, nama: 'Shorof',
    lelang: `
Sebutkan bab-bab fi'il tsulatsi mujarrad#6#Fa'ala-yaf'ulu; Fa'ala-yaf'ilu; Fa'ala-yaf'alu; Fa'ila-yaf'alu; Fa'ula-yaf'ulu; Fa'ila-yaf'ilu
Sebutkan wazan fi'il tsulatsi mazid#12#Af'ala; Fa''ala; Faa'ala; Tafa''ala; Tafaa'ala; Ifta'ala; Infa'ala; If'alla; Istaf'ala; If'au'ala; If'awwala; If'aalla
Sebutkan macam-macam bina'#7#Shahih; Mudha'af; Mahmuz; Mitsal; Ajwaf; Naqish; Lafif
Sebutkan huruf-huruf ziyadah#10#Sin; Hamzah; Lam; Ta'; Mim; Wawu; Nun; Ya'; Ha'; Alif
Sebutkan shighat dalam tashrif ishthilahi##Fi'il madhi; Mudhari'; Mashdar; Mashdar mim; Isim fa'il; Isim maf'ul; Amr; Nahi; Isim zaman; Isim makan; Isim alat
Tashrif lughawi fi'il madhi "nashara"#14#Nashara; Nasharaa; Nasharuu; Nasharat; Nasharataa; Nasharna; Nasharta; Nashartumaa; Nashartum; Nasharti; Nashartumaa; Nashartunna; Nashartu; Nasharnaa
Tashrif lughawi fi'il mudhari' "yanshuru"#14#Yanshuru; Yanshurani; Yanshuruna; Tanshuru; Tanshurani; Yanshurna; Tanshuru; Tanshurani; Tanshuruna; Tanshurina; Tanshurani; Tanshurna; Anshuru; Nanshuru
Tashrif lughawi fi'il amr "unshur"#6#Unshur; Unshuraa; Unshuruu; Unshurii; Unshuraa; Unshurna
Sebutkan contoh fi'il bina' ajwaf##Qala; Ba'a; Khafa; Shama; Nama; Kana; 'Ada; Zara
Sebutkan contoh fi'il bina' mitsal##Wa'ada; Washala; Wajada; Waqafa; Wazana; Wadha'a; Yasara
Sebutkan contoh fi'il bina' naqish##Da'a; Rama; Ghaza; Radhiya; Hada; Bana; Masya
Sebutkan contoh fi'il bina' mudha'af##Madda; Farra; Radda; Syadda; Zhanna; Marra
Sebutkan contoh fi'il bina' mahmuz##Akhadza; Akala; Amara; Sa'ala; Qara'a; Bada'a
Sebutkan contoh isim fa'il##Katibun; Nashirun; 'Alimun; Jalisun; Muslimun; Mu'allimun
Sebutkan contoh isim maf'ul##Maktubun; Manshurun; Ma'lumun; Masyhurun; Maqbulun
Sebutkan contoh isim alat##Miftahun; Minsyarun; Miknasatun; Mil'aqatun; Mishbahun; Mizanun
Sebutkan contoh isim makan##Masjidun; Madrasatun; Maktabun; Majlisun; Mathbakhun; Mal'abun
Sebutkan contoh jamak taksir##Kutubun; Rijalun; Buyutun; Aqlamun; Masajidu; 'Ulama'u; Abwabun
Sebutkan kitab shorof##Al-Amtsilah At-Tashrifiyyah; Kailani; Nadham Maqshud; Bina'ul Af'al; Lamiyatul Af'al`,
    penyusup: `
isim fa'il | isim maf'ul
fi'il madhi | fi'il amr
bina' ajwaf | bina' naqish
mitsal | mahmuz
mujarrad | mazid
tashrif ishthilahi | tashrif lughawi
isim zaman | isim makan
i'lal | idgham
wazan | mauzun
mashdar | isim alat
tsulatsi | ruba'i
shahih | mudha'af
nashara | dharaba
amr | nahi
mufrad | tatsniyah`,
    mungkin: `
men-tashrif sambil berjalan
hafal tashrif tetapi lupa sarapan
men-tashrif nama temannya sendiri
paling cepat menyelesaikan nashara sampai nashartu
tertukar antara isim zaman dan isim makan
men-tashrif dalam tidurnya
memakai irama lagu untuk menghafal wazan
berhenti di tengah tashrif lalu tersenyum
mengajari shorof dengan contoh paling aneh
mencari wazan dari nama makanan
jadi guru shorof favorit
paling teliti menemukan huruf 'illat yang dibuang`,
  },

  fiqh: {
    pai: true, nama: 'Fiqh',
    lelang: `
Sebutkan rukun wudhu#6#Niat; Membasuh muka; Membasuh dua tangan sampai siku; Mengusap sebagian kepala; Membasuh dua kaki sampai mata kaki; Tertib
Sebutkan rukun tayamum (menurut Safinatun Najah)#5#Memindahkan debu; Niat; Mengusap muka; Mengusap dua tangan sampai siku; Tertib
Sebutkan rukun shalat (menurut Safinatun Najah)#17#Niat; Takbiratul ihram; Berdiri bagi yang mampu; Al-Fatihah; Ruku'; Thuma'ninah ruku'; I'tidal; Thuma'ninah i'tidal; Sujud dua kali; Thuma'ninah sujud; Duduk di antara dua sujud; Thuma'ninahnya; Tasyahud akhir; Duduk tasyahud akhir; Shalawat Nabi; Salam; Tertib
Sebutkan syarat sah shalat (menurut Safinatun Najah)#8#Suci dari dua hadats; Suci dari najis pada pakaian, badan, dan tempat; Menutup aurat; Menghadap kiblat; Masuk waktu; Mengetahui kefardhuannya; Tidak meyakini fardhu sebagai sunnah; Menjauhi yang membatalkan
Sebutkan rukun shalat jenazah#7#Niat; Empat takbir; Berdiri bagi yang mampu; Al-Fatihah; Shalawat Nabi; Doa untuk mayit; Salam
Sebutkan kewajiban terhadap jenazah muslim#4#Memandikan; Mengafani; Menshalatkan; Menguburkan
Sebutkan rukun dua khutbah Jumat#5#Memuji Allah; Shalawat Nabi; Wasiat takwa; Membaca ayat Al-Qur'an; Doa untuk kaum mukmin
Sebutkan syarat wajib shalat Jumat (menurut Taqrib)#7#Islam; Baligh; Berakal; Merdeka; Laki-laki; Sehat; Mukim
Sebutkan golongan penerima zakat#8#Fakir; Miskin; Amil; Muallaf; Riqab; Gharim; Fi sabilillah; Ibnu sabil
Sebutkan harta yang wajib dizakati##Emas; Perak; Hewan ternak; Makanan pokok hasil tani; Kurma; Anggur; Harta dagangan; Rikaz
Sebutkan rukun haji#6#Ihram (niat); Wukuf di Arafah; Thawaf ifadhah; Sa'i; Cukur atau potong rambut; Tertib
Sebutkan larangan saat ihram##Memakai pakaian berjahit (laki-laki); Menutup kepala (laki-laki); Memakai wewangian; Memotong kuku; Mencukur rambut; Berburu; Akad nikah
Sebutkan rukun nikah#5#Calon suami; Calon istri; Wali; Dua saksi; Shighat (ijab qabul)
Sebutkan rukun jual beli#6#Penjual; Pembeli; Barang; Harga; Ijab; Qabul
Sebutkan air yang boleh dipakai bersuci (menurut Taqrib)#7#Air hujan; Air laut; Air sungai; Air sumur; Mata air; Air salju; Air es (embun beku)
Sebutkan hukum taklifi#5#Wajib; Sunnah; Haram; Makruh; Mubah
Sebutkan hal yang membatalkan puasa##Makan dan minum dengan sengaja; Muntah dengan sengaja; Haid; Nifas; Gila; Murtad
Sebutkan shalat sunnah##Rawatib; Dhuha; Tahajud; Witir; Tarawih; Idul Fitri; Idul Adha; Istikharah; Tahiyatul masjid; Gerhana; Istisqa'
Sebutkan hewan yang sah untuk kurban#5#Unta; Sapi; Kerbau; Kambing; Domba
Sebutkan lima kaidah fiqh pokok#5#Al-umuru bi maqashidiha; Al-yaqinu la yuzalu bisy-syakk; Al-masyaqqatu tajlibut taisir; Adh-dhararu yuzal; Al-'adatu muhakkamah
Sebutkan ahli waris laki-laki (menurut Taqrib)#10#Anak laki-laki; Cucu laki-laki dari anak laki-laki; Ayah; Kakek; Saudara laki-laki; Anak saudara laki-laki; Paman; Anak paman; Suami; Tuan yang memerdekakan
Sebutkan ahli waris perempuan (menurut Taqrib)#7#Anak perempuan; Cucu perempuan dari anak laki-laki; Ibu; Nenek; Saudara perempuan; Istri; Tuan perempuan yang memerdekakan
Sebutkan kitab fiqh madzhab Syafi'i##Safinatun Najah; Sullamut Taufiq; Taqrib; Fathul Qarib; Fathul Mu'in; Kifayatul Akhyar; Minhajut Thalibin; Al-Majmu'; Al-Umm`,
    penyusup: `
wudhu | mandi besar
rukun | syarat
wajib | sunnah
makruh | mubah
zakat fitrah | zakat mal
haji | umrah
thawaf | sa'i
qashar | jamak
shalat Dhuha | shalat Tahajud
kurban | akikah
fidyah | kafarat
hibah | wakaf
infak | sedekah
Idul Fitri | Idul Adha
imam | makmum
adzan | khutbah
Safinah | Taqrib
fakir | miskin`,
    mungkin: `
mengulang wudhu karena ragu-ragu
jadi rujukan teman-teman soal fiqh
paling lama niatnya saat takbiratul ihram
bertanya "hukumnya apa, Ustaz?" untuk segala hal
membagikan zakat fitrah sambil menghafal nama penerimanya
jadi amil zakat paling teliti
menghafal semua pembagian waris
kebagian memegang kaki sapi saat kurban
bertanya paling banyak saat bahtsul masail
jadi pembimbing manasik haji
berdebat dengan dalil lengkap
berbuka puasa tepat di detik pertama adzan`,
  },

  tasawuf: {
    pai: true, nama: 'Akhlak dan Tasawuf',
    lelang: `
Sebutkan maqam dalam perjalanan menuju Allah##Taubat; Wara'; Zuhud; Faqr; Sabar; Tawakal; Ridha; Syukur; Mahabbah
Sebutkan anggota badan yang wajib dijaga menurut Bidayatul Hidayah#7#Mata; Telinga; Lisan; Perut; Kemaluan; Tangan; Kaki
Sebutkan bahaya lisan menurut Bidayatul Hidayah#8#Dusta; Ingkar janji; Ghibah; Berdebat dan membantah; Memuji diri sendiri; Melaknat; Mendoakan buruk orang lain; Bercanda berlebihan dan mengejek
Sebutkan penyakit hati##Hasad; Riya'; Ujub; Takabur; Hubbud dunya; Ghadhab; Bakhil; Su'uzhan
Sebutkan sifat-sifat terpuji##Ikhlas; Sabar; Syukur; Tawakal; Tawadhu'; Qana'ah; Ridha; Jujur; Husnuzhan
Sebutkan tingkatan nafsu#7#Ammarah; Lawwamah; Mulhimah; Muthma'innah; Radhiyah; Mardhiyyah; Kamilah
Sebutkan tarekat##Qadiriyah; Naqsyabandiyah; Syadziliyah; Tijaniyah; Syattariyah; Khalwatiyah; Rifa'iyah; Sammaniyah; 'Alawiyah
Sebutkan tokoh tasawuf##Al-Ghazali; Junaid al-Baghdadi; Abdul Qadir al-Jailani; Rabi'ah al-'Adawiyah; Hasan al-Bashri; Ibnu 'Atha'illah; Abul Hasan asy-Syadzili; Ma'ruf al-Karkhi
Sebutkan kitab tasawuf dan akhlak##Ihya' 'Ulumiddin; Bidayatul Hidayah; Al-Hikam; Minhajul 'Abidin; Risalah Qusyairiyah; Nasha'ihul 'Ibad; Ta'limul Muta'allim
Sebutkan golongan yang mendapat naungan Allah pada hari kiamat (hadis tujuh golongan)#7#Pemimpin yang adil; Pemuda yang tumbuh dalam ibadah; Orang yang hatinya terpaut masjid; Dua orang yang saling mencintai karena Allah; Orang yang menolak ajakan maksiat karena takut kepada Allah; Orang yang bersedekah diam-diam; Orang yang berdzikir sendirian lalu menangis
Sebutkan kalimat dzikir##Subhanallah; Alhamdulillah; Allahu Akbar; La ilaha illallah; Astaghfirullah; Hasbunallah; La haula wa la quwwata illa billah
Sebutkan adab murid kepada guru##Mengucap salam; Tidak memotong pembicaraan; Mendengarkan; Mendoakan; Meminta izin; Berkata lembut
Sebutkan adab makan##Membaca basmalah; Memakai tangan kanan; Tidak mencela makanan; Tidak berlebihan; Hamdalah; Mencuci tangan
Sebutkan waktu mustajab untuk berdoa##Sepertiga malam terakhir; Antara adzan dan iqamah; Saat sujud; Hari Jumat; Saat berbuka; Saat turun hujan; Hari Arafah
Sebutkan amalan sunnah hari Jumat##Mandi; Memakai wewangian; Memotong kuku; Membaca Al-Kahfi; Memperbanyak shalawat; Berangkat awal; Memakai pakaian putih
Sebutkan nikmat Allah yang kamu rasakan hari ini`,
    penyusup: `
sabar | syukur
zuhud | wara'
riya' | sum'ah
ujub | takabur
tawakal | ridha
dzikir | shalawat
ikhlas | qana'ah
Ihya' 'Ulumiddin | Bidayatul Hidayah
Al-Ghazali | Ibnu 'Atha'illah
taubat | istighfar
uzlah | iktikaf
hasad | dendam
khauf | raja'
mahabbah | ma'rifat
Qadiriyah | Naqsyabandiyah`,
    mungkin: `
tetap tersenyum saat semua orang panik
paling sabar menghadapi teman yang cerewet
memberi sedekah diam-diam
paling mudah memaafkan
menasihati dengan cara paling lembut
rela memberikan makanan terakhirnya
paling betah iktikaf
menangis saat mendengar shalawat
paling tenang saat ujian
mengalah demi menjaga pertemanan
mendoakan teman tanpa bilang
paling qana'ah dengan lauk seadanya`,
  },

  sejarah: {
    pai: true, nama: 'Sejarah Islam',
    lelang: `
Sebutkan 25 nabi dan rasul yang wajib diketahui#25#Adam; Idris; Nuh; Hud; Shalih; Ibrahim; Luth; Ismail; Ishaq; Ya'qub; Yusuf; Ayyub; Syu'aib; Musa; Harun; Dzulkifli; Dawud; Sulaiman; Ilyas; Ilyasa'; Yunus; Zakariya; Yahya; Isa; Muhammad
Sebutkan bulan Hijriah#12#Muharram; Shafar; Rabi'ul Awal; Rabi'ul Akhir; Jumadil Ula; Jumadil Akhirah; Rajab; Sya'ban; Ramadhan; Syawal; Dzulqa'dah; Dzulhijjah
Sebutkan rasul ulul azmi#5#Nuh; Ibrahim; Musa; Isa; Muhammad
Sebutkan Khulafa'ur Rasyidin#4#Abu Bakar; Umar bin Khattab; Utsman bin Affan; Ali bin Abi Thalib
Sebutkan sepuluh sahabat yang dijamin surga#10#Abu Bakar; Umar; Utsman; Ali; Thalhah; Zubair; Abdurrahman bin Auf; Sa'd bin Abi Waqqash; Sa'id bin Zaid; Abu Ubaidah bin al-Jarrah
Sebutkan putra-putri Rasulullah#7#Qasim; Abdullah; Ibrahim; Zainab; Ruqayyah; Ummu Kultsum; Fatimah
Sebutkan istri-istri Rasulullah (Ummahatul Mukminin)#11#Khadijah; Saudah; Aisyah; Hafshah; Zainab binti Khuzaimah; Ummu Salamah; Zainab binti Jahsy; Juwairiyah; Ummu Habibah; Shafiyyah; Maimunah
Sebutkan sahabat Nabi##Bilal; Salman al-Farisi; Abu Hurairah; Mu'adz bin Jabal; Khalid bin Walid; Hamzah; Mush'ab bin Umair; Anas bin Malik
Sebutkan peperangan pada masa Rasulullah##Badar; Uhud; Khandaq; Khaibar; Mu'tah; Hunain; Tabuk; Bani Musthaliq
Sebutkan Wali Songo#9#Sunan Gresik; Sunan Ampel; Sunan Bonang; Sunan Drajat; Sunan Kudus; Sunan Giri; Sunan Kalijaga; Sunan Muria; Sunan Gunung Jati
Sebutkan kerajaan Islam di Nusantara##Samudra Pasai; Demak; Aceh; Mataram Islam; Banten; Cirebon; Ternate; Tidore; Gowa-Tallo; Banjar
Sebutkan penyusun Kutubus Sittah#6#Bukhari; Muslim; Abu Dawud; Tirmidzi; Nasa'i; Ibnu Majah
Sebutkan imam empat madzhab#4#Abu Hanifah; Malik; Syafi'i; Ahmad bin Hanbal
Sebutkan imam qira'ah sab'ah#7#Nafi'; Ibnu Katsir; Abu 'Amr; Ibnu 'Amir; 'Ashim; Hamzah; Al-Kisa'i
Sebutkan khalifah Bani Umayyah##Mu'awiyah; Yazid; Marwan; Abdul Malik; Al-Walid; Sulaiman; Umar bin Abdul Aziz; Hisyam
Sebutkan khalifah Bani Abbasiyah##As-Saffah; Al-Manshur; Al-Mahdi; Al-Hadi; Harun ar-Rasyid; Al-Amin; Al-Ma'mun; Al-Mu'tashim
Sebutkan ilmuwan muslim##Ibnu Sina; Al-Khawarizmi; Al-Biruni; Ibnu Haitsam; Al-Farabi; Ibnu Rusyd; Jabir bin Hayyan; Ibnu Khaldun; Al-Kindi
Sebutkan tokoh pendiri dan penggerak awal NU##KH. Hasyim Asy'ari; KH. Wahab Chasbullah; KH. Bisri Syansuri; KH. Ridwan Abdullah; KH. As'ad Syamsul Arifin; KH. Mas Alwi
Sebutkan ulama dan santri yang menjadi pahlawan nasional##KH. Hasyim Asy'ari; KH. Wahid Hasyim; KH. Zainal Mustofa; KH. Ahmad Dahlan; KH. Wahab Chasbullah; KH. As'ad Syamsul Arifin; Tuanku Imam Bonjol
Sebutkan ulama Nusantara##Syekh Nawawi al-Bantani; Syekh Yusuf al-Makassari; Syaikhona Kholil Bangkalan; Syekh Mahfudz at-Tarmasi; Syekh Arsyad al-Banjari; Syekh Abdus Shamad al-Palimbani
Sebutkan kota bersejarah dalam peradaban Islam##Makkah; Madinah; Baghdad; Damaskus; Kairo; Cordoba; Istanbul; Samarkand; Bukhara; Kufah; Bashrah`,
    penyusup: `
Perang Badar | Perang Uhud
Makkah | Madinah
Abu Bakar | Umar bin Khattab
Khadijah | Aisyah
Bani Umayyah | Bani Abbasiyah
Sunan Kalijaga | Sunan Bonang
hijrah | Isra' Mi'raj
Bukhari | Muslim
Imam Syafi'i | Imam Malik
Muhajirin | Anshar
Baghdad | Cordoba
Kerajaan Demak | Samudra Pasai
Ibnu Sina | Al-Khawarizmi
Gua Hira | Gua Tsur
Ka'bah | Masjid Nabawi
Khalid bin Walid | Shalahuddin al-Ayyubi`,
    mungkin: `
hafal tahun semua peristiwa sejarah
menceritakan sejarah sampai lupa waktu
menulis buku sejarah pesantrennya
ketiduran di museum
tertukar antara Umayyah dan Abbasiyah
jadi pemandu ziarah Wali Songo
menelusuri silsilah keluarganya sampai jauh
memfoto semua prasasti saat ziarah
bercerita sejarah seolah-olah ia ada di sana
jadi arkeolog
paling semangat saat ziarah tetapi tertinggal bus
jadi tokoh yang namanya masuk buku sejarah`,
  },
  tauhid: {
    pai: true, nama: 'Tauhid',
    lelang: `
Sebutkan nama malaikat yang wajib diketahui#10#Jibril; Mikail; Israfil; Izrail; Munkar; Nakir; Raqib; 'Atid; Malik; Ridwan
Sebutkan 20 sifat wajib bagi Allah#20#Wujud; Qidam; Baqa'; Mukhalafatu lil hawaditsi; Qiyamuhu binafsihi; Wahdaniyah; Qudrah; Iradah; 'Ilmu; Hayat; Sama'; Bashar; Kalam; Qadiran; Muridan; 'Aliman; Hayyan; Sami'an; Bashiran; Mutakalliman
Sebutkan rukun iman#6#Iman kepada Allah; Malaikat; Kitab-kitab; Rasul-rasul; Hari akhir; Qadha dan qadar
Sebutkan rukun Islam#5#Syahadat; Shalat; Zakat; Puasa Ramadhan; Haji bagi yang mampu
Sebutkan Asmaul Husna##Ar-Rahman; Ar-Rahim; Al-Malik; Al-Quddus; As-Salam; Al-Mu'min; Al-'Aziz; Al-Ghaffar; Al-'Alim
Sebutkan sifat nafsiyah dan salbiyah bagi Allah#6#Wujud; Qidam; Baqa'; Mukhalafatu lil hawaditsi; Qiyamuhu binafsihi; Wahdaniyah
Sebutkan sifat ma'ani bagi Allah#7#Qudrah; Iradah; 'Ilmu; Hayat; Sama'; Bashar; Kalam
Sebutkan sifat mustahil bagi Allah##'Adam; Huduts; Fana'; Mumatsalatu lil hawaditsi; Ihtiyaju ilal ghair; Ta'addud; 'Ajz; Karahah; Jahl; Maut
Sebutkan sifat wajib bagi rasul#4#Shiddiq; Amanah; Tabligh; Fathanah
Sebutkan sifat mustahil bagi rasul#4#Kidzib; Khiyanah; Kitman; Baladah
Sebutkan kitab Allah yang wajib diimani#4#Taurat; Zabur; Injil; Al-Qur'an
Sebutkan tanda-tanda besar kiamat (hadis riwayat Muslim)#10#Asap (dukhan); Dajjal; Dabbah; Matahari terbit dari barat; Turunnya Nabi Isa; Ya'juj dan Ma'juj; Longsor di timur; Longsor di barat; Longsor di Jazirah Arab; Api dari Yaman
Sebutkan nama-nama hari kiamat##Yaumul Qiyamah; Yaumul Hisab; Yaumul Ba'ts; Yaumud Din; Yaumul Fashl; Yaumul Hasyr; Al-Qari'ah; Al-Waqi'ah
Sebutkan nama-nama neraka#7#Jahannam; Lazha; Huthamah; Sa'ir; Saqar; Jahim; Hawiyah
Sebutkan nama-nama surga##Firdaus; 'Adn; Na'im; Ma'wa; Darussalam; Khuld; Darul Muqamah
Sebutkan mukjizat para nabi##Tongkat Nabi Musa; Bahtera Nabi Nuh; Nabi Ibrahim tidak terbakar; Unta Nabi Shalih; Nabi Isa menyembuhkan orang sakit; Al-Qur'an; Terbelahnya bulan
Sebutkan kitab tauhid##'Aqidatul 'Awam; Tijanud Darari; Ummul Barahin; Jauharatut Tauhid; Kifayatul 'Awam`,
    penyusup: `
qadha | qadar
nabi | rasul
mukjizat | karamah
surga | neraka
Munkar | Nakir
Raqib | 'Atid
Jibril | Mikail
Taurat | Injil
mizan | shirath
iman | ihsan
wahyu | ilham
alam barzakh | padang mahsyar
sifat wajib | sifat mustahil
Dajjal | Ya'juj Ma'juj`,
    mungkin: `
hafal 'Aqidatul 'Awam sejak kecil
melagukan 20 sifat wajib sambil bekerja
menjelaskan qadha dan qadar dengan contoh paling mudah
hafal seluruh Asmaul Husna
bertanya hal paling sulit saat ngaji tauhid
paling tenang karena yakin rezeki sudah diatur
tertukar antara sifat ma'ani dan ma'nawiyah
mengajarkan rukun iman kepada anak kecil dengan sabar`,
  },

  quran: {
    pai: true, nama: "Al-Qur'an dan Tafsir",
    lelang: `
Sebutkan surat dalam juz 30##An-Naba'; An-Nazi'at; 'Abasa; At-Takwir; Al-A'la; Ad-Dhuha; Al-Qadr; Al-'Ashr; Al-Ikhlas; An-Nas
Sebutkan surat dalam Al-Qur'an apa saja
Sebutkan nama lain Al-Qur'an##Al-Furqan; Al-Kitab; Adz-Dzikr; At-Tanzil; An-Nur; Al-Huda; Asy-Syifa'
Sebutkan nama lain surat Al-Fatihah##Ummul Kitab; Ummul Qur'an; As-Sab'ul Matsani; Asy-Syifa'; Al-Kafiyah; Al-Wafiyah; Al-Hamd
Sebutkan surat yang memakai nama nabi##Yunus; Hud; Yusuf; Ibrahim; Muhammad; Nuh
Sebutkan surat yang memakai nama hewan##Al-Baqarah; Al-An'am; An-Nahl; An-Naml; Al-'Ankabut; Al-Fil
Sebutkan surat yang diawali huruf muqaththa'ah##Al-Baqarah; Ali 'Imran; Al-A'raf; Yunus; Maryam; Thaha; Yasin; Shad; Qaf; Al-Qalam
Sebutkan surat yang memiliki ayat sajdah##Al-A'raf; Ar-Ra'd; An-Nahl; Al-Isra'; Maryam; Al-Hajj; Al-Furqan; An-Naml; As-Sajdah; An-Najm; Al-'Alaq
Sebutkan kitab tafsir##Tafsir Jalalain; Ibnu Katsir; Ath-Thabari; Al-Qurthubi; Marah Labid; Al-Ibriz; Al-Munir; Al-Mishbah
Sebutkan sahabat penulis wahyu##Zaid bin Tsabit; Ubay bin Ka'b; Mu'awiyah; Ali bin Abi Thalib; Utsman bin Affan`,
    penyusup: `
Makkiyah | Madaniyah
Al-Falaq | An-Nas
Al-Fatihah | Al-Ikhlas
Yasin | Al-Mulk
Tafsir Jalalain | Tafsir Ibnu Katsir
muhkam | mutasyabih
tafsir | takwil
Al-Baqarah | Ali 'Imran
hafiz | qari'`,
    mungkin: `
jadi hafiz 30 juz
menyetorkan hafalan paling pagi
menangis saat membaca Al-Qur'an
menang lomba MTQ
membaca Al-Mulk setiap malam tanpa terlewat
menemukan ayat yang ditanyakan paling cepat`,
  },

  tajwid: {
    pai: true, nama: 'Tajwid',
    lelang: `
Sebutkan huruf qalqalah#5#Ba'; Jim; Dal; Tha'; Qaf
Sebutkan huruf ikhfa' haqiqi#15#Ta'; Tsa'; Jim; Dal; Dzal; Zay; Sin; Syin; Shad; Dhad; Tha'; Zha'; Fa'; Qaf; Kaf
Sebutkan huruf idgham (bi ghunnah dan bila ghunnah)#6#Ya'; Nun; Mim; Wawu; Lam; Ra'
Sebutkan huruf izhar halqi#6#Hamzah; Ha'; 'Ain; Ha (pedas); Ghain; Kha'
Sebutkan hukum bacaan tajwid##Izhar; Idgham; Iqlab; Ikhfa'; Qalqalah; Mad thabi'i; Mad wajib; Mad jaiz; Ghunnah
Sebutkan tempat keluar huruf secara umum#5#Al-Jauf; Al-Halq; Al-Lisan; Asy-Syafatain; Al-Khaisyum
Sebutkan huruf isti'la'#7#Kha'; Shad; Dhad; Ghain; Tha'; Qaf; Zha'
Sebutkan huruf syamsiyah#14#Ta'; Tsa'; Dal; Dzal; Ra'; Zay; Sin; Syin; Shad; Dhad; Tha'; Zha'; Lam; Nun
Sebutkan huruf qamariyah#14#Hamzah; Ba'; Jim; Ha (pedas); Kha'; 'Ain; Ghain; Fa'; Qaf; Kaf; Mim; Wawu; Ha'; Ya'
Sebutkan macam-macam mad##Mad thabi'i; Mad wajib muttashil; Mad jaiz munfashil; Mad 'aridh lis sukun; Mad badal; Mad 'iwadh; Mad lin; Mad shilah; Mad lazim
Sebutkan sifat-sifat huruf##Hams; Jahr; Syiddah; Rakhawah; Isti'la'; Istifal; Ithbaq; Infitah; Shafir; Qalqalah; Takrir
Sebutkan kitab tajwid##Tuhfatul Athfal; Al-Jazariyah; Hidayatus Shibyan; Syifa'ul Janan`,
    penyusup: `
izhar | ikhfa'
idgham | iqlab
mad wajib | mad jaiz
alif lam qamariyah | alif lam syamsiyah
makhraj | sifat huruf
waqaf | washal
tafkhim | tarqiq`,
    mungkin: `
paling panjang membaca mad
mengoreksi bacaan dengan paling halus
mengucapkan huruf dhad paling fasih
kehabisan napas di tengah ayat`,
  },

  hadis: {
    pai: true, nama: 'Hadis',
    lelang: `
Sebutkan syarat hadis shahih#5#Sanadnya bersambung; Perawinya adil; Perawinya dhabith; Tidak syadz; Tidak ada 'illat
Sebutkan sahabat yang paling banyak meriwayatkan hadis#7#Abu Hurairah; Ibnu Umar; Anas bin Malik; Aisyah; Ibnu Abbas; Jabir bin Abdullah; Abu Sa'id al-Khudri
Sebutkan macam-macam hadis dha'if##Mursal; Munqathi'; Mu'dhal; Mu'allaq; Mudallas; Munkar; Syadz; Mudhtharib; Maqlub; Mudraj; Matruk
Sebutkan kitab hadis##Shahih Bukhari; Shahih Muslim; Sunan Abu Dawud; Sunan Tirmidzi; Al-Muwaththa'; Musnad Ahmad; Bulughul Maram; Riyadhus Shalihin; Arba'in Nawawi
Sebutkan kitab mushthalah hadis##Al-Baiquniyyah; Nukhbatul Fikar; Muqaddimah Ibnu Shalah; Tadribur Rawi
Sebutkan ulama hadis##Bukhari; Muslim; Abu Dawud; Tirmidzi; Nasa'i; Ibnu Majah; Malik; Ibnu Hajar al-'Asqalani; An-Nawawi
Sebutkan isi hadis pendek yang kamu hafal`,
    penyusup: `
sanad | matan
shahih | hasan
mutawatir | ahad
hadis qudsi | hadis nabawi
marfu' | mauquf
syadz | munkar
Arba'in Nawawi | Riyadhus Shalihin
Sunan Abu Dawud | Sunan Tirmidzi`,
    mungkin: `
hafal Arba'in Nawawi lengkap dengan perawinya
bertanya "itu riwayat siapa?" di tengah obrolan
memeriksa kebenaran pesan berantai sebelum meneruskan
jadi ahli hadis`,
  },

  ushul: {
    pai: true, nama: 'Ushul Fiqh',
    lelang: `
Sebutkan sumber hukum Islam yang disepakati#4#Al-Qur'an; Sunnah; Ijma'; Qiyas
Sebutkan dalil hukum yang diperselisihkan##Istihsan; Maslahah mursalah; Istishhab; 'Urf; Saddudz dzari'ah; Syar'u man qablana; Qaul shahabi
Sebutkan rukun qiyas#4#Ashl; Far'; 'Illat; Hukum ashl
Sebutkan pembagian hukum menurut Al-Waraqat#7#Wajib; Mandub; Mubah; Mahzhur; Makruh; Shahih; Bathil
Sebutkan lima hal pokok yang dijaga syariat (maqashid)#5#Agama; Jiwa; Akal; Keturunan; Harta
Sebutkan kitab ushul fiqh##Al-Waraqat; Ar-Risalah; Jam'ul Jawami'; Al-Luma'; Al-Mustashfa; Ghayatul Wushul
Sebutkan istilah dalam ushul fiqh##Amr; Nahi; 'Amm; Khash; Mujmal; Mubayyan; Zhahir; Mu'awwal; Nasikh; Mansukh; Ijtihad; Taqlid`,
    penyusup: `
'amm | khash
mujmal | mubayyan
nasikh | mansukh
ijma' | qiyas
muthlaq | muqayyad
ijtihad | taqlid
manthuq | mafhum
rukhshah | 'azimah`,
    mungkin: `
mencari 'illat dari semua kejadian
membuat contoh qiyas dari makanan
memenangkan perdebatan dengan kaidah ushul
bertanya "dalilnya mana?" dengan sopan`,
  },

  balaghah: {
    pai: true, nama: 'Balaghah',
    lelang: `
Sebutkan rukun tasybih#4#Musyabbah; Musyabbah bih; Adat tasybih; Wajhusy syabah
Sebutkan macam kalam insya' thalabi#5#Amr; Nahi; Istifham; Tamanni; Nida'
Sebutkan istilah dalam ilmu badi'##Jinas; Saja'; Thibaq; Muqabalah; Tauriyah; Iqtibas; Husnut ta'lil
Sebutkan kitab balaghah##Al-Jauharul Maknun; Al-Balaghah al-Wadhihah; 'Uqudul Juman; Jawahirul Balaghah
Sebutkan cabang ilmu bahasa Arab##Nahwu; Shorof; Ma'ani; Bayan; Badi'; 'Arudh; Qawafi; Lughah; Khath; Insya'`,
    penyusup: `
ma'ani | bayan
tasybih | isti'arah
haqiqah | majaz
jinas | saja'
ijaz | ithnab`,
    mungkin: `
berbicara dengan kalimat paling indah
menulis puisi untuk pondoknya
menyindir dengan sangat halus
membuat pantun secara spontan`,
  },

  faraidh: {
    pai: true, nama: 'Faraidh',
    lelang: `
Sebutkan bagian pasti dalam waris (furudhul muqaddarah)#6#1/2; 1/4; 1/8; 2/3; 1/3; 1/6
Sebutkan ahli waris yang bisa mendapat 1/2#5#Suami; Anak perempuan; Cucu perempuan dari anak laki-laki; Saudari sekandung; Saudari seayah
Sebutkan ahli waris yang bisa mendapat 1/6#7#Ayah; Ibu; Kakek; Nenek; Cucu perempuan dari anak laki-laki; Saudari seayah; Saudara atau saudari seibu
Sebutkan yang diselesaikan sebelum harta waris dibagi##Biaya pengurusan jenazah; Utang kepada Allah; Utang kepada manusia; Wasiat`,
    penyusup: `
'ashabah | dzawil furudh
wasiat | warisan
'aul | radd
suami | istri`,
    mungkin: `
menghitung bagian waris tanpa kalkulator
dipanggil keluarga besar untuk menghitung waris
paling adil saat membagi makanan`,
  },
};

const baris = (s) => s.split('\n').map((x) => x.trim()).filter(Boolean);

export function bacaLelang(s) {
  return baris(s).map((l) => {
    const [q, n, k] = l.split('#').map((x) => (x || '').trim());
    const o = { q };
    if (n && +n > 0) o.n = Math.floor(+n);
    if (k) o.k = k.split(';').map((x) => x.trim()).filter(Boolean);
    return o;
  }).filter((o) => o.q);
}
export function bacaPenyusup(s) {
  return baris(s).map((l) => l.split('|').map((x) => x.trim())).filter((p) => p.length === 2 && p[0] && p[1]).map(([a, b]) => ({ a, b }));
}
export function bacaMungkin(s) {
  return baris(s).map((l) => ({ q: l.replace(/^siapa yang paling mungkin\s*/i, '').replace(/\?+$/, '') }));
}

const susun = (p) => ({ lelang: bacaLelang(p.lelang), penyusup: bacaPenyusup(p.penyusup), mungkin: bacaMungkin(p.mungkin) });

export const PAKET = {};
// Semua blok bertanda "pai: true" digabung menjadi satu paket; nama bloknya tampil sebagai bidang ilmu.
const PAI = { id: 'pai', nama: 'Pendidikan Agama Islam', ikon: '📖', bidang: [], lelang: [], penyusup: [], mungkin: [] };
for (const [id, p] of Object.entries(PAKET_MENTAH)) {
  const isi = susun(p);
  if (!p.pai) { PAKET[id] = { id, nama: p.nama, ikon: p.ikon, ...isi }; continue; }
  PAI.bidang.push(p.nama);
  for (const j of ['lelang', 'penyusup', 'mungkin']) PAI[j].push(...isi[j].map((o) => ({ ...o, bidang: p.nama })));
}
PAKET.pai = PAI;
for (const [q, k] of Object.entries(KUNCI_HERO)) { const o = PAKET.mlbb.lelang.find((x) => x.q === q); if (o) o.k = k; }
export const URUTAN_PAKET = Object.keys(PAKET);
// Setelan lama yang masih memakai paket terpisah diarahkan ke paket gabungan.
export const rapikanPaket = (ids) => { const h = [...new Set(ids.map((x) => (PAKET_MENTAH[x] && PAKET_MENTAH[x].pai ? 'pai' : x)))].filter((x) => PAKET[x] || x === 'sendiri'); return h.length ? h : ['umum']; };
