import { BlueprintItem, Question } from '../types';

export const DEFAULT_QUESTIONS: Question[] = [
  {
    id: 1,
    type: 'pg',
    topic: 'Kosakata Kulawarga',
    difficulty: 'Mudah',
    elemen: 'Kosakata & Tata Basa',
    levelKognitif: 'L1',
    text: 'Putu Sastra lan adine Kadek Sastrini lakar matirta yatra ka Pura Tirta Empul ngajak meme lan bapane. Meme lan bapa madan ....',
    options: [
      { id: 'A', text: 'Rerama' },
      { id: 'B', text: 'Nyama' },
      { id: 'C', text: 'Sawitra' },
      { id: 'D', text: 'Semeton' },
    ],
    correctAnswer: 'A',
    explanation:
      'Ring basa Bali, meme lan bapa (orang tua) kawastanin "Rerama". Nyama/semeton tegesne saudara, sawitra tegesne timpal/teman.',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'Anggah-Ungguh Basa',
    difficulty: 'Mudah',
    elemen: 'Anggah-Ungguh Basa',
    levelKognitif: 'L1',
    text: 'I Macan masih bengong nepukin Ni Mesaba ngajak pianakne Ni Wingsali. Kruna nepukin raos alusne tuah ....',
    options: [
      { id: 'A', text: 'Nyingakin' },
      { id: 'B', text: 'Nolih' },
      { id: 'C', text: 'Nuturang' },
      { id: 'D', text: 'Nyapatin' },
    ],
    correctAnswer: 'B',
    explanation:
      'Manut kunci jawaban soal puniki, kruna "nepukin" madue wangun alus sane kaanggen ring pilihan B inggih punika "Nolih".',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'Anggah-Ungguh Basa',
    difficulty: 'Mudah',
    elemen: 'Anggah-Ungguh Basa',
    levelKognitif: 'L1',
    text: 'Made Tari malajah mabasa alus ngajak timpalne. Sareng sira patutne Made Tari nganggen basa alus ....',
    options: [
      { id: 'A', text: 'Timpal raket di sekolah' },
      { id: 'B', text: 'Kulawarga di jumah' },
      { id: 'C', text: 'Anak sane patut singgihang' },
      { id: 'D', text: 'Ngajak nyama di jumah' },
    ],
    correctAnswer: 'C',
    explanation:
      'Basa alus patut kaanggen mabebaosan sareng anak sane patut kasinggihang (sekadi guru, rerama, sulinggih, miwah anak lingsir).',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'Kruna Panghubung',
    difficulty: 'Mudah',
    elemen: 'Kosakata & Tata Basa',
    levelKognitif: 'L1',
    text: 'Komang Budi gelem tusing masuk .... nyakitang basang.',
    options: [
      { id: 'A', text: 'Krana' },
      { id: 'B', text: 'Miwah' },
      { id: 'C', text: 'Nanging' },
      { id: 'D', text: 'Yening' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kruna panghubung sane nyinahang jalaran (sebab) inggih punika "Krana" (karena): Komang Budi gelem tusing masuk krana nyakitang basang.',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'Anggah-Ungguh Basa',
    difficulty: 'Sedang',
    elemen: 'Anggah-Ungguh Basa',
    levelKognitif: 'L2',
    text: 'Lengkara beten ene sane patut tuah ....',
    options: [
      { id: 'A', text: 'Tiang lakar matakon ibu guru' },
      { id: 'B', text: 'Titiang jagi mataken ibu guru' },
      { id: 'C', text: 'Icang lakar matakon bu guru' },
      { id: 'D', text: 'Tiang jagi matakon ibu guru' },
    ],
    correctAnswer: 'B',
    explanation:
      'Rikala matur sareng ibu guru patut nganggen basa alus sane anut, inggih punika "Titiang jagi mataken ibu guru".',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'Anggah-Ungguh Basa',
    difficulty: 'Sedang',
    elemen: 'Anggah-Ungguh Basa',
    levelKognitif: 'L2',
    text: 'I bapa mamula padi di carik. Lengkara punika raos alusne tuah ....',
    options: [
      { id: 'A', text: 'I aji nandur padi di carik' },
      { id: 'B', text: 'I bapa nandur padi ring bangket' },
      { id: 'C', text: 'I aji nandur pantun ring bangket' },
      { id: 'D', text: 'I bapa nandur pantun di uma' },
    ],
    correctAnswer: 'C',
    explanation:
      'Raos alusne: bapa -> aji, mamula -> nandur, padi -> pantun, di carik -> ring bangket. Dadosne: "I aji nandur pantun ring bangket".',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Kruna Tiron',
    difficulty: 'Sedang',
    elemen: 'Morfologi (Wangun Kruna)',
    levelKognitif: 'L2',
    text: 'Uratiang lengkara beten ene! Ane misi kruna tiron tuah ....',
    options: [
      { id: 'A', text: 'Bapa ngatehin tiang ka sekolah' },
      { id: 'B', text: 'Putu malajah masatua di perpustakaan' },
      { id: 'C', text: 'Bapane magae di kantor camat' },
      { id: 'D', text: 'Pekak ngelah siap dadua' },
    ],
    correctAnswer: 'A',
    explanation:
      'Ring lengkara "Bapa ngatehin tiang ka sekolah", wenten kruna tiron "ngatehin" (lingga ateh polih pangater ng- miwah pangiring -in).',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Anggah-Ungguh Basa',
    difficulty: 'Mudah',
    elemen: 'Anggah-Ungguh Basa',
    levelKognitif: 'L1',
    text: 'Made Tari malajah basa alus ngajak timpalne. Sareng sira patutne Made Tari nganggen basa alus ....',
    options: [
      { id: 'A', text: 'Timpal raket di sekolah' },
      { id: 'B', text: 'Kulawarga di jumah' },
      { id: 'C', text: 'Anak sane patut singgihang' },
      { id: 'D', text: 'Ngajak nyama di jumah' },
    ],
    correctAnswer: 'C',
    explanation:
      'Basa alus patut kaanggen sareng anak sane patut kasinggihang mangda nyinahang rasa bakti lan tata krama.',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'Kruna Tiron',
    difficulty: 'Sedang',
    elemen: 'Morfologi (Wangun Kruna)',
    levelKognitif: 'L2',
    text: 'Sedianin saput alembar, suryane ngedengang raga. Akeh kruna tiron mapangiring ring lengkara punika tuah ....',
    options: [
      { id: 'A', text: '2' },
      { id: 'B', text: '3' },
      { id: 'C', text: '4' },
      { id: 'D', text: '5' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kruna tiron mapangiring ring lengkara punika wenten 3, inggih punika: sedianin (-in), suryane (-ne), lan ngedengang (-ang).',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Pangiring (Akhiran)',
    difficulty: 'Mudah',
    elemen: 'Morfologi (Wangun Kruna)',
    levelKognitif: 'L1',
    text: 'Kruna ring sor puniki sane madaging pangiring -ang tuah ....',
    options: [
      { id: 'A', text: 'Ampurayang' },
      { id: 'B', text: 'Kranjang' },
      { id: 'C', text: 'Layang-layang' },
      { id: 'D', text: 'Kambang' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kruna "Ampurayang" mawit saking kruna lingga "ampura" sane polih pangiring "-ang". Kranjang, layang-layang, lan kambang punika kruna lingga/dwi lingga.',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Anggah-Ungguh Basa',
    difficulty: 'Mudah',
    elemen: 'Anggah-Ungguh Basa',
    levelKognitif: 'L1',
    text: 'Undagan basa ring basa Bali sane kaanggen rikala mabebaosan, sane madue rasa basa matiosan mawasta ....',
    options: [
      { id: 'A', text: 'Tata titi basa Bali' },
      { id: 'B', text: 'Anggah ungguh basa Bali' },
      { id: 'C', text: 'Tata titi mareraosan' },
      { id: 'D', text: 'Tata krama basa Bali' },
    ],
    correctAnswer: 'B',
    explanation:
      'Undagan basa Bali manut rasa basanyane (alus singgih, alus sor, alus madia, andap, kasar) kawastanin Anggah-Ungguh Basa Bali.',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Pangater lan Pangiring',
    difficulty: 'Sedang',
    elemen: 'Morfologi (Wangun Kruna)',
    levelKognitif: 'L2',
    text: 'Krama banjare nglaksanayang kegiatan mareresik di bale banjar. Kruna sane polih pangater lan pangiring tuah ....',
    options: [
      { id: 'A', text: 'Krama' },
      { id: 'B', text: 'Banjare' },
      { id: 'C', text: 'Nglaksanayang' },
      { id: 'D', text: 'Mareresik' },
    ],
    correctAnswer: 'C',
    explanation:
      'Kruna "Nglaksanayang" mawit saking lingga "laksana", polih pangater "ng-" miwah pangiring "-ang".',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'Kruna Wilangan',
    difficulty: 'Sedang',
    elemen: 'Kosakata & Tata Basa',
    levelKognitif: 'L2',
    text: 'Uratiang kruna wilangan beten ene! Wastan kruna wilangan sane patut tuah ....',
    options: [
      { id: 'A', text: '125 = Pasasur' },
      { id: 'B', text: '150 = Lebak' },
      { id: 'C', text: '175 = Satak' },
      { id: 'D', text: '45 = Setiman' },
    ],
    correctAnswer: 'D',
    explanation:
      'Wastan kruna wilangan sane patut inggih punika 45 = Setiman. (35 = pasasur, 175 = lebak, 200 = satak, 150 = karobelah).',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Soroh Lengkara',
    difficulty: 'Mudah',
    elemen: 'Sintaksis (Lengkara)',
    levelKognitif: 'L1',
    text: '“Cening, tusing dadi pesu yen suba nyaluk sandikala!” Lengkara di arep ngranjing conto lengkara ....',
    options: [
      { id: 'A', text: 'Pamidarta' },
      { id: 'B', text: 'Patuduh' },
      { id: 'C', text: 'Pitaken' },
      { id: 'D', text: 'Pangentos' },
    ],
    correctAnswer: 'B',
    explanation:
      'Lengkara sane madaging pituduh, pangakon, utawi pamelaran (kalimat perintah/larangan) kawastanin lengkara patuduh.',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Parisolah (Tata Krama)',
    difficulty: 'Mudah',
    elemen: 'Budaya & Budi Pekerti',
    levelKognitif: 'L1',
    text: 'Putu Budi dadi ketua kelas, parisolah ane patut kagelahang Putu tuah ....',
    options: [
      { id: 'A', text: 'Nyapa kadi aku' },
      { id: 'B', text: 'Mawibawa tur wicaksana' },
      { id: 'C', text: 'Nyumbungang angga' },
      { id: 'D', text: 'Momo angkara' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pinaka pamimpin utawi ketua kelas, parisolah sane patut kagelahang inggih punika mawibawa tur wicaksana (berwibawa dan bijaksana).',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Anggah-Ungguh Basa',
    difficulty: 'Mudah',
    elemen: 'Anggah-Ungguh Basa',
    levelKognitif: 'L1',
    text: 'Tiang masekolah di SD Mekar Sari. Raos alus masekolah tuah ....',
    options: [
      { id: 'A', text: 'Ngranjing' },
      { id: 'B', text: 'Masuk' },
      { id: 'C', text: 'Budal' },
      { id: 'D', text: 'Matangi' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kruna alus sane mateges masekolah utawi masuk inggih punika "Ngranjing". Budal = mulih, matangi = bangun.',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'Anggah-Ungguh Basa',
    difficulty: 'Sedang',
    elemen: 'Anggah-Ungguh Basa',
    levelKognitif: 'L2',
    text: 'Meme meli jaja di peken. Raos alus lengkara di arep tuah ....',
    options: [
      { id: 'A', text: 'Biang meli jaja ring pasar' },
      { id: 'B', text: 'Meme numbas sanganan ring pasar' },
      { id: 'C', text: 'Biang numbas sanganan ring pasar' },
      { id: 'D', text: 'Meme numbas sanganan di peken' },
    ],
    correctAnswer: 'C',
    explanation:
      'Raos alusne: meme -> biang, meli -> numbas, jaja -> sanganan, di peken -> ring pasar. Dadosne: "Biang numbas sanganan ring pasar".',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Anggah-Ungguh Basa',
    difficulty: 'Sedang',
    elemen: 'Anggah-Ungguh Basa',
    levelKognitif: 'L2',
    text: 'Lengkara alus ring sor sane patut tuah ....',
    options: [
      { id: 'A', text: 'Bapak guru sampun madaar' },
      { id: 'B', text: 'Wastan icange Luh Ayu' },
      { id: 'C', text: 'Galah 5 semeng tiang sampun matangi' },
      { id: 'D', text: 'Ida wawu teka uli Jawa' },
    ],
    correctAnswer: 'B',
    explanation:
      'Manut kunci jawaban soal puniki, pilihan sane patut inggih punika B ("Wastan icange Luh Ayu").',
  },
  {
    id: 19,
    type: 'pg',
    topic: 'Tokoh Seniman Bali',
    difficulty: 'Mudah',
    elemen: 'Budaya & Budi Pekerti',
    levelKognitif: 'L1',
    text: 'Tokoh seniman Bali saking Klungkung tuah ....',
    options: [
      { id: 'A', text: 'Ida Bagus Mantra' },
      { id: 'B', text: 'I Gusti Ngurah Rai' },
      { id: 'C', text: 'I Gusti Bagus Sugriwa' },
      { id: 'D', text: 'I Nyoman Gunarsa' },
    ],
    correctAnswer: 'D',
    explanation:
      'I Nyoman Gunarsa inggih punika silih tunggil maestro pelukis miwah tokoh seniman Bali sane embas ring Banda, Klungkung.',
  },
  {
    id: 20,
    type: 'pg',
    topic: 'Kruna Lingga',
    difficulty: 'Mudah',
    elemen: 'Morfologi (Wangun Kruna)',
    levelKognitif: 'L1',
    text: 'I Wayan Susila, mula anak cerik dueg tur seleg melajah. Kruna malajah linggane ....',
    options: [
      { id: 'A', text: 'Ajah' },
      { id: 'B', text: 'Lajah' },
      { id: 'C', text: 'Malah' },
      { id: 'D', text: 'Alajah' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kruna "malajah" mawit saking kruna lingga "ajah" sane polih pangater "ma-" miwah seselan "-al-" (ma + al + ajah -> malajah).',
  },
  {
    id: 21,
    type: 'pg',
    topic: 'Kruna Tiron',
    difficulty: 'Sedang',
    elemen: 'Morfologi (Wangun Kruna)',
    levelKognitif: 'L2',
    text: 'Umahne Luh Gayatri paek uli sekolahane, minab ada 500 meter. Kruna tiron di lengkara punika liune tuah ....',
    options: [
      { id: 'A', text: 'Besik' },
      { id: 'B', text: 'Dadua' },
      { id: 'C', text: 'Tetelu' },
      { id: 'D', text: 'Papat' },
    ],
    correctAnswer: 'B',
    explanation:
      'Kruna tiron ring lengkara punika wenten dadua (2), inggih punika "umahne" (umah + -ne) lan "sekolahane" (sekolah + -ane).',
  },
  {
    id: 22,
    type: 'pg',
    topic: 'Pangater (Awalan)',
    difficulty: 'Sedang',
    elemen: 'Morfologi (Wangun Kruna)',
    levelKognitif: 'L2',
    text: 'Lengkara beten ene ane misi pengater tuah ....',
    options: [
      { id: 'A', text: 'Putu majalan ka umah timpalne' },
      { id: 'B', text: 'Bukune jemaka teken Putu ditu' },
      { id: 'C', text: 'Muride makejang demen magending' },
      { id: 'D', text: 'Putu luas ka umahne Made' },
    ],
    correctAnswer: 'C',
    explanation:
      'Ring lengkara "Muride makejang demen magending", wenten kruna sane mapangater ma- inggih punika "magending" (ma- + gending).',
  },
  {
    id: 23,
    type: 'pg',
    topic: 'Kruna Wilangan',
    difficulty: 'Mudah',
    elemen: 'Kosakata & Tata Basa',
    levelKognitif: 'L1',
    text: 'Lengkara misi kruna wilangan ane beneh tuah ....',
    options: [
      { id: 'A', text: 'Meli taluh akatih' },
      { id: 'B', text: 'Ngubuh siap abungkul' },
      { id: 'C', text: 'Ngelah sampi abidang' },
      { id: 'D', text: 'Meli sandal apasang' },
    ],
    correctAnswer: 'D',
    explanation:
      'Kruna wilangan panyikut sane patut: sandal nganggen "apasang" (Meli sandal apasang). Taluh = abungkul, siap = aukud, sampi = aukud.',
  },
  {
    id: 24,
    type: 'pg',
    topic: 'Anggah-Ungguh Basa',
    difficulty: 'Mudah',
    elemen: 'Anggah-Ungguh Basa',
    levelKognitif: 'L1',
    text: 'Ni Mesaba luas ka alase ngajak pianakne ngalih amah-amahan. Kruna alas raos alusne tuah ....',
    options: [
      { id: 'A', text: 'Jimbar' },
      { id: 'B', text: 'Wana' },
      { id: 'C', text: 'Taru' },
      { id: 'D', text: 'Kayon' },
    ],
    correctAnswer: 'B',
    explanation:
      'Raos alus kruna "alas" (hutan) ring basa Bali inggih punika "Wana". Taru tegesne punyan kayu.',
  },
  {
    id: 25,
    type: 'pg',
    topic: 'Soroh Lengkara',
    difficulty: 'Sedang',
    elemen: 'Sintaksis (Lengkara)',
    levelKognitif: 'L2',
    text: 'Soroh lengkara pamidarta sane patut ring sor tuah ....',
    options: [
      { id: 'A', text: 'Sira wastan guru bahasa Bali di sekolah ceninge?' },
      { id: 'B', text: 'Dija muride nglaksanayang olahraga sepak bola?' },
      { id: 'C', text: 'Man, tusing dadi wangla teken rerama!' },
      { id: 'D', text: 'Gong perdamaian tongosne di Kertalangu Denpasar.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Lengkara pamidarta (kalimat berita) inggih punika lengkara sane nyinahang orti utawi pidarta, kaciriyang antuk tanda titik (.) ring ungkur lengkara: "Gong perdamaian tongosne di Kertalangu Denpasar."',
  },
];

const BLUEPRINT_DETAILS: Record<
  number,
  {
    elemen: string;
    tujuanPembelajaran: string;
    indikatorSoal: string;
    levelKognitif: 'L1' | 'L2' | 'L3';
    bobotSkor: number;
  }
> = {
  1: {
    elemen: 'Kosakata & Tata Basa',
    tujuanPembelajaran: 'Peserta didik dapat mengenali istilah kekerabatan dalam bahasa Bali.',
    indikatorSoal: 'Disajikan kalimat singkat tentang keluarga, peserta didik dapat menentukan sebutan yang tepat untuk ayah dan ibu dalam bahasa Bali.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Anggah-Ungguh Basa',
    tujuanPembelajaran: 'Peserta didik dapat menentukan padanan kata kerja dalam anggah-ungguh basa Bali.',
    indikatorSoal: 'Disajikan kutipan satua yang memuat kata "nepukin", peserta didik dapat menentukan bentuk alusnya dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Anggah-Ungguh Basa',
    tujuanPembelajaran: 'Peserta didik dapat memahami konteks penggunaan basa alus Bali.',
    indikatorSoal: 'Disajikan ilustrasi penggunaan basa alus, peserta didik dapat menentukan lawan bicara yang tepat untuk diajak berbahasa alus.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Kosakata & Tata Basa',
    tujuanPembelajaran: 'Peserta didik dapat menggunakan kruna panghubung (kata penghubung) dalam kalimat bahasa Bali.',
    indikatorSoal: 'Disajikan kalimat rumpang sebab-akibat, peserta didik dapat melengkapinya dengan kata penghubung yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Anggah-Ungguh Basa',
    tujuanPembelajaran: 'Peserta didik dapat menyusun kalimat bahasa Bali alus sesuai tata krama berbahasa.',
    indikatorSoal: 'Disajikan beberapa pilihan kalimat berbicara kepada guru, peserta didik dapat memilih kalimat berbahasa alus yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Anggah-Ungguh Basa',
    tujuanPembelajaran: 'Peserta didik dapat mengubah kalimat bahasa Bali andap menjadi bahasa Bali alus.',
    indikatorSoal: 'Disajikan kalimat bahasa Bali andap tentang aktivitas di sawah, peserta didik dapat menentukan ubahan bahasa alusnya yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Morfologi (Wangun Kruna)',
    tujuanPembelajaran: 'Peserta didik dapat mengidentifikasi kruna tiron (kata berimbuhan) dalam kalimat.',
    indikatorSoal: 'Disajikan empat kalimat bahasa Bali, peserta didik dapat mengidentifikasi kalimat yang memuat kruna tiron yang dimaksud.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Anggah-Ungguh Basa',
    tujuanPembelajaran: 'Peserta didik dapat menentukan penggunaan basa alus sesuai unggah-ungguh.',
    indikatorSoal: 'Disajikan situasi berbahasa alus, peserta didik dapat memilih sasaran lawan bicara yang patut dihormati (singgihang).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Morfologi (Wangun Kruna)',
    tujuanPembelajaran: 'Peserta didik dapat menghitung jumlah kruna tiron berakhiran (mapangiring) dalam suatu kalimat.',
    indikatorSoal: 'Disajikan sebuah kalimat bahasa Bali, peserta didik dapat menentukan jumlah kruna tiron mapangiring di dalamnya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Morfologi (Wangun Kruna)',
    tujuanPembelajaran: 'Peserta didik dapat membedakan kata berimbuhan pangiring -ang dengan kata dasar.',
    indikatorSoal: 'Disajikan empat kosakata bahasa Bali, peserta didik dapat memilih kata yang mengandung pangiring -ang.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Anggah-Ungguh Basa',
    tujuanPembelajaran: 'Peserta didik dapat memahami pengertian tingkatan bahasa dalam bahasa Bali.',
    indikatorSoal: 'Disajikan definisi tingkatan rasa bahasa dalam percakapan bahasa Bali, peserta didik dapat menyebutkan istilah yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Morfologi (Wangun Kruna)',
    tujuanPembelajaran: 'Peserta didik dapat mengidentifikasi kata yang mendapat awalan (pangater) dan akhiran (pangiring).',
    indikatorSoal: 'Disajikan kalimat tentang gotong royong di banjar, peserta didik dapat menentukan kata yang mendapat pangater dan pangiring.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Kosakata & Tata Basa',
    tujuanPembelajaran: 'Peserta didik dapat menentukan nama bilangan (kruna wilangan) khas dalam bahasa Bali.',
    indikatorSoal: 'Disajikan pasangan angka dan nama kruna wilangan Bali, peserta didik dapat memilih pasangan yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Sintaksis (Lengkara)',
    tujuanPembelajaran: 'Peserta didik dapat membedakan jenis-jenis kalimat (soroh lengkara) dalam bahasa Bali.',
    indikatorSoal: 'Disajikan sebuah kalimat larangan/perintah, peserta didik dapat mengklasifikasikannya sebagai lengkara patuduh.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Budaya & Budi Pekerti',
    tujuanPembelajaran: 'Peserta didik dapat menunjukkan sikap terpuji (parisolah becik) dalam kehidupan bermasyarakat dan di sekolah.',
    indikatorSoal: 'Disajikan ilustrasi siswa yang menjadi ketua kelas, peserta didik dapat menentukan sikap kepemimpinan yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Anggah-Ungguh Basa',
    tujuanPembelajaran: 'Peserta didik dapat menentukan bentuk kata alus terkait kegiatan belajar di sekolah.',
    indikatorSoal: 'Disajikan kalimat memuat kata "masekolah", peserta didik dapat menentukan bentuk raos alusnya dengan tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Anggah-Ungguh Basa',
    tujuanPembelajaran: 'Peserta didik dapat mengalihbahasakan kalimat andap sehari-hari ke dalam basa alus.',
    indikatorSoal: 'Disajikan kalimat "Meme meli jaja di peken", peserta didik dapat memilih padanan kalimat alusnya yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Anggah-Ungguh Basa',
    tujuanPembelajaran: 'Peserta didik dapat memilih kalimat yang sesuai dengan kaidah basa Bali.',
    indikatorSoal: 'Disajikan empat pilihan kalimat bahasa Bali, peserta didik dapat menentukan kalimat yang tepat sesuai kunci pembelajaran.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Budaya & Budi Pekerti',
    tujuanPembelajaran: 'Peserta didik dapat mengenal tokoh seniman Bali beserta daerah asalnya.',
    indikatorSoal: 'Disajikan empat nama tokoh Bali, peserta didik dapat mengidentifikasi tokoh seniman Bali yang berasal dari Klungkung.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Morfologi (Wangun Kruna)',
    tujuanPembelajaran: 'Peserta didik dapat menentukan kata dasar (kruna lingga) dari suatu kata berimbuhan.',
    indikatorSoal: 'Disajikan kalimat yang memuat kata "malajah", peserta didik dapat menentukan kruna lingganya.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Morfologi (Wangun Kruna)',
    tujuanPembelajaran: 'Peserta didik dapat menghitung banyaknya kruna tiron dalam sebuah kalimat.',
    indikatorSoal: 'Disajikan kalimat berbahasa Bali, peserta didik dapat menentukan jumlah kruna tiron yang terdapat pada kalimat tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Morfologi (Wangun Kruna)',
    tujuanPembelajaran: 'Peserta didik dapat mengenali kalimat yang memuat kata berawalan (pangater).',
    indikatorSoal: 'Disajikan empat kalimat bahasa Bali, peserta didik dapat menentukan kalimat yang memuat kata ber-pangater.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Kosakata & Tata Basa',
    tujuanPembelajaran: 'Peserta didik dapat menggunakan kata penggolong bilangan (kruna wilangan panyikut) secara tepat.',
    indikatorSoal: 'Disajikan empat frasa yang mengandung kata bilangan dan satuan benda, peserta didik dapat memilih pasangan yang benar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Anggah-Ungguh Basa',
    tujuanPembelajaran: 'Peserta didik dapat menentukan bentuk alus kosakata alam dalam bahasa Bali.',
    indikatorSoal: 'Disajikan kutipan satua yang memuat kata "alas", peserta didik dapat menentukan bentuk raos alusnya.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Sintaksis (Lengkara)',
    tujuanPembelajaran: 'Peserta didik dapat mengidentifikasi lengkara pamidarta (kalimat berita) dalam bahasa Bali.',
    indikatorSoal: 'Disajikan empat contoh kalimat berbagai jenis, peserta didik dapat memilih contoh lengkara pamidarta yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
};

export function getCorrectAnswerLabel(q: Question): string {
  if (q.type === 'pg' || q.type === 'pgk') {
    return Array.isArray(q.correctAnswer)
      ? q.correctAnswer.join(', ')
      : String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori' && q.statements) {
    return q.statements.map((s, idx) => `${idx + 1}:${s.correctAnswer === 'Benar' ? 'B' : 'S'}`).join(' ');
  }
  return String(q.correctAnswer || '-');
}

export function buildBlueprintSummary(questions: Question[]) {
  const blueprints: BlueprintItem[] = questions.map((q, idx) => {
    const meta = BLUEPRINT_DETAILS[q.id];
    const bentukSoal =
      q.type === 'pgk_kategori'
        ? 'PGK Kategori (Benar/Salah)'
        : q.type === 'pgk'
          ? 'Pilihan Ganda Kompleks'
          : 'Pilihan Ganda';
    return {
      noSoal: idx + 1,
      elemen: meta?.elemen || q.elemen || 'Kebahasaan',
      tujuanPembelajaran:
        meta?.tujuanPembelajaran ||
        `Peserta didik dapat menyelesaikan persoalan ${q.topic.toLowerCase()}.`,
      materiPokok: q.topic,
      indikatorSoal:
        meta?.indikatorSoal ||
        `Disajikan soal ${q.topic.toLowerCase()}, peserta didik dapat menentukan jawaban yang tepat.`,
      levelKognitif: meta?.levelKognitif || q.levelKognitif || 'L1',
      bentukSoal,
      kunciJawaban: getCorrectAnswerLabel(q),
      bobotSkor: meta?.bobotSkor || 1,
    };
  });

  const levels = ['L1', 'L2', 'L3'] as const;
  const levelDistribution = levels.map((level) => {
    const count = blueprints.filter((b) => b.levelKognitif === level).length;
    return {
      level,
      count,
      percentage: blueprints.length > 0 ? Math.round((count / blueprints.length) * 100) : 0,
    };
  });

  const types = ['pg', 'pgk', 'pgk_kategori'] as const;
  const typeDistribution = types.map((type) => {
    const count = questions.filter((q) => q.type === type).length;
    return {
      type,
      count,
      percentage: questions.length > 0 ? Math.round((count / questions.length) * 100) : 0,
    };
  });

  return {
    total: blueprints.length,
    blueprints,
    levelDistribution,
    typeDistribution,
  };
}
