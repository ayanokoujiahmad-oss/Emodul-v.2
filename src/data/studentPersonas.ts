// ──────────────────────────────────────────────────────────
// SiberCerdas – Student Personas & Simulated Answer Dataset
// ──────────────────────────────────────────────────────────
// Berisi data persona spesifik untuk 21 siswa simulasi Kelas 5.
// Mengakomodasi kosa kata lokal: "mamak", "hape", "leptop", typo anak SD, dan jawaban pendek.
// ──────────────────────────────────────────────────────────

export interface StudentConfig {
  username: string;
  name: string;
  gender: 'L' | 'P';
  maxTopic: number;
  isDraftLast: boolean;
  skipAll?: boolean;
  style: string;
}

export const STUDENTS_CONFIG: StudentConfig[] = [
  { username: 'anindita.zahra', name: 'Anindita Zahra', gender: 'P', maxTopic: 7, isDraftLast: true, style: 'diligent' },
  { username: 'nayyara', name: 'Nayyara Anggun Zhafira', gender: 'P', maxTopic: 0, isDraftLast: false, skipAll: true, style: 'real' },
  { username: 'adelia', name: 'Adelia Azzahra', gender: 'P', maxTopic: 7, isDraftLast: true, style: 'mild_typo_mamak' },
  { username: 'nadhira', name: 'Nadhira Orlin', gender: 'P', maxTopic: 7, isDraftLast: true, style: 'short_answers' },
  { username: 'dafa', name: 'Dafa Zen Nofersa', gender: 'L', maxTopic: 6, isDraftLast: true, style: 'gamer_slang' },
  { username: 'kaysha', name: 'Kaysha Putri Ardani', gender: 'P', maxTopic: 6, isDraftLast: false, style: 'expressive' },
  { username: 'alikanaylaputri', name: 'Alikanaylaputri', gender: 'P', maxTopic: 0, isDraftLast: false, skipAll: true, style: 'real' },
  { username: 'james', name: 'James Alexsander', gender: 'L', maxTopic: 3, isDraftLast: false, style: 'ultra_short' },
  { username: 'mahirah', name: 'Mahirah Qurrotaayyun', gender: 'P', maxTopic: 7, isDraftLast: false, style: 'analytical' },
  { username: 'alfaris', name: 'Alfaris', gender: 'L', maxTopic: 5, isDraftLast: false, style: 'heavy_typo' },
  { username: 'jesslyn', name: 'Jesslyn Revita Sintara', gender: 'P', maxTopic: 4, isDraftLast: false, style: 'cautious' },
  { username: 'kinara', name: 'Kinara Azzalea Afsheen', gender: 'P', maxTopic: 6, isDraftLast: false, style: 'polite_mamak' },
  { username: 'andaluzia', name: 'Andaluzia', gender: 'P', maxTopic: 6, isDraftLast: false, style: 'structured_leptop' },
  { username: 'malik', name: 'Malik Al Rasit', gender: 'L', maxTopic: 7, isDraftLast: true, style: 'jambi_slang' },
  { username: 'arjuna', name: 'M ArJuna D', gender: 'L', maxTopic: 2, isDraftLast: true, style: 'short_typo_mamak' },
  { username: 'algazali', name: 'Algazali', gender: 'L', maxTopic: 0, isDraftLast: false, skipAll: true, style: 'real' },
  { username: 'weni', name: 'Weni Zahra', gender: 'P', maxTopic: 7, isDraftLast: true, style: 'obedient_mamak' },
  { username: 'ola', name: 'Ola Aprilia Cahya', gender: 'P', maxTopic: 0, isDraftLast: false, skipAll: true, style: 'real' },
  { username: 'farzan', name: 'Farzan Said Kadry', gender: 'L', maxTopic: 6, isDraftLast: false, style: 'tech_leptop' },
  { username: 'felix', name: 'Felix agustinus', gender: 'L', maxTopic: 2, isDraftLast: true, style: 'typo_flips' },
  { username: 'keysa', name: 'Keysa Zea Ramadhani', gender: 'P', maxTopic: 7, isDraftLast: false, style: 'creative_mamak' },
  { username: 'diego', name: 'Diego', gender: 'L', maxTopic: 1, isDraftLast: false, style: 'ultra_short' },
  { username: 'fatir', name: 'Fatir Hanan Pradana', gender: 'L', maxTopic: 4, isDraftLast: false, style: 'rushed_typo_leptop' },
  { username: 'luqman', name: 'Luqman', gender: 'L', maxTopic: 6, isDraftLast: true, style: 'calm_leptop' },
  { username: 'derlin', name: 'Derlin Sihotang', gender: 'L', maxTopic: 1, isDraftLast: true, style: 'shy_short_hp' },
];

const BASE_SIGNATURE = 'data:image/png;base64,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';

export function getTopic1Answers(student: StudentConfig) {
  const { username, name } = student;
  
  const answersMap: Record<string, any> = {
    'anindita.zahra': {
      act1: {
        r1: ['Laptop rumah', 'Mengerjakan tugas presentasi Canva dengan mama', 'Bisa belajar mengetik dan membuat gambar yang bagus untuk tugas sekolah'],
        r2: ['Ponsel / HP pintar', 'Mencari artikel materi IPA di Google', 'Mempermudah mencari informasi tugas tanpa harus ke perpustakaan'],
        r3: ['Chromebook sekolah', 'Membaca modul digital SiberCerdas', 'Bisa belajar mandiri bersama bimbingan bapak ibu guru'],
      },
      act2: {
        sit1: ['Tertinggal pelajaran sekolah', 'Mematikan laptop dan fokus mendengarkan penjelasan guru di kelas'],
        sit2: ['Pencurian data dan tautan phising', 'Menutup tab dan langsung melaporkan tautan mencurigakan kepada orang tua'],
        sit3: ['Menyakiti perasaan teman lain', 'Mengingatkan teman agar tidak berkomentar buruk di grup kelas'],
        sit4: ['Penyalahgunaan data pribadi keluarga', 'Menolak mengisi formulir dan segera menutup jendela browser'],
        sit5: ['Mata perih dan leher pegal', 'Menerapkan rumus 20-20-20 serta membatasi waktu layar maksimal 2 jam'],
      },
      q1: 'Raka asyik bermain game di perangkat digital sehingga mengabaikan perintah guru.',
      q2: 'Karena Raka sangat tertarik dengan permainan baru dan lupa waktu saat jam belajar.',
      q3: 'Agar kita tidak tertinggal materi pembelajaran dan suasana kelas tetap tertib kondusif.',
      card: {
        untuk: 'Belajar online, mencari materi tugas sekolah, dan berdiskusi sopan.',
        tidakAkan: 'Membuka game saat jam pelajaran dan membagikan informasi pribadi.',
      }
    },
    'adelia': {
      act1: {
        r1: ['Hape mamak', 'Nonton video tutorial menggambar kartun', 'Bisa belajar gambar samo mewarnai pas jam istirahat'],
        r2: ['Chromebock di kelas', 'Ngetik tugas rangkuman sama kawan', 'Biar tugas kelompok cepet selesai'],
        r3: ['Hape', 'Telponan samo nenek di desa', 'Bisa nanya kabar keluarga jauh'],
      },
      act2: {
        sit1: ['Kena marah guru dan ketinggalan catatan', 'Langsung tutup gamenya terus perhatikan ibu guru'],
        sit2: ['Hape kena virus dan data mamak dicuri', 'Abaikan linknya terus kasih tau mamak'],
        sit3: ['Kawan jadi nangis dan sakit hati', 'Bela kawannya dan larang yang ngejek'],
        sit4: ['Orang jahat tau alamat rumah kito', 'Jangan pernah ketik nomor hape atau alamat'],
        sit5: ['Mata merah berair samo pusing', 'Istirahatkan mata liat pohon hijau di luar'],
      },
      q1: 'Raka sibuk maen game di laptop pas bu guru nerangin pelajaran.',
      q2: 'Krenaa dio penasaran nian samo game baru yg diceritain kawannyo.',
      q3: 'Biar kito paham pelajaran dan dak dimarah mamak pas nilai ulangan keluar.',
      card: {
        untuk: 'Ngerjain tugas sekolah samo nonton video yg bermanfaat.',
        tidakAkan: 'Buka link aneh-aneh dan maen game pas jam belajar.',
      }
    },
    'nadhira': {
      act1: {
        r1: ['Hape mamak', 'Nonton video edukasi', 'Bisa paham tugas'],
        r2: ['Leptop', 'Belajar ngetik', 'Tugas sekolah beres'],
        r3: ['Hape', 'Cari gambar tugas', 'Dapat bahan kliping'],
      },
      act2: {
        sit1: ['Ketinggalan materi', 'Tutup game langsung'],
        sit2: ['Hape rusak virus', 'Hapus pesannya'],
        sit3: ['Teman sedih', 'Tegur temannya'],
        sit4: ['Data dicuri', 'Jangan diisi'],
        sit5: ['Mata sakit', 'Istirahat 20 detik'],
      },
      q1: 'Raka main game pas belajar.',
      q2: 'Penasaran game baru.',
      q3: 'Biar paham materi guru.',
      card: {
        untuk: 'Belajar dan baca modul.',
        tidakAkan: 'Main game waktu belajar.',
      }
    },
    'dafa': {
      act1: {
        r1: ['Hape samo leptop', 'Mabar FF samo nonton yutub gaming', 'Bisa mabar samo kawan tapi kagek dimarah mamak kalo lamo nian'],
        r2: ['Chromebock sekolah', 'Buka materi siber cerdas', 'Biar tau bahayo virus di internet'],
        r3: ['Hape mamak', 'Kirim foto tugas ke grup WA kelas', 'Tugas kito langsung dapet nilai dari pak guru'],
      },
      act2: {
        sit1: ['Bisa dihukum guru dak boleh ikutan jam istirahat', 'Fokus dengerin pak guru, gamenyo ditutup bae'],
        sit2: ['Akun game dihack wong dan leptop keno virus', 'Jangan diklik, itu link jebakan penipuan diamond'],
        sit3: ['Bikin kawan emosi dan ribut di kelas', 'Ku lapor ke ketua kelas samo wali kelas'],
        sit4: ['Kagek data kito disalahgunoan orang jahat', 'Tolak mentah-mentah jangan kasih nomor hape mamak'],
        sit5: ['Mata sepet dan leher pegel nian', 'Terapin istirahat 20-20-20, cuci muko dulu'],
      },
      q1: 'Raka dak dengerin arahan guru nak maen game.',
      q2: 'Karan dio penasaran nian nengok game baru di leptop.',
      q3: 'Biar dak ketinggalan pelajaran dan tertib di dalem kelas.',
      card: {
        untuk: 'Belajar daring, ngerjain tugas, cari tips coding.',
        tidakAkan: 'Mabar game waktu belajar dan bagi-bagi sandi.',
      }
    },
    'kaysha': {
      act1: {
        r1: ['Hape', 'Bikin desain poster canva bareng teman', 'Bisa asah kreativitas menggambar digital'],
        r2: ['Laptop', 'Mencari lagu anak dan latihan menari', 'Bisa latihan pentas seni sekolah'],
        r3: ['Chromebook', 'Mengerjakan kuis interaktif', 'Belajarnya jadi seru banget!'],
      },
      act2: {
        sit1: ['Terganggu belajarnya dan ketinggalan tugas penting', 'Segera simpan gamenya dan dengarkan ibu guru'],
        sit2: ['Bahaya virus malware merusak hape kita!', 'Jangan pernah tergiur hadiah palsu di internet'],
        sit3: ['Kasian nian perasaan temannya jadi sedih banget!', 'Menghibur teman dan bilang jangan pedulikan ejekan'],
        sit4: ['Pencurian identitas anak sekolah', 'Langsung tutup websitenya jangan sampai tertipu'],
        sit5: ['Mata minus bertambah dan badan pegal', 'Terapkan rumus 20 menit istirahat melihat kejauhan'],
      },
      q1: 'Raka malah membuka game sendiri saat guru sedang mengajar.',
      q2: 'Karena tergoda ingin mencoba game baru di depan laptop.',
      q3: 'Supaya kelas tertib dan semua anak bisa menyimak pelajaran.',
      card: {
        untuk: 'Membuat karya kreatif dan belajar bersama.',
        tidakAkan: 'Menulis kata-kata jahat dan membuka web sembarangan.',
      }
    },
    'james': {
      act1: {
        r1: ['Hape', 'Main game', 'Hiburan'],
        r2: ['Laptop', 'Ngetik tugas', 'Cepat selesai'],
        r3: ['Chromebook', 'Buka web sekolah', 'Belajar'],
      },
      act2: {
        sit1: ['Kena tegur', 'Matikan game'],
        sit2: ['Virus', 'Tutup link'],
        sit3: ['Sakit hati', 'Jangan ngejek'],
        sit4: ['Data hilang', 'Jangan kasih'],
        sit5: ['Mata perih', 'Istirahat'],
      },
      q1: 'Raka main game.',
      q2: 'Penasaran.',
      q3: 'Biar tertib.',
      card: {
        untuk: 'Belajar dan baca tugas.',
        tidakAkan: 'Main game di jam sekolah.',
      }
    },
    'mahirah': {
      act1: {
        r1: ['Laptop', 'Menulis artikel tugas Bahasa Indonesia', 'Melatih kemampuan literasi dan mengetik dengan sepuluh jari'],
        r2: ['Ponsel cerdas', 'Mendengarkan rekaman murottal dan kajian', 'Meningkatkan hafalan dan ketenangan hati'],
        r3: ['Chromebook', 'Mengakses platform SiberCerdas', 'Memahami etika dan keamanan data di ruang digital'],
      },
      act2: {
        sit1: ['Kehilangan fokus esensial saat proses belajar mengajar', 'Mematikan aplikasi sekunder dan memusatkan perhatian pada guru'],
        sit2: ['Ancaman phising serta kebocoran data sensitif', 'Tidak mengklik tautan apapun dan melaporkan ke guru atau orang tua'],
        sit3: ['Memicu perselisihan dan merusak psikologis korban', 'Memberi dukungan moral kepada korban dan menegur pelaku secara santun'],
        sit4: ['Eksploitasi data pribadi oleh pihak ketiga tidak berizin', 'Menolak permintaan data dan memeriksa reputasi situs web'],
        sit5: ['Kelelahan mata digital (computer vision syndrome)', 'Disiplin istirahat 20 detik tiap 20 menit menatap layar'],
      },
      q1: 'Raka mengabaikan instruksi guru karena tergiur memainkan permainan di komputernya.',
      q2: 'Rasa ingin tahu yang berlebihan terhadap permainan baru tanpa mempertimbangkan waktu dan tempat.',
      q3: 'Agar proses transfer ilmu berjalan efektif dan membentuk karakter disiplin peserta didik.',
      card: {
        untuk: 'Menuntut ilmu pengetahuan, berkarya positif, dan literasi digital.',
        tidakAkan: 'Menyebarkan informasi tanpa verifikasi dan melanggar aturan kelas.',
      }
    },
    'alfaris': {
      act1: {
        r1: ['lpetop', 'maen game roblox sm kawan', 'bisa mabar tp tkt krena klu lma dmarah'],
        r2: ['hpe', 'nntn yutub cr cr bkin robot', 'dpt ide tgs prakarya'],
        r3: ['chromebock', 'bljr modul siber crdas', 'tgs d kls cpt slesai'],
      },
      act2: {
        sit1: ['ktingglan pljrn d kls', 'lngsung ttp gameny denger bu guru'],
        sit2: ['hpe keno vrus bsa rsk', 'jgn dklik hps bae linkny'],
        sit3: ['kwn nangis d grup', 'tegur pelakuny jgn bgtu'],
        sit4: ['data kito dcuri org jht', 'jgn ksi no hape sm sandi'],
        sit5: ['mto perih bdn pgel', 'liat k luar jndela 20 dtk'],
      },
      q1: 'raka mlh maen game pas pljrn bkn denger bu guru.',
      q2: 'krena dio pnasarn nian sm game br d lpetop.',
      q3: 'biar dak ktingglan pljrn sm nilainyo bgus.',
      card: {
        untuk: 'bljr online sm bkin tugas.',
        tidakAkan: 'maen game pas kls sm bgi sandi k org.',
      }
    },
  };

  const studentData = answersMap[username] || answersMap['dafa'];

  return {
    'activity-1': {
      row_1_perangkat: studentData.act1.r1[0],
      row_1_aktivitas: studentData.act1.r1[1],
      row_1_manfaat: studentData.act1.r1[2],
      row_2_perangkat: studentData.act1.r2[0],
      row_2_aktivitas: studentData.act1.r2[1],
      row_2_manfaat: studentData.act1.r2[2],
      row_3_perangkat: studentData.act1.r3[0],
      row_3_aktivitas: studentData.act1.r3[1],
      row_3_manfaat: studentData.act1.r3[2],
    },
    'activity-2': {
      sit1_risiko: studentData.act2.sit1[0],
      sit1_tindakan: studentData.act2.sit1[1],
      sit2_risiko: studentData.act2.sit2[0],
      sit2_tindakan: studentData.act2.sit2[1],
      sit3_risiko: studentData.act2.sit3[0],
      sit3_tindakan: studentData.act2.sit3[1],
      sit4_risiko: studentData.act2.sit4[0],
      sit4_tindakan: studentData.act2.sit4[1],
      sit5_risiko: studentData.act2.sit5[0],
      sit5_tindakan: studentData.act2.sit5[1],
    },
    'activity-3': {
      'q-1': 'CERDAS', 'q-2': 'SOPAN', 'q-3': 'MANFAAT', 'q-4': 'HAK', 'q-5': 'DIGITAL',
      'q-6': 'GAWAI', 'q-7': 'JAWAB', 'q-8': 'BIJAK', 'q-9': 'INTERNET', 'q-10': 'RISIKO',
      isTtsChecked: true,
    },
    'pemahaman_digital': `Sangat memahami materi perangkat digital dan tanggung jawab siber.`,
    'pertanyaan_refleksi': `Refleksi dari ${name}: Harus bijak menggunakan perangkat digital.`,
    'agreement-card': {
      untuk: studentData.card.untuk,
      tidakAkan: studentData.card.tidakAkan,
      nama: name,
      signature: BASE_SIGNATURE,
      isSaved: true,
    },
    'q-1': studentData.q1,
    'q-2': studentData.q2,
    'q-3': studentData.q3,
  };
}
