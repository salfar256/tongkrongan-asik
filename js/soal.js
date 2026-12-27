// BANK SOAL
// Satu baris = satu soal. Tambah, ubah, atau hapus baris sesuka hati.
//
// lelang   : Pertanyaan # jawaban1; jawaban2; ...
//            SEMUA jawaban harus ditulis lengkap. Jumlahnya dihitung otomatis dan menjadi batas tawaran.
//            Pertanyaan tanpa kunci diabaikan, supaya tidak ada soal terbuka.
// penyusup : kata | kata | kata | kata | kata
//            Kelompok kata yang sejenis (idealnya 5). Tiap ronde diambil dua, sisanya jadi pilihan tebakan.
// mungkin  : lanjutan kalimat "Siapa yang paling mungkin ..."
//
// Blok bertanda "pai: true" menjadi bidang ilmu di paket Pendidikan Agama Islam.

const PAKET_MENTAH = {
  umum: {
    nama: 'Umum', ikon: '☕',
    lelang: `
Sebutkan planet di tata surya # Merkurius; Venus; Bumi; Mars; Jupiter; Saturnus; Uranus; Neptunus
Sebutkan tujuh benua # Asia; Afrika; Amerika Utara; Amerika Selatan; Antartika; Eropa; Australia
Sebutkan lima samudra # Pasifik; Atlantik; Hindia; Arktik; Antarktika (Selatan)
Sebutkan warna pelangi # Merah; Jingga; Kuning; Hijau; Biru; Nila; Ungu
Sebutkan bulan Masehi yang berjumlah 31 hari # Januari; Maret; Mei; Juli; Agustus; Oktober; Desember
Sebutkan bulan Masehi yang berjumlah 30 hari # April; Juni; September; November
Sebutkan negara anggota ASEAN # Indonesia; Malaysia; Singapura; Thailand; Filipina; Brunei Darussalam; Vietnam; Laos; Myanmar; Kamboja; Timor Leste
Sebutkan ibu kota negara ASEAN selain Indonesia # Kuala Lumpur; Singapura; Bangkok; Manila; Bandar Seri Begawan; Hanoi; Vientiane; Naypyidaw; Phnom Penh; Dili
Sebutkan provinsi di Pulau Jawa # Banten; DKI Jakarta; Jawa Barat; Jawa Tengah; DI Yogyakarta; Jawa Timur
Sebutkan provinsi di Pulau Sumatra dan sekitarnya # Aceh; Sumatera Utara; Sumatera Barat; Riau; Kepulauan Riau; Jambi; Bengkulu; Sumatera Selatan; Bangka Belitung; Lampung
Sebutkan provinsi di Kalimantan # Kalimantan Barat; Kalimantan Tengah; Kalimantan Selatan; Kalimantan Timur; Kalimantan Utara
Sebutkan provinsi di Sulawesi # Sulawesi Utara; Gorontalo; Sulawesi Tengah; Sulawesi Barat; Sulawesi Selatan; Sulawesi Tenggara
Sebutkan provinsi di Tanah Papua # Papua; Papua Barat; Papua Barat Daya; Papua Tengah; Papua Pegunungan; Papua Selatan
Sebutkan lima pulau terbesar di Indonesia # Papua; Kalimantan; Sumatra; Sulawesi; Jawa
Sebutkan ibu kota provinsi di Pulau Jawa # Serang; Jakarta; Bandung; Semarang; Yogyakarta; Surabaya
Sebutkan ibu kota provinsi di Pulau Sumatra dan sekitarnya # Banda Aceh; Medan; Padang; Pekanbaru; Tanjungpinang; Jambi; Bengkulu; Palembang; Pangkalpinang; Bandar Lampung
Sebutkan ibu kota provinsi di Sulawesi # Manado; Gorontalo; Palu; Mamuju; Makassar; Kendari
Sebutkan daerah berstatus kota di Jawa Barat # Bandung; Banjar; Bekasi; Bogor; Cimahi; Cirebon; Depok; Sukabumi; Tasikmalaya
Sebutkan kecamatan di Kota Bogor # Bogor Utara; Bogor Selatan; Bogor Timur; Bogor Barat; Bogor Tengah; Tanah Sareal
Sebutkan kabupaten dan kota di DI Yogyakarta # Sleman; Bantul; Gunungkidul; Kulon Progo; Kota Yogyakarta
Sebutkan kabupaten dan kota di Banten # Kabupaten Lebak; Kabupaten Pandeglang; Kabupaten Serang; Kabupaten Tangerang; Kota Cilegon; Kota Serang; Kota Tangerang; Kota Tangerang Selatan
Sebutkan presiden Indonesia dari pertama sampai kedelapan # Soekarno; Soeharto; B.J. Habibie; Abdurrahman Wahid; Megawati Soekarnoputri; Susilo Bambang Yudhoyono; Joko Widodo; Prabowo Subianto
Sebutkan agama yang dilayani negara di Indonesia # Islam; Kristen; Katolik; Hindu; Buddha; Konghucu
Sebutkan lambang sila-sila Pancasila # Bintang; Rantai; Pohon beringin; Kepala banteng; Padi dan kapas
Sebutkan pahlawan revolusi # Ahmad Yani; Suprapto; M.T. Haryono; S. Parman; D.I. Panjaitan; Sutoyo; Pierre Tendean; K.S. Tubun; Katamso; Sugiyono
Sebutkan pahlawan pada uang kertas rupiah emisi 2022 # Soekarno; Mohammad Hatta; Djuanda Kartawidjaja; Sam Ratulangi; Frans Kaisiepo; Idham Chalid; M.H. Thamrin; Tjut Meutia
Sebutkan pecahan uang kertas rupiah emisi 2022 # 1.000; 2.000; 5.000; 10.000; 20.000; 50.000; 100.000
Sebutkan delapan arah mata angin # Utara; Timur laut; Timur; Tenggara; Selatan; Barat daya; Barat; Barat laut
Sebutkan tujuh bangun ruang dasar # Kubus; Balok; Prisma; Limas; Tabung; Kerucut; Bola
Sebutkan delapan bangun datar dasar # Persegi; Persegi panjang; Segitiga; Jajargenjang; Trapesium; Belah ketupat; Layang-layang; Lingkaran
Sebutkan bilangan prima di bawah 30 # 2; 3; 5; 7; 11; 13; 17; 19; 23; 29
Sebutkan bilangan kuadrat dari 1 sampai 100 # 1; 4; 9; 16; 25; 36; 49; 64; 81; 100
Sebutkan faktor dari 24 # 1; 2; 3; 4; 6; 8; 12; 24
Sebutkan faktor dari 36 # 1; 2; 3; 4; 6; 9; 12; 18; 36
Sebutkan kelipatan 7 dari 7 sampai 70 # 7; 14; 21; 28; 35; 42; 49; 56; 63; 70
Sebutkan lambang bilangan Romawi # I; V; X; L; C; D; M
Sebutkan satuan panjang dari kilometer sampai milimeter # Kilometer; Hektometer; Dekameter; Meter; Desimeter; Sentimeter; Milimeter
Sebutkan satuan berat dari kilogram sampai miligram # Kilogram; Hektogram; Dekagram; Gram; Desigram; Sentigram; Miligram
Sebutkan lima pancaindra # Penglihatan; Pendengaran; Penciuman; Pengecapan; Peraba
Sebutkan lima rasa dasar yang dikenali lidah # Manis; Asin; Asam; Pahit; Gurih (umami)
Sebutkan nama jari tangan # Ibu jari (jempol); Telunjuk; Jari tengah; Jari manis; Kelingking
Sebutkan vitamin yang dibutuhkan tubuh # A; B; C; D; E; K
Sebutkan jenis gigi manusia dewasa # Seri; Taring; Geraham depan; Geraham belakang
Sebutkan golongan darah sistem ABO # A; B; AB; O
Sebutkan kata tanya 5W1H dalam bahasa Indonesia # Apa; Siapa; Kapan; Di mana; Mengapa; Bagaimana
Sebutkan hari pasaran Jawa # Legi; Pahing; Pon; Wage; Kliwon
Sebutkan tokoh Pandawa Lima # Yudistira; Bima; Arjuna; Nakula; Sadewa
Sebutkan Punakawan # Semar; Gareng; Petruk; Bagong
Sebutkan jenis buah catur # Raja; Menteri (ratu); Benteng; Gajah; Kuda; Pion
Sebutkan gaya renang yang dilombakan # Gaya bebas; Gaya punggung; Gaya dada; Gaya kupu-kupu
Sebutkan warna cincin Olimpiade # Biru; Kuning; Hitam; Hijau; Merah
Sebutkan tangga nada solmisasi # Do; Re; Mi; Fa; Sol; La; Si`,
    penyusup: `
kopi | teh | susu | sirup | jus jeruk
bakso | mi ayam | soto | siomay | bubur ayam
nasi goreng | nasi uduk | nasi kuning | nasi padang | nasi bakar
sate | rendang | ayam geprek | pecel lele | gulai
bakwan | tempe goreng | pisang goreng | risol | cireng
martabak manis | martabak telur | pancong | serabi | donat
semangka | melon | pepaya | nanas | mangga
durian | nangka | cempedak | salak | rambutan
motor | sepeda | mobil | becak | skuter
angkot | bus | kereta api | ojek | taksi
pesawat | helikopter | kapal laut | perahu | balon udara
bantal | guling | selimut | kasur | tikar
sandal | sepatu | kaus kaki | sepatu bola | sandal jepit
topi | helm | peci | kerudung | bandana
payung | jas hujan | jaket | sweter | rompi
sendok | garpu | pisau | sumpit | centong
panci | wajan | teko | baskom | rantang
kipas angin | AC | kulkas | rice cooker | setrika
sabun | sampo | pasta gigi | deterjen | parfum
gitar | biola | piano | suling | angklung
hujan | gerimis | badai | kabut | pelangi
pantai | danau | sungai | air terjun | kolam renang
gunung | bukit | lembah | gua | hutan
kucing | kelinci | hamster | anjing | musang
ayam | bebek | angsa | burung puyuh | kalkun
nyamuk | lalat | kecoak | semut | lebah
harimau | singa | macan tutul | serigala | beruang
pasar | minimarket | warung | mal | koperasi
dokter | perawat | apoteker | bidan | dokter gigi
polisi | tentara | satpam | pemadam kebakaran | tim SAR
sepak bola | futsal | voli | basket | takraw
badminton | tenis | tenis meja | padel | biliar
layangan | kelereng | gasing | congklak | egrang
televisi | radio | laptop | proyektor | tablet
charger | power bank | earphone | speaker | kabel data`,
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

  pesantren: {
    nama: 'Pondok Pesantren', ikon: '🕌',
    lelang: `
Sebutkan lima unsur pesantren menurut Zamakhsyari Dhofier # Pondok; Masjid; Santri; Pengajaran kitab kuning; Kiai
Sebutkan lima jiwa pondok (Panca Jiwa) # Keikhlasan; Kesederhanaan; Berdikari; Ukhuwah Islamiyah; Kebebasan
Sebutkan syarat mencari ilmu dalam Ta'limul Muta'allim # Cerdas; Semangat; Sabar; Biaya (bekal); Petunjuk guru; Waktu yang lama
Sebutkan sikap Aswaja An-Nahdliyah # Tawassuth; Tasamuh; Tawazun; I'tidal
Sebutkan lima prinsip Mabadi Khaira Ummah # Ash-Shidqu; Al-Amanah wal Wafa' bil 'Ahdi; Al-'Adalah; At-Ta'awun; Al-Istiqamah
Sebutkan badan otonom NU berbasis usia # Muslimat; Fatayat; GP Ansor; PMII; IPNU; IPPNU
Sebutkan shalat fardhu dalam sehari semalam # Subuh; Zhuhur; Ashar; Maghrib; Isya
Sebutkan nama hari dalam bahasa Arab # Al-Ahad; Al-Itsnain; Ats-Tsulatsa'; Al-Arbi'a'; Al-Khamis; Al-Jumu'ah; As-Sabt
Sebutkan bilangan 1 sampai 10 dalam bahasa Arab # Wahid; Itsnani; Tsalatsah; Arba'ah; Khamsah; Sittah; Sab'ah; Tsamaniyah; Tis'ah; 'Asyarah
Sebutkan huruf hijaiyah (28 huruf) # Alif; Ba'; Ta'; Tsa'; Jim; Ha (pedas); Kha'; Dal; Dzal; Ra'; Zay; Sin; Syin; Shad; Dhad; Tha'; Zha'; 'Ain; Ghain; Fa'; Qaf; Kaf; Lam; Mim; Nun; Wawu; Ha'; Ya'
Sebutkan harakat dan tanda baca Arab # Fathah; Kasrah; Dhammah; Sukun; Tasydid; Fathatain; Kasratain; Dhammatain
Sebutkan bulan haram (yang dimuliakan) # Dzulqa'dah; Dzulhijjah; Muharram; Rajab
Sebutkan malam ganjil sepuluh hari terakhir Ramadhan # Malam 21; Malam 23; Malam 25; Malam 27; Malam 29
Sebutkan hari yang diharamkan berpuasa # Idul Fitri; Idul Adha; 11 Dzulhijjah; 12 Dzulhijjah; 13 Dzulhijjah
Sebutkan tujuh lagu tilawah (nagham) # Bayyati; Shaba; Hijaz; Nahawand; Rast; Sika; Jiharkah
Sebutkan tujuh gaya khat dalam lomba kaligrafi # Naskhi; Tsuluts; Farisi; Diwani; Diwani Jali; Kufi; Riq'ah
Sebutkan jenjang madrasah formal dari dasar sampai menengah # MI; MTs; MA; MAK`,
    penyusup: `
santri | kiai | ustaz | lurah pondok | pengurus
sarung | peci | sorban | baju koko | mukena
masjid | asrama | aula | dapur umum | kantor pondok
bandongan | sorogan | musyawarah | hafalan | bahtsul masail
kitab kuning | Al-Qur'an | buku tulis | kamus | mushaf hafalan
adzan | iqamah | takbiran | pujian | tarhim
khataman | haul | maulid | haflah akhirussanah | wisuda
hadrah | qasidah | marawis | gambus | rebana
tahlilan | istighasah | manaqiban | yasinan | ratiban
keamanan | kebersihan | pendidikan | kesehatan | bendahara
takziran | piket | roan | jaga malam | apel
ember | gayung | gantungan baju | sikat cuci | jemuran
sowan | ziarah | silaturahmi | sambangan | boyong
sandal jepit | bakiak | sepatu sekolah | sandal kulit | kaus kaki
Tarawih | Tahajud | Dhuha | Witir | Istikharah
sahur | buka puasa | takjil | imsak | kenduri
muhadharah | khithabah | cerdas cermat | baca kitab | tilawah
lemari santri | rak kitab | meja lipat | papan tulis | mimbar`,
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
Sebutkan huruf jar menurut Alfiyah # Min; Ila; Hatta; Khala; Hasya; 'Ada; Fi; 'An; 'Ala; Mudz; Mundzu; Rubba; Lam; Kay; Wawu; Ta'; Kaf; Ba'; La'alla; Mata
Sebutkan kana wa akhwatuha # Kana; Amsa; Ashbaha; Adhha; Zhalla; Bata; Shara; Laisa; Ma zala; Manfakka; Ma fati'a; Ma bariha; Ma dama
Sebutkan inna wa akhwatuha # Inna; Anna; Lakinna; Ka'anna; Laita; La'alla
Sebutkan zhanna wa akhwatuha menurut Jurumiyah # Zhanantu; Hasibtu; Khiltu; Za'amtu; Ra'aitu; 'Alimtu; Wajadtu; Ittakhadztu; Ja'altu; Sami'tu
Sebutkan unsur kalam menurut Jurumiyah # Lafazh; Murakkab; Mufid; Bil wadh'i
Sebutkan macam i'rab # Rafa'; Nashab; Khafadh (jar); Jazm
Sebutkan tanda isim menurut Jurumiyah # Khafadh; Tanwin; Alif lam; Huruf khafadh
Sebutkan tanda fi'il menurut Jurumiyah # Qad; Sin; Saufa; Ta' ta'nits sakinah
Sebutkan huruf mudhara'ah # Hamzah; Nun; Ya'; Ta'
Sebutkan marfu'atul asma' (tabi' dihitung satu) # Fa'il; Na'ibul fa'il; Mubtada'; Khabar; Isim kana; Khabar inna; Tabi'
Sebutkan manshubatul asma' menurut Jurumiyah (tabi' dihitung satu) # Maf'ul bih; Mashdar; Zharaf zaman; Zharaf makan; Hal; Tamyiz; Mustatsna; Isim la; Munada; Maf'ul min ajlih; Maf'ul ma'ah; Khabar kana; Isim inna; Tabi'
Sebutkan tabi' (yang mengikuti i'rab) # Na'at; 'Athaf; Taukid; Badal
Sebutkan lima macam maf'ul # Maf'ul bih; Maf'ul muthlaq; Maf'ul fih; Maf'ul li ajlih; Maf'ul ma'ah
Sebutkan enam isim ma'rifat # Isim dhamir; Isim 'alam; Isim isyarah; Isim maushul; Isim ber-alif lam; Isim yang mudhaf kepada ma'rifat
Sebutkan sebab isim ghairu munsharif # 'Alamiyah; Washfiyah; Ta'nits; 'Ujmah; 'Adl; Tarkib mazji; Wazan fi'il; Tambahan alif nun; Shighat muntahal jumu'
Sebutkan asma'ul khamsah # Abuka; Akhuka; Hamuka; Fuka; Dzu malin
Sebutkan wazan af'alul khamsah # Yaf'alani; Taf'alani; Yaf'aluna; Taf'aluna; Taf'alina
Sebutkan dhamir munfashil yang rafa' # Huwa; Huma; Hum; Hiya; Hunna; Anta; Antuma; Antum; Anti; Antunna; Ana; Nahnu
Sebutkan 'amil nashab menurut Jurumiyah # An; Lan; Idzan; Kay; Lam kay; Lam juhud; Hatta; Jawab dengan fa'; Jawab dengan wawu; Au
Sebutkan 'amil jazm menurut Jurumiyah # Lam; Lamma; Alam; Alamma; Lam amr/du'a; La nahi/du'a; In; Ma; Man; Mahma; Idzma; Ayyun; Mata; Ayyana; Aina; Anna; Haitsuma; Kaifama
Sebutkan huruf 'athaf menurut Jurumiyah # Wawu; Fa'; Tsumma; Au; Am; Imma; Bal; La; Lakin; Hatta
Sebutkan tanda i'rab rafa' # Dhammah; Wawu; Alif; Nun
Sebutkan tanda i'rab nashab # Fathah; Alif; Kasrah; Ya'; Membuang nun
Sebutkan adat istitsna' menurut Jurumiyah # Illa; Ghairu; Siwa; Suwa; Sawa'; Khala; 'Ada; Hasya`,
    penyusup: `
mubtada' | khabar | fa'il | na'ibul fa'il | isim kana
hal | tamyiz | maf'ul bih | mustatsna | munada
na'at | 'athaf | taukid | badal | mudhaf ilaih
rafa' | nashab | khafadh | jazm | bina'
fathah | kasrah | dhammah | sukun | tanwin
fi'il madhi | fi'il mudhari' | fi'il amr | isim | huruf
isim dhamir | isim 'alam | isim isyarah | isim maushul | isim nakirah
Jurumiyah | 'Imrithi | Alfiyah | Mutammimah | Qathrun Nada
mufrad | tatsniyah | jamak mudzakkar salim | jamak mu'annats salim | jamak taksir`,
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
Sebutkan bab fi'il tsulatsi mujarrad # Fa'ala-yaf'ulu; Fa'ala-yaf'ilu; Fa'ala-yaf'alu; Fa'ila-yaf'alu; Fa'ula-yaf'ulu; Fa'ila-yaf'ilu
Sebutkan wazan fi'il tsulatsi mazid # Af'ala; Fa''ala; Faa'ala; Tafa''ala; Tafaa'ala; Ifta'ala; Infa'ala; If'alla; Istaf'ala; If'au'ala; If'awwala; If'aalla
Sebutkan wazan tsulatsi mazid khumasi (tambahan dua huruf) # Infa'ala; Ifta'ala; If'alla; Tafa''ala; Tafaa'ala
Sebutkan wazan tsulatsi mazid sudasi (tambahan tiga huruf) # Istaf'ala; If'au'ala; If'awwala; If'aalla
Sebutkan tujuh macam bina' # Shahih; Mudha'af; Mahmuz; Mitsal; Ajwaf; Naqish; Lafif
Sebutkan huruf ziyadah # Sin; Hamzah; Lam; Ta'; Mim; Wawu; Nun; Ya'; Ha'; Alif
Sebutkan shighat tashrif ishthilahi # Fi'il madhi; Fi'il mudhari'; Mashdar; Mashdar mim; Isim fa'il; Isim maf'ul; Fi'il amr; Fi'il nahi; Isim zaman; Isim makan; Isim alat
Tashrif lughawi madhi "nashara" # Nashara (huwa); Nasharaa (huma lk); Nasharuu (hum); Nasharat (hiya); Nasharataa (huma pr); Nasharna (hunna); Nasharta (anta); Nashartumaa (antuma lk); Nashartum (antum); Nasharti (anti); Nashartumaa (antuma pr); Nashartunna (antunna); Nashartu (ana); Nasharnaa (nahnu)
Tashrif lughawi mudhari' "yanshuru" # Yanshuru (huwa); Yanshuraani (huma lk); Yanshuruuna (hum); Tanshuru (hiya); Tanshuraani (huma pr); Yanshurna (hunna); Tanshuru (anta); Tanshuraani (antuma lk); Tanshuruuna (antum); Tanshuriina (anti); Tanshuraani (antuma pr); Tanshurna (antunna); Anshuru (ana); Nanshuru (nahnu)
Tashrif lughawi amr "unshur" # Unshur (anta); Unshuraa (antuma lk); Unshuruu (antum); Unshurii (anti); Unshuraa (antuma pr); Unshurna (antunna)
Tashrif lughawi nahi "laa tanshur" # Laa tanshur (anta); Laa tanshuraa (antuma lk); Laa tanshuruu (antum); Laa tanshurii (anti); Laa tanshuraa (antuma pr); Laa tanshurna (antunna)`,
    penyusup: `
isim fa'il | isim maf'ul | isim zaman | isim makan | isim alat
fi'il madhi | fi'il mudhari' | fi'il amr | fi'il nahi | mashdar
ajwaf | naqish | mitsal | lafif | mudha'af
shahih | mahmuz | mu'tal | mazid | mujarrad
nashara | dharaba | fataha | 'alima | hasuna
af'ala | fa''ala | faa'ala | ifta'ala | istaf'ala
i'lal | ibdal | idgham | qalb | hadzf`,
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
Sebutkan rukun wudhu # Niat; Membasuh muka; Membasuh dua tangan sampai siku; Mengusap sebagian kepala; Membasuh dua kaki sampai mata kaki; Tertib
Sebutkan pembatal wudhu menurut Safinatun Najah # Keluar sesuatu dari dua jalan; Hilang akal; Bersentuhan kulit lawan jenis bukan mahram; Menyentuh kemaluan dengan telapak tangan
Sebutkan rukun tayamum menurut Safinatun Najah # Memindahkan debu; Niat; Mengusap muka; Mengusap dua tangan sampai siku; Tertib
Sebutkan rukun shalat menurut Safinatun Najah # Niat; Takbiratul ihram; Berdiri bagi yang mampu; Membaca Al-Fatihah; Ruku'; Thuma'ninah ruku'; I'tidal; Thuma'ninah i'tidal; Sujud dua kali; Thuma'ninah sujud; Duduk di antara dua sujud; Thuma'ninah duduk; Tasyahud akhir; Duduk tasyahud akhir; Shalawat Nabi; Salam; Tertib
Sebutkan syarat sah shalat menurut Safinatun Najah # Suci dari dua hadats; Suci dari najis; Menutup aurat; Menghadap kiblat; Masuk waktu; Mengetahui kefardhuannya; Tidak meyakini fardhu sebagai sunnah; Menjauhi yang membatalkan
Sebutkan sunnah ab'adh menurut Safinatun Najah # Tasyahud awal; Duduk tasyahud awal; Shalawat Nabi pada tasyahud awal; Shalawat atas keluarga pada tasyahud akhir; Qunut; Berdiri qunut; Shalawat dan salam atas Nabi, keluarga, dan sahabat dalam qunut
Sebutkan waktu yang diharamkan shalat tanpa sebab # Setelah shalat Subuh; Saat matahari terbit; Saat matahari tepat di tengah (istiwa'); Setelah shalat Ashar; Saat matahari terbenam
Sebutkan shalat rawatib muakkad # 2 rakaat sebelum Subuh; 2 rakaat sebelum Zhuhur; 2 rakaat setelah Zhuhur; 2 rakaat setelah Maghrib; 2 rakaat setelah Isya
Sebutkan shalat yang boleh dijamak # Zhuhur; Ashar; Maghrib; Isya
Sebutkan rukun shalat jenazah # Niat; Empat takbir; Berdiri bagi yang mampu; Al-Fatihah; Shalawat Nabi; Doa untuk mayit; Salam
Sebutkan kewajiban terhadap jenazah muslim # Memandikan; Mengafani; Menshalatkan; Menguburkan
Sebutkan rukun dua khutbah Jumat # Memuji Allah; Shalawat Nabi; Wasiat takwa; Membaca ayat Al-Qur'an; Doa untuk kaum mukmin
Sebutkan syarat wajib Jumat menurut Taqrib # Islam; Baligh; Berakal; Merdeka; Laki-laki; Sehat; Mukim
Sebutkan syarat wajib puasa menurut Taqrib # Islam; Baligh; Berakal; Mampu berpuasa
Sebutkan golongan penerima zakat # Fakir; Miskin; Amil; Muallaf; Riqab; Gharim; Fi sabilillah; Ibnu sabil
Sebutkan harta yang wajib dizakati menurut Taqrib # Hewan ternak; Emas dan perak; Hasil tanaman; Buah-buahan; Harta dagangan
Sebutkan rukun haji # Ihram (niat); Wukuf di Arafah; Thawaf ifadhah; Sa'i; Cukur atau potong rambut; Tertib
Sebutkan rukun umrah # Ihram (niat); Thawaf; Sa'i; Cukur atau potong rambut; Tertib
Sebutkan rukun nikah # Calon suami; Calon istri; Wali; Dua saksi; Shighat (ijab qabul)
Sebutkan rukun jual beli # Penjual; Pembeli; Barang; Harga; Ijab; Qabul
Sebutkan air yang sah untuk bersuci menurut Taqrib # Air hujan; Air laut; Air sungai; Air sumur; Mata air; Air salju; Air es (embun beku)
Sebutkan pembagian air menurut Taqrib # Suci menyucikan dan tidak makruh; Suci menyucikan tetapi makruh (musyammas); Suci tidak menyucikan; Air najis
Sebutkan hukum taklifi # Wajib; Sunnah; Haram; Makruh; Mubah
Sebutkan hewan yang sah untuk kurban # Unta; Sapi; Kerbau; Kambing; Domba
Sebutkan lima kaidah fiqh pokok # Al-umuru bi maqashidiha; Al-yaqinu la yuzalu bisy-syakk; Al-masyaqqatu tajlibut taisir; Adh-dhararu yuzal; Al-'adatu muhakkamah`,
    penyusup: `
wudhu | tayamum | mandi wajib | istinja' | mengusap khuf
wajib | sunnah | makruh | mubah | haram
rukun | syarat | sebab | penghalang | pembatal
zakat fitrah | zakat mal | sedekah | infak | wakaf
haji | umrah | thawaf | sa'i | wukuf
kurban | akikah | dam | fidyah | kafarat
ruku' | sujud | i'tidal | tasyahud | qunut
hibah | wasiat | gadai | utang piutang | sewa
Safinatun Najah | Taqrib | Fathul Qarib | Fathul Mu'in | Sullamut Taufiq
shalat Jumat | shalat Id | shalat gerhana | shalat jenazah | shalat istisqa'
imam | makmum | masbuq | khatib | muadzin`,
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
Sebutkan maqam menurut Abu Nashr as-Sarraj # Taubat; Wara'; Zuhud; Faqr; Sabar; Tawakal; Ridha
Sebutkan anggota badan yang dijaga menurut Bidayatul Hidayah # Mata; Telinga; Lisan; Perut; Kemaluan; Tangan; Kaki
Sebutkan bahaya lisan menurut Bidayatul Hidayah # Dusta; Ingkar janji; Ghibah; Berbantah-bantahan; Memuji diri sendiri; Melaknat; Mendoakan buruk; Bercanda dan mengejek
Sebutkan tingkatan nafsu # Ammarah; Lawwamah; Mulhimah; Muthma'innah; Radhiyah; Mardhiyyah; Kamilah
Sebutkan tujuh golongan yang mendapat naungan Allah # Pemimpin yang adil; Pemuda yang tumbuh dalam ibadah; Orang yang hatinya terpaut masjid; Dua orang yang saling mencintai karena Allah; Orang yang menolak ajakan maksiat karena takut kepada Allah; Orang yang bersedekah diam-diam; Orang yang berdzikir sendirian lalu menangis
Sebutkan empat tanda munafik # Berkhianat saat dipercaya; Berdusta saat bicara; Mengingkari janji; Curang saat berselisih
Sebutkan lima perkara sebelum lima perkara # Muda sebelum tua; Sehat sebelum sakit; Kaya sebelum miskin; Luang sebelum sibuk; Hidup sebelum mati
Sebutkan enam hak muslim atas muslim lainnya # Memberi salam; Memenuhi undangan; Memberi nasihat saat diminta; Mendoakan saat bersin; Menjenguk saat sakit; Mengantar jenazah
Sebutkan syarat taubat (termasuk hak sesama) # Berhenti dari dosa; Menyesal; Bertekad tidak mengulangi; Mengembalikan hak orang lain
Sebutkan tujuh dosa yang membinasakan # Syirik; Sihir; Membunuh tanpa hak; Memakan riba; Memakan harta anak yatim; Lari dari peperangan; Menuduh zina perempuan baik-baik
Sebutkan empat bagian besar kitab Ihya' 'Ulumiddin # Ibadat; 'Adat; Muhlikat; Munjiyat`,
    penyusup: `
sabar | syukur | ridha | tawakal | qana'ah
riya' | sum'ah | ujub | takabur | hasad
zuhud | wara' | faqr | taubat | ikhlas
khauf | raja' | mahabbah | ma'rifat | syauq
dzikir | shalawat | istighfar | tasbih | tahlil
Ihya' 'Ulumiddin | Bidayatul Hidayah | Al-Hikam | Minhajul 'Abidin | Nasha'ihul 'Ibad
Al-Ghazali | Junaid al-Baghdadi | Abdul Qadir al-Jailani | Hasan al-Bashri | Ibnu 'Atha'illah
Qadiriyah | Naqsyabandiyah | Syadziliyah | Tijaniyah | Syattariyah`,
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
Sebutkan bulan Hijriah # Muharram; Shafar; Rabi'ul Awal; Rabi'ul Akhir; Jumadil Ula; Jumadil Akhirah; Rajab; Sya'ban; Ramadhan; Syawal; Dzulqa'dah; Dzulhijjah
Sebutkan 25 nabi dan rasul # Adam; Idris; Nuh; Hud; Shalih; Ibrahim; Luth; Ismail; Ishaq; Ya'qub; Yusuf; Ayyub; Syu'aib; Musa; Harun; Dzulkifli; Dawud; Sulaiman; Ilyas; Ilyasa'; Yunus; Zakariya; Yahya; Isa; Muhammad
Sebutkan rasul ulul azmi # Nuh; Ibrahim; Musa; Isa; Muhammad
Sebutkan Khulafa'ur Rasyidin # Abu Bakar; Umar bin Khattab; Utsman bin Affan; Ali bin Abi Thalib
Sebutkan sepuluh sahabat yang dijamin surga # Abu Bakar; Umar; Utsman; Ali; Thalhah; Zubair; Abdurrahman bin Auf; Sa'd bin Abi Waqqash; Sa'id bin Zaid; Abu Ubaidah bin al-Jarrah
Sebutkan putra-putri Rasulullah # Qasim; Abdullah; Ibrahim; Zainab; Ruqayyah; Ummu Kultsum; Fatimah
Sebutkan istri-istri Rasulullah # Khadijah; Saudah; Aisyah; Hafshah; Zainab binti Khuzaimah; Ummu Salamah; Zainab binti Jahsy; Juwairiyah; Ummu Habibah; Shafiyyah; Maimunah
Sebutkan muadzin Rasulullah # Bilal bin Rabah; Ibnu Ummi Maktum; Abu Mahdzurah; Sa'd al-Qarazh
Sebutkan silsilah Nabi Muhammad dari ayah sampai Kilab # Abdullah; Abdul Muthalib; Hasyim; Abdu Manaf; Qushay; Kilab
Sebutkan empat sahabat yang dijuluki Al-'Abadilah # Abdullah bin Abbas; Abdullah bin Umar; Abdullah bin Zubair; Abdullah bin Amr bin Ash
Sebutkan khalifah Bani Umayyah di Damaskus # Mu'awiyah I; Yazid I; Mu'awiyah II; Marwan I; Abdul Malik; Al-Walid I; Sulaiman; Umar bin Abdul Aziz; Yazid II; Hisyam; Al-Walid II; Yazid III; Ibrahim; Marwan II
Sebutkan Wali Songo # Sunan Gresik; Sunan Ampel; Sunan Bonang; Sunan Drajat; Sunan Kudus; Sunan Giri; Sunan Kalijaga; Sunan Muria; Sunan Gunung Jati
Sebutkan imam empat madzhab # Abu Hanifah; Malik; Syafi'i; Ahmad bin Hanbal
Sebutkan imam qira'ah sab'ah # Nafi'; Ibnu Katsir; Abu 'Amr; Ibnu 'Amir; 'Ashim; Hamzah; Al-Kisa'i`,
    penyusup: `
Abu Bakar | Umar bin Khattab | Utsman bin Affan | Ali bin Abi Thalib | Mu'awiyah
Khadijah | Aisyah | Hafshah | Saudah | Ummu Salamah
Perang Badar | Perang Uhud | Perang Khandaq | Perang Tabuk | Perang Hunain
Makkah | Madinah | Thaif | Baghdad | Damaskus
Sunan Kalijaga | Sunan Bonang | Sunan Ampel | Sunan Giri | Sunan Kudus
Bani Umayyah | Bani Abbasiyah | Turki Utsmani | Mamluk | Fathimiyah
Samudra Pasai | Demak | Mataram Islam | Banten | Aceh
Nabi Musa | Nabi Isa | Nabi Ibrahim | Nabi Nuh | Nabi Yusuf
Ibnu Sina | Al-Khawarizmi | Ibnu Khaldun | Al-Biruni | Ibnu Haitsam
hijrah | Isra' Mi'raj | Fathu Makkah | Haji Wada' | Bai'at Aqabah`,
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
Sebutkan 20 sifat wajib bagi Allah # Wujud; Qidam; Baqa'; Mukhalafatu lil hawaditsi; Qiyamuhu binafsihi; Wahdaniyah; Qudrah; Iradah; 'Ilmu; Hayat; Sama'; Bashar; Kalam; Qadiran; Muridan; 'Aliman; Hayyan; Sami'an; Bashiran; Mutakalliman
Sebutkan 20 sifat mustahil bagi Allah # 'Adam; Huduts; Fana'; Mumatsalatu lil hawaditsi; Ihtiyaju ilal ghair; Ta'addud; 'Ajz; Karahah; Jahl; Maut; Shamam; 'Ama; Bakam; 'Ajizan; Karihan; Jahilan; Mayyitan; Ashamma; A'ma; Abkama
Sebutkan pembagian 20 sifat wajib # Nafsiyah; Salbiyah; Ma'ani; Ma'nawiyah
Sebutkan sifat salbiyah # Qidam; Baqa'; Mukhalafatu lil hawaditsi; Qiyamuhu binafsihi; Wahdaniyah
Sebutkan sifat ma'ani # Qudrah; Iradah; 'Ilmu; Hayat; Sama'; Bashar; Kalam
Sebutkan sifat ma'nawiyah # Qadiran; Muridan; 'Aliman; Hayyan; Sami'an; Bashiran; Mutakalliman
Sebutkan sifat wajib bagi rasul # Shiddiq; Amanah; Tabligh; Fathanah
Sebutkan sifat mustahil bagi rasul # Kidzib; Khiyanah; Kitman; Baladah
Sebutkan rukun iman # Iman kepada Allah; Malaikat; Kitab-kitab; Rasul-rasul; Hari akhir; Qadha dan qadar
Sebutkan rukun Islam # Syahadat; Shalat; Zakat; Puasa Ramadhan; Haji bagi yang mampu
Sebutkan sepuluh malaikat yang wajib diketahui # Jibril; Mikail; Israfil; Izrail; Munkar; Nakir; Raqib; 'Atid; Malik; Ridwan
Sebutkan kitab Allah yang wajib diimani # Taurat; Zabur; Injil; Al-Qur'an
Sebutkan sepuluh tanda besar kiamat (riwayat Muslim) # Asap (dukhan); Dajjal; Dabbah; Matahari terbit dari barat; Turunnya Nabi Isa; Ya'juj dan Ma'juj; Longsor di timur; Longsor di barat; Longsor di Jazirah Arab; Api dari Yaman
Sebutkan tujuh nama neraka # Jahannam; Lazha; Huthamah; Sa'ir; Saqar; Jahim; Hawiyah`,
    penyusup: `
Jibril | Mikail | Israfil | Izrail | Ridwan
Munkar | Nakir | Raqib | 'Atid | Malik
Taurat | Zabur | Injil | Al-Qur'an | shuhuf
wujud | qidam | baqa' | wahdaniyah | qudrah
shiddiq | amanah | tabligh | fathanah | ma'shum
mizan | shirath | hisab | padang mahsyar | alam barzakh
mukjizat | karamah | irhash | ma'unah | istidraj
surga | neraka | 'Arsy | Lauhul Mahfuzh | Sidratul Muntaha
Dajjal | Ya'juj Ma'juj | Dabbah | Imam Mahdi | dukhan`,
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
Sebutkan surat dalam juz 30 # An-Naba'; An-Nazi'at; 'Abasa; At-Takwir; Al-Infithar; Al-Muthaffifin; Al-Insyiqaq; Al-Buruj; Ath-Thariq; Al-A'la; Al-Ghasyiyah; Al-Fajr; Al-Balad; Asy-Syams; Al-Lail; Ad-Dhuha; Asy-Syarh; At-Tin; Al-'Alaq; Al-Qadr; Al-Bayyinah; Az-Zalzalah; Al-'Adiyat; Al-Qari'ah; At-Takatsur; Al-'Ashr; Al-Humazah; Al-Fil; Quraisy; Al-Ma'un; Al-Kautsar; Al-Kafirun; An-Nashr; Al-Lahab; Al-Ikhlas; Al-Falaq; An-Nas
Sebutkan surat dalam juz 29 # Al-Mulk; Al-Qalam; Al-Haqqah; Al-Ma'arij; Nuh; Al-Jinn; Al-Muzzammil; Al-Muddatstsir; Al-Qiyamah; Al-Insan; Al-Mursalat
Sebutkan surat yang memakai nama nabi # Yunus; Hud; Yusuf; Ibrahim; Muhammad; Nuh
Sebutkan surat yang memakai nama hewan # Al-Baqarah; Al-An'am; An-Nahl; An-Naml; Al-'Ankabut; Al-Fil
Sebutkan surat yang diawali kata "Qul" # Al-Jinn; Al-Kafirun; Al-Ikhlas; Al-Falaq; An-Nas
Sebutkan surat yang diawali "Alhamdulillah" # Al-Fatihah; Al-An'am; Al-Kahfi; Saba'; Fathir
Sebutkan surat yang diawali "Alif Lam Mim" # Al-Baqarah; Ali 'Imran; Al-'Ankabut; Ar-Rum; Luqman; As-Sajdah
Sebutkan surat yang diawali "Ha Mim" # Ghafir; Fushshilat; Asy-Syura; Az-Zukhruf; Ad-Dukhan; Al-Jatsiyah; Al-Ahqaf
Sebutkan surat Al-Musabbihat (diawali tasbih) # Al-Isra'; Al-Hadid; Al-Hasyr; Ash-Shaff; Al-Jumu'ah; At-Taghabun; Al-A'la
Sebutkan surat yang memiliki ayat sajdah dalam mushaf # Al-A'raf; Ar-Ra'd; An-Nahl; Al-Isra'; Maryam; Al-Hajj; Al-Furqan; An-Naml; As-Sajdah; Shad; Fushshilat; An-Najm; Al-Insyiqaq; Al-'Alaq`,
    penyusup: `
Al-Fatihah | Al-Ikhlas | Al-Falaq | An-Nas | Al-Kautsar
Yasin | Al-Mulk | Al-Waqi'ah | Ar-Rahman | Al-Kahfi
Al-Baqarah | Ali 'Imran | An-Nisa' | Al-Ma'idah | Al-An'am
Tafsir Jalalain | Tafsir Ibnu Katsir | Tafsir Ath-Thabari | Tafsir Al-Munir | Tafsir Al-Ibriz
Makkiyah | Madaniyah | asbabun nuzul | nasikh mansukh | muhkam mutasyabih
ayat | surat | juz | hizb | ruku'
hafiz | qari' | mufassir | khattath | mujawwid`,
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
Sebutkan huruf qalqalah # Ba'; Jim; Dal; Tha'; Qaf
Sebutkan huruf ikhfa' haqiqi # Ta'; Tsa'; Jim; Dal; Dzal; Zay; Sin; Syin; Shad; Dhad; Tha'; Zha'; Fa'; Qaf; Kaf
Sebutkan huruf idgham (bi ghunnah dan bila ghunnah) # Ya'; Nun; Mim; Wawu; Lam; Ra'
Sebutkan huruf izhar halqi # Hamzah; Ha'; 'Ain; Ha (pedas); Ghain; Kha'
Sebutkan hukum nun mati dan tanwin # Izhar halqi; Idgham bi ghunnah; Idgham bila ghunnah; Iqlab; Ikhfa' haqiqi
Sebutkan lima makhraj umum # Al-Jauf; Al-Halq; Al-Lisan; Asy-Syafatain; Al-Khaisyum
Sebutkan huruf isti'la' # Kha'; Shad; Dhad; Ghain; Tha'; Qaf; Zha'
Sebutkan huruf ithbaq # Shad; Dhad; Tha'; Zha'
Sebutkan huruf hams # Fa'; Ha (pedas); Tsa'; Ha'; Syin; Kha'; Shad; Sin; Kaf; Ta'
Sebutkan huruf syiddah # Hamzah; Jim; Dal; Qaf; Tha'; Ba'; Kaf; Ta'
Sebutkan huruf syamsiyah # Ta'; Tsa'; Dal; Dzal; Ra'; Zay; Sin; Syin; Shad; Dhad; Tha'; Zha'; Lam; Nun
Sebutkan huruf qamariyah # Hamzah; Ba'; Jim; Ha (pedas); Kha'; 'Ain; Ghain; Fa'; Qaf; Kaf; Mim; Wawu; Ha'; Ya'`,
    penyusup: `
izhar | ikhfa' | idgham | iqlab | qalqalah
mad thabi'i | mad wajib | mad jaiz | mad 'aridh | mad badal
hams | jahr | syiddah | isti'la' | ithbaq
waqaf | washal | ibtida' | saktah | imalah
tartil | tahqiq | tadwir | hadr | murattal`,
    mungkin: `
paling panjang membaca mad
mengoreksi bacaan dengan paling halus
mengucapkan huruf dhad paling fasih
kehabisan napas di tengah ayat`,
  },

  hadis: {
    pai: true, nama: 'Hadis',
    lelang: `
Sebutkan syarat hadis shahih # Sanadnya bersambung; Perawinya adil; Perawinya dhabith; Tidak syadz; Tidak ada 'illat
Sebutkan tujuh sahabat yang paling banyak meriwayatkan hadis # Abu Hurairah; Ibnu Umar; Anas bin Malik; Aisyah; Ibnu Abbas; Jabir bin Abdullah; Abu Sa'id al-Khudri
Sebutkan Kutubus Sittah # Shahih Bukhari; Shahih Muslim; Sunan Abu Dawud; Sunan Tirmidzi; Sunan Nasa'i; Sunan Ibnu Majah
Sebutkan Kutubut Tis'ah # Shahih Bukhari; Shahih Muslim; Sunan Abu Dawud; Sunan Tirmidzi; Sunan Nasa'i; Sunan Ibnu Majah; Musnad Ahmad; Muwaththa' Malik; Sunan Ad-Darimi
Sebutkan pembagian hadis maqbul # Shahih li dzatihi; Shahih li ghairihi; Hasan li dzatihi; Hasan li ghairihi
Sebutkan hadis dha'if karena sanad terputus secara jelas # Mu'allaq; Mursal; Mu'dhal; Munqathi'`,
    penyusup: `
sanad | matan | rawi | mukharrij | isnad
shahih | hasan | dha'if | maudhu' | matruk
mutawatir | masyhur | 'aziz | gharib | ahad
marfu' | mauquf | maqthu' | qudsi | musnad
Shahih Bukhari | Shahih Muslim | Sunan Tirmidzi | Sunan Abu Dawud | Sunan Nasa'i
Arba'in Nawawi | Riyadhus Shalihin | Bulughul Maram | Al-Adzkar | 'Umdatul Ahkam`,
    mungkin: `
hafal Arba'in Nawawi lengkap dengan perawinya
bertanya "itu riwayat siapa?" di tengah obrolan
memeriksa kebenaran pesan berantai sebelum meneruskan
jadi ahli hadis`,
  },

  ushul: {
    pai: true, nama: 'Ushul Fiqh',
    lelang: `
Sebutkan sumber hukum Islam yang disepakati # Al-Qur'an; Sunnah; Ijma'; Qiyas
Sebutkan rukun qiyas # Ashl; Far'; 'Illat; Hukum ashl
Sebutkan pembagian hukum menurut Al-Waraqat # Wajib; Mandub; Mubah; Mahzhur; Makruh; Shahih; Bathil
Sebutkan lima hal pokok yang dijaga syariat (maqashid) # Agama; Jiwa; Akal; Keturunan; Harta
Sebutkan shighat 'amm menurut Al-Waraqat # Isim mufrad ber-alif lam; Isim jamak ber-alif lam; Isim mubham; La nafi pada nakirah
Sebutkan sepuluh dasar ilmu (mabadi' 'asyrah) # Hadd (definisi); Maudhu' (objek); Tsamrah (manfaat); Fadhl (keutamaan); Nisbah (hubungan); Wadhi' (perintis); Ism (nama); Istimdad (sumber); Hukm (hukum mempelajari); Masa'il (masalah)`,
    penyusup: `
ijma' | qiyas | istihsan | istishhab | 'urf
'amm | khash | muthlaq | muqayyad | musytarak
mujmal | mubayyan | zhahir | nash | mu'awwal
ijtihad | taqlid | ittiba' | talfiq | istinbath
'azimah | rukhshah | sebab | syarat | mani'
Al-Waraqat | Ar-Risalah | Jam'ul Jawami' | Al-Mustashfa | Al-Luma'`,
    mungkin: `
mencari 'illat dari semua kejadian
membuat contoh qiyas dari makanan
memenangkan perdebatan dengan kaidah ushul
bertanya "dalilnya mana?" dengan sopan`,
  },

  balaghah: {
    pai: true, nama: 'Balaghah',
    lelang: `
Sebutkan rukun tasybih # Musyabbah; Musyabbah bih; Adat tasybih; Wajhusy syabah
Sebutkan macam kalam insya' thalabi # Amr; Nahi; Istifham; Tamanni; Nida'`,
    penyusup: `
tasybih | isti'arah | kinayah | majaz mursal | haqiqah
ijaz | ithnab | musawah | qashr | fashl washl
jinas | saja' | thibaq | muqabalah | tauriyah
amr | nahi | istifham | tamanni | nida'`,
    mungkin: `
berbicara dengan kalimat paling indah
menulis puisi untuk pondoknya
menyindir dengan sangat halus
membuat pantun secara spontan`,
  },

  faraidh: {
    pai: true, nama: 'Faraidh',
    lelang: `
Sebutkan bagian pasti dalam waris # 1/2; 1/4; 1/8; 2/3; 1/3; 1/6
Sebutkan ahli waris yang bisa mendapat 1/2 # Suami; Anak perempuan; Cucu perempuan dari anak laki-laki; Saudari sekandung; Saudari seayah
Sebutkan ahli waris yang bisa mendapat 2/3 # Dua anak perempuan atau lebih; Dua cucu perempuan dari anak laki-laki atau lebih; Dua saudari sekandung atau lebih; Dua saudari seayah atau lebih
Sebutkan ahli waris yang bisa mendapat 1/6 # Ayah; Ibu; Kakek; Nenek; Cucu perempuan dari anak laki-laki; Saudari seayah; Saudara atau saudari seibu
Sebutkan ahli waris laki-laki menurut Taqrib # Anak laki-laki; Cucu laki-laki dari anak laki-laki; Ayah; Kakek; Saudara laki-laki; Anak saudara laki-laki; Paman; Anak paman; Suami; Tuan yang memerdekakan
Sebutkan ahli waris perempuan menurut Taqrib # Anak perempuan; Cucu perempuan dari anak laki-laki; Ibu; Nenek; Saudara perempuan; Istri; Tuan perempuan yang memerdekakan
Sebutkan ahli waris yang tidak pernah terhalang # Suami; Istri; Ayah; Ibu; Anak laki-laki; Anak perempuan
Sebutkan tujuh asal masalah dalam faraidh # 2; 3; 4; 6; 8; 12; 24`,
    penyusup: `
'ashabah | dzawil furudh | dzawil arham | mahjub | mu'tiq
warisan | wasiat | hibah | wakaf | utang mayit
'aul | radd | asal masalah | tashih | munasakhat
suami | istri | ayah | ibu | anak perempuan`,
    mungkin: `
menghitung bagian waris tanpa kalkulator
dipanggil keluarga besar untuk menghitung waris
paling adil saat membagi makanan`,
  },
};

const baris = (s) => s.split('\n').map((x) => x.trim()).filter(Boolean);

// "Soal # kunci". Bentuk lama "Soal # jumlah # kunci" juga diterima; "Soal ## contoh" (jawaban terbuka) diabaikan.
export function bacaLelang(s) {
  return baris(s).map((l) => {
    const b = l.split('#').map((x) => x.trim());
    if (b.length > 2 && !(+b[1] > 0)) return null;
    const k = (b[b.length > 2 ? 2 : 1] || '').split(';').map((x) => x.trim()).filter(Boolean);
    return b[0] && k.length ? { q: b[0], n: k.length, k } : null;
  }).filter(Boolean);
}
export function bacaPenyusup(s) {
  return baris(s).map((l) => [...new Set(l.split('|').map((x) => x.trim()).filter(Boolean))]).filter((w) => w.length >= 2).map((w) => ({ w }));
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
export const URUTAN_PAKET = Object.keys(PAKET);
// Paket terkunci: isinya tidak ada di kode ini. Dimuat dari database hanya setelah pemilik masuk.
export const TERKUNCI = { mlbb: { nama: 'Mobile Legends', ikon: '🎮' } };
export function pasangPaket(id, isi) { if (isi) PAKET[id] = { id, ...TERKUNCI[id], ...susun({ lelang: '', penyusup: '', mungkin: '', ...isi }) }; else delete PAKET[id]; }
// Setelan lama yang masih memakai paket terpisah diarahkan ke paket gabungan.
export const rapikanPaket = (ids) => { const h = [...new Set(ids.map((x) => (PAKET_MENTAH[x] && PAKET_MENTAH[x].pai ? 'pai' : x)))].filter((x) => PAKET[x] || TERKUNCI[x] || x === 'sendiri'); return h.length ? h : ['umum']; };
