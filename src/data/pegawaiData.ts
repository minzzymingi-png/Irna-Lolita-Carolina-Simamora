
export interface Pegawai {
  no: number;
  nip: string;
  name: string;
  jabatan: string;
  eselon: string;
  tmtJabatan: string;
  gol: string;
  lastKgb: string;
  masaKerja: string;
  salaryNow: string;
  nextKgb: string;
  salaryNext: string;
  birthPlace: string;
  birthDate: string;
  pensiun: string;
  gender: string;
  religion: string;
  phone: string;
  email: string;
  status: 'Selesai' | 'Dalam Proses' | 'Menunggu';
}

export const PEGAWAI_DATA: Pegawai[] = [
  { 
    no: 1, nip: "196706201993031001", name: "ENDANG LINTANG HARDIMAN, S.H., M.H.", 
    jabatan: "KEPALA KANTOR WILAYAH DITJENPAS KALTIM", eselon: "II.a", tmtJabatan: "11/13/2025",
    gol: "IV/c", lastKgb: "03/01/2025", masaKerja: "32", salaryNow: "5.866.400", 
    nextKgb: "03/01/2027", salaryNext: "PENSIUN", birthPlace: "PALEMBANG", birthDate: "20/06/1967",
    pensiun: "03/01/2027", gender: "L", religion: "Islam", phone: "08127855340", email: "elang201967@gmail.com",
    status: "Selesai"
  },
  { 
    no: 2, nip: "196510101991031001", name: "AH. ZUNAIDI, Bc.IP., S.Sos., M.M.", 
    jabatan: "PEMBIMBING KEMASYARAKATAN AHLI MADYA", eselon: "-", tmtJabatan: "12/2/2020",
    gol: "IV/c", lastKgb: "03/01/2025", masaKerja: "32", salaryNow: "5.866.400", 
    nextKgb: "-", salaryNext: "-", birthPlace: "KEDIRI", birthDate: "10/10/1965",
    pensiun: "11/01/2025", gender: "L", religion: "Islam", phone: "08164517098", email: "zunaidi.akip23@gmail.com",
    status: "Selesai"
  },
  { 
    no: 3, nip: "197008201996031001", name: "AGUS DWIRIJANTO, A.Md.IP., S.Sos., M.M.", 
    jabatan: "PEMBINA KEAMANAN PEMASYARAKATAN AHLI MADYA", eselon: "-", tmtJabatan: "9/29/2025",
    gol: "IV/b", lastKgb: "03/01/2026", masaKerja: "28", salaryNow: "5.289.800", 
    nextKgb: "03/01/2028", salaryNext: "5.456.400", birthPlace: "MAUMERE", birthDate: "20/08/1970",
    pensiun: "09/01/2030", gender: "L", religion: "Islam", phone: "08125815001", email: "agusdwirijant0@gmail.com",
    status: "Menunggu"
  },
  { 
    no: 4, nip: "198006032003122001", name: "YUNITA SYARIFAH RAHMAWATI, S.Psi., M.H.", 
    jabatan: "PEMBIMBING KEMASYARAKATAN AHLI MADYA", eselon: "-", tmtJabatan: "23/12/2020",
    gol: "IV/b", lastKgb: "12/01/2025", masaKerja: "22", salaryNow: "4.819.900", 
    nextKgb: "12/01/2027", salaryNext: "4.971.700", birthPlace: "JAKARTA", birthDate: "03/06/1980",
    pensiun: "07/01/2040", gender: "P", religion: "Islam", phone: "085393472703", email: "bimantara.ysr@gmail.com",
    status: "Selesai"
  },
  { 
    no: 5, nip: "197505241999021001", name: "HUZAIFAH MAKMUR HIDAYAH, A.Md.IP., S.H., M.Si", 
    jabatan: "KEPALA BIDANG PEMBIMBINGAN KEMASYARAKATAN", eselon: "III.a", tmtJabatan: "30/12/2024",
    gol: "IV/b", lastKgb: "02/01/2025", masaKerja: "24", salaryNow: "4.971.700", 
    nextKgb: "02/01/2027", salaryNext: "5.128.300", birthPlace: "LAMPUNG BARAT", birthDate: "24/05/1975",
    pensiun: "-", gender: "L", religion: "Islam", phone: "081397774475", email: "huzaifahmakmurhidayah@yahoo.com",
    status: "Selesai"
  },
  { 
    no: 6, nip: "197505142000032001", name: "ENDANG UTMIATI, A.Md.IP., S.H., M.M.", 
    jabatan: "PEMBINA KEAMANAN PEMASYARAKATAN AHLI MADYA", eselon: "-", tmtJabatan: "7/14/2023",
    gol: "IV/b", lastKgb: "03/01/2025", masaKerja: "21", salaryNow: "4.672.800", 
    nextKgb: "03/01/2027", salaryNext: "4.819.900", birthPlace: "KEDIRI", birthDate: "14/05/1975",
    pensiun: "-", gender: "P", religion: "Islam", phone: "081350890203", email: "utmiati1975@gmail.com",
    status: "Selesai"
  },
  { 
    no: 7, nip: "197203271992031003", name: "TAUFIQ HIDAYAT, Amd.IP, S.AP, M.A.", 
    jabatan: "KEPALA BIDANG PELAYANAN DAN PEMBINAAN", eselon: "III.a", tmtJabatan: "12/29/2025",
    gol: "IV/b", lastKgb: "03/01/2025", masaKerja: "28", salaryNow: "5.289.800", 
    nextKgb: "03/01/2027", salaryNext: "5.456.400", birthPlace: "LEBONG", birthDate: "21/05/1974",
    pensiun: "-", gender: "L", religion: "Islam", phone: "081366348348", email: "th3627492@gmail.com",
    status: "Selesai"
  },
  { 
    no: 8, nip: "196602131989031020", name: "SUHARUN, S.H.", 
    jabatan: "PEMBIMBING KEMASYARAKATAN AHLI MADYA", eselon: "-", tmtJabatan: "23/10/2023",
    gol: "IV/a", lastKgb: "10/01/2024", masaKerja: "28", salaryNow: "5.289.800", 
    nextKgb: "10/01/2026", salaryNext: "5.075.200", birthPlace: "MAGELANG", birthDate: "13/02/1966",
    pensiun: "03/01/2026", gender: "L", religion: "Islam", phone: "085250184697", email: "suharun08@gmail.com",
    status: "Selesai"
  },
  { 
    no: 9, nip: "197902232000121001", name: "MUHAMAD IRVAN MUAYAT, A.Md.IP., S.H., M.H.", 
    jabatan: "KEPALA BAGIAN TATA USAHA DAN UMUM", eselon: "III.a", tmtJabatan: "30/12/2024",
    gol: "IV/a", lastKgb: "04/01/2025", masaKerja: "20", salaryNow: "4.483.100", 
    nextKgb: "04/01/2027", salaryNext: "4.624.300", birthPlace: "BANDUNG", birthDate: "23/02/1979",
    pensiun: "-", gender: "L", religion: "Islam", phone: "085220207369", email: "irvhan305@gmail.com",
    status: "Selesai"
  },
  { 
    no: 10, nip: "198105152000121004", name: "DENY FAJARIYANTO, A.Md.IP., S.H., M.H.", 
    jabatan: "KEPALA BIDANG PERAWATAN, PENGAMANAN, DAN KEPATUHAN INTERNAL", eselon: "III.a", tmtJabatan: "30/12/2024",
    gol: "IV/a", lastKgb: "12/01/2025", masaKerja: "20", salaryNow: "4.483.100", 
    nextKgb: "12/01/2027", salaryNext: "4.624.300", birthPlace: "AMBARAWA", birthDate: "15/05/1981",
    pensiun: "-", gender: "L", religion: "Islam", phone: "081399472505", email: "denynew8@gmail.com",
    status: "Selesai"
  },
  { 
    no: 11, nip: "196710221991031001", name: "SAPTO NUGROHO, S.Sos", 
    jabatan: "PEMBINA KEAMANAN PEMASYARAKATAN AHLI MUDA", eselon: "-", tmtJabatan: "6/26/2025",
    gol: "III/d", lastKgb: "07/01/2023", masaKerja: "28", salaryNow: "4.869.200", 
    nextKgb: "07/01/2025", salaryNext: "5.022.500", birthPlace: "PURWOKERTO", birthDate: "22/10/1967",
    pensiun: "-", gender: "L", religion: "Islam", phone: "0812-5883-283", email: "sapto.nugroho1022@gmail.com",
    status: "Selesai"
  },
  { 
    no: 12, nip: "196802121991031003", name: "SRI BUDIATMO, SH", 
    jabatan: "PEMBINA KEAMANAN PEMASYARAKATAN AHLI MUDA", eselon: "-", tmtJabatan: "8/20/2025",
    gol: "III/d", lastKgb: "03/01/2024", masaKerja: "28", salaryNow: "4.869.200", 
    nextKgb: "03/01/2026", salaryNext: "5.022.500", birthPlace: "SAMARINDA", birthDate: "12/02/1968",
    pensiun: "03/01/2026", gender: "L", religion: "Islam", phone: "081318348106", email: "sribudiatmo@gmail.com",
    status: "Selesai"
  },
  { 
    no: 13, nip: "197211232001121001", name: "RAHMANSYAH, S.H", 
    jabatan: "PEMBIMBING KEMASYARAKATAN AHLI MUDA", eselon: "-", tmtJabatan: "6/26/2025",
    gol: "III/d", lastKgb: "12/01/2024", masaKerja: "18", salaryNow: "4.169.900", 
    nextKgb: "12/01/2026", salaryNext: "4.301.200", birthPlace: "SAMARINDA", birthDate: "23/11/1972",
    pensiun: "-", gender: "L", religion: "Islam", phone: "085246068567", email: "rachmansyah69@gmail.com",
    status: "Selesai"
  },
  { 
    no: 14, nip: "197208141998031002", name: "NORBEK, A.Md.IP, S.H.", 
    jabatan: "PEMBIMBING KEMASYARAKATAN AHLI MUDA", eselon: "-", tmtJabatan: "6/26/2025",
    gol: "III/d", lastKgb: "03/01/2026", masaKerja: "26", salaryNow: "4.720.500", 
    nextKgb: "03/01/2028", salaryNext: "4.869.200", birthPlace: "BANGUN", birthDate: "14/08/1972",
    pensiun: "-", gender: "L", religion: "Islam", phone: "085246896699", email: "norbek14081972@gmail.com",
    status: "Menunggu"
  },
  { 
    no: 15, nip: "197907102001121002", name: "SULAIMAN, S.H", 
    jabatan: "ANALIS PENGELOLAAN KEUANGAN APBN PERTAMA", eselon: "-", tmtJabatan: "10/01/2024",
    gol: "III/d", lastKgb: "12/01/2024", masaKerja: "18", salaryNow: "4.169.900", 
    nextKgb: "12/01/2026", salaryNext: "4.301.200", birthPlace: "SAMARINDA", birthDate: "10/07/1979",
    pensiun: "-", gender: "L", religion: "Islam", phone: "08125576796", email: "sulaiman.sh79@gmail.com",
    status: "Selesai"
  },
  { 
    no: 16, nip: "198208062006041001", name: "YUNUS MARTANTO, S.H.", 
    jabatan: "PEMBINA KEAMANAN PEMASYARAKATAN AHLI MUDA", eselon: "-", tmtJabatan: "6/26/2025",
    gol: "III/d", lastKgb: "04/01/2025", masaKerja: "14", salaryNow: "3.919.100", 
    nextKgb: "04/01/2027", salaryNext: "4.042.500", birthPlace: "SRAGEN", birthDate: "06/08/1982",
    pensiun: "-", gender: "L", religion: "Islam", phone: "085246363060", email: "yunusmartanto@gmail.com",
    status: "Selesai"
  },
  { 
    no: 17, nip: "198209142005011001", name: "BUDIMAN, S.E", 
    jabatan: "PEMBINA KEAMANAN PEMASYARAKATAN AHLI PERTAMA", eselon: "-", tmtJabatan: "8/20/2025",
    gol: "III/d", lastKgb: "01/01/2026", masaKerja: "16", salaryNow: "4.042.500", 
    nextKgb: "01/01/2028", salaryNext: "4.169.000", birthPlace: "SAMARINDA", birthDate: "14/09/1982",
    pensiun: "-", gender: "L", religion: "Islam", phone: "081347230640", email: "budimanagnie@ymail.com",
    status: "Menunggu"
  },
  { 
    no: 18, nip: "198004092005011001", name: "APRIAN NOOR, S.H.", 
    jabatan: "PENYUSUN LAPORAN DAN HASIL EVALUASI", eselon: "-", tmtJabatan: "08/01/2019",
    gol: "III/c", lastKgb: "01/01/2024", masaKerja: "14", salaryNow: "3.760.100", 
    nextKgb: "01/01/2026", salaryNext: "3.878.500", birthPlace: "SAMARINDA", birthDate: "09/04/1980",
    pensiun: "-", gender: "L", religion: "Islam", phone: "081333839911", email: "apriansaya@gmail.com",
    status: "Selesai"
  },
  { 
    no: 19, nip: "199202272010121001", name: "YOGI SATRIA NUGRAHA, S.H., M.Si", 
    jabatan: "PENGOLAH BAHAN PENYUSUNAN RENCANA PROGRAM DAN ANGGARAN", eselon: "-", tmtJabatan: "27/11/2018",
    gol: "III/c", lastKgb: "12/01/2025", masaKerja: "10", salaryNow: "3.533.900", 
    nextKgb: "12/01/2027", salaryNext: "3.645.200", birthPlace: "SAMARINDA", birthDate: "27/02/1992",
    pensiun: "-", gender: "L", religion: "Islam", phone: "081258079200", email: "yogithedarkknight@gmail.com",
    status: "Selesai"
  },
  { 
    no: 25, nip: "199401032012121001", name: "RIYOS WAHYUDI, S.H., M.H.", 
    jabatan: "BENDAHARA", eselon: "-", tmtJabatan: "03/01/2021",
    gol: "III/b", lastKgb: "12/01/2025", masaKerja: "8", salaryNow: "3.287.000", 
    nextKgb: "12/01/2027", salaryNext: "3.390.500", birthPlace: "SAMARINDA", birthDate: "03/01/1994",
    pensiun: "-", gender: "L", religion: "Islam", phone: "082277662294", email: "Riyosw94@gmail.com",
    status: "Selesai"
  },
  { 
    no: 26, nip: "198704202009121007", name: "DWI DARMOKO, S.E", 
    jabatan: "PENYUSUN LAPORAN DAN HASIL EVALUASI", eselon: "-", tmtJabatan: "03/01/2025",
    gol: "III/b", lastKgb: "12/01/2024", masaKerja: "10", salaryNow: "3.390.500", 
    nextKgb: "12/01/2026", salaryNext: "3.497.300", birthPlace: "SAMARINDA", birthDate: "20/04/1987",
    pensiun: "-", gender: "L", religion: "Islam", phone: "085248560768", email: "darmoko.dwi20@gmail.com",
    status: "Selesai"
  },
  { 
    no: 27, nip: "200002212023012001", name: "HESTIN FEBBIA ANDRIANI, S.Tr.Pas", 
    jabatan: "PEMBINA KEAMANAN PEMASYARAKATAN PERTAMA", eselon: "-", tmtJabatan: "02/27/2024",
    gol: "III/b", lastKgb: "01/01/2025", masaKerja: "2", salaryNow: "2.995.000", 
    nextKgb: "01/01/2027", salaryNext: "3.089.300", birthPlace: "JOMBANG", birthDate: "21/02/2000",
    pensiun: "-", gender: "P", religion: "Islam", phone: "082254511261", email: "hestinfebbiaa@gmail.com",
    status: "Selesai"
  },
  { 
    no: 28, nip: "197908182007031002", name: "AGUS PURWOKO", 
    jabatan: "PENGADMINISTRASI UMUM", eselon: "-", tmtJabatan: "08/21/2025",
    gol: "III/a", lastKgb: "06/01/2026", masaKerja: "14", salaryNow: "3.461.100", 
    nextKgb: "06/01/2028", salaryNext: "3.570.100", birthPlace: "BANTUL", birthDate: "18/08/1979",
    pensiun: "-", gender: "L", religion: "Islam", phone: "082154251112", email: "aguspurwoko42@yahoo.co.id",
    status: "Menunggu"
  },
  { 
    no: 29, nip: "199205092012121001", name: "ZEINS SAPUTRA SAGALA, S.A.P", 
    jabatan: "PENGOLAH BAHAN LAPORAN DAN EVALUASI", eselon: "-", tmtJabatan: "01/10/2022",
    gol: "III/a", lastKgb: "12/01/2025", masaKerja: "8", salaryNow: "3.153.600", 
    nextKgb: "12/01/2027", salaryNext: "3.252.900", birthPlace: "BONTANG", birthDate: "09/05/1992",
    pensiun: "-", gender: "L", religion: "Protestan", phone: "081347663568", email: "zeins09estetika@gmail.com",
    status: "Selesai"
  },
  { 
    no: 30, nip: "199412212017122002", name: "TIRANI TAHIR, S.Si", 
    jabatan: "PENYIAP BAHAN LAPORAN DAN EVALUASI", eselon: "-", tmtJabatan: "03/15/2021",
    gol: "III/a", lastKgb: "12/01/2024", masaKerja: "2", salaryNow: "2.873.500", 
    nextKgb: "12/01/2026", salaryNext: "2.964.000", birthPlace: "SAMARINDA", birthDate: "21/12/1994",
    pensiun: "-", gender: "P", religion: "Islam", phone: "082158484946", email: "tirani.tahir@gmail.com",
    status: "Selesai"
  },
  { 
    no: 37, nip: "198409032008011001", name: "DEDY SUPIANDA", 
    jabatan: "PENGADMINISTRASI UMUM", eselon: "-", tmtJabatan: "04/01/2024",
    gol: "II/d", lastKgb: "01/01/2025", masaKerja: "17", salaryNow: "3.219.200", 
    nextKgb: "01/01/2027", salaryNext: "3.320.600", birthPlace: "SAMARINDA", birthDate: "03/09/1984",
    pensiun: "-", gender: "L", religion: "Islam", phone: "081253270586", email: "desupianda03@gmail.com",
    status: "Selesai"
  },
  { 
    no: 40, nip: "199206242017121003", name: "RIZQI ZULKARNAIN", 
    jabatan: "PENGHUBUNG ADMINISTRASI KEPEGAWAIAN", eselon: "-", tmtJabatan: "03/01/2025",
    gol: "II/c", lastKgb: "12/01/2024", masaKerja: "7", salaryNow: "2.645.000", 
    nextKgb: "12/01/2026", salaryNext: "2.728.300", birthPlace: "SAMARINDA", birthDate: "24/06/1992",
    pensiun: "-", gender: "L", religion: "Islam", phone: "081255558525", email: "rizqizulkarnaindm99@gmail.com",
    status: "Selesai"
  },
  { 
    no: 51, nip: "199604162022031004", name: "MUHAMMAD AULIA AKBAR", 
    jabatan: "PENGHIMPUN BERITA", eselon: "-", tmtJabatan: "12/01/2026",
    gol: "II/b", lastKgb: "03/01/2025", masaKerja: "3", salaryNow: "2.385.000", 
    nextKgb: "03/01/2027", salaryNext: "2.460.100", birthPlace: "SAMARINDA", birthDate: "16/04/1996",
    pensiun: "-", gender: "L", religion: "Islam", phone: "082350014003", email: "muhammadauliaakbar6@gmail.com",
    status: "Selesai"
  },
  { 
    no: 55, nip: "199807072025062011", name: "ELIZABETH LUMBAN GAOL", 
    jabatan: "DOKTER GIGI AHLI PERTAMA", eselon: "-", tmtJabatan: "06/02/2025",
    gol: "III/b", lastKgb: "06/01/2025", masaKerja: "0", salaryNow: "2.322.880", 
    nextKgb: "06/01/2027", salaryNext: "2.995.000", birthPlace: "TOBA", birthDate: "07/07/1998",
    pensiun: "-", gender: "P", religion: "Islam", phone: "082276967133", email: "elizabethryujin@gmail.com",
    status: "Selesai"
  },
  { 
    no: 60, nip: "200001212025061006", name: "AJI SATRIO WINASIS", 
    jabatan: "ANALIS HUKUM AHLI PERTAMA", eselon: "-", tmtJabatan: "06/02/2025",
    gol: "III/a", lastKgb: "06/01/2025", masaKerja: "0", salaryNow: "2.228.560", 
    nextKgb: "06/01/2027", salaryNext: "2.873.500", birthPlace: "BANJARNEGARA", birthDate: "21/01/2000",
    pensiun: "-", gender: "L", religion: "Islam", phone: "085842462605", email: "ajisatriowinasis21@gmail.com",
    status: "Selesai"
  },
  { 
    no: 68, nip: "199603092020121001", name: "FRANSISKUS DIAN ANDREW, S.A.K", 
    jabatan: "PENGELOLA PENGADAAN BARANG DAN JASA AHLI PERTAMA", eselon: "-", tmtJabatan: "29/12/2020",
    gol: "III/a", lastKgb: "12/01/2025", masaKerja: "4", salaryNow: "2.964.000", 
    nextKgb: "12/01/2027", salaryNext: "3.057.300", birthPlace: "BALIKPAPAN", birthDate: "09/03/1996",
    pensiun: "-", gender: "L", religion: "Katholik", phone: "082149486693", email: "dian.andrew0903@gmail.com",
    status: "Selesai"
  },
  { 
    no: 74, nip: "198402222003122001", name: "SITI ARBAYAH, S.H", 
    jabatan: "PENGELOLA KEPEGAWAIAN", eselon: "-", tmtJabatan: "10/04/2017",
    gol: "III/d", lastKgb: "10/01/2018", masaKerja: "-", salaryNow: "-", 
    nextKgb: "-", salaryNext: "-", birthPlace: "Samarinda", birthDate: "22/02/1984",
    pensiun: "-", gender: "P", religion: "Islam", phone: "85750006780", email: "sitiarbayah22@gmail.com",
    status: "Selesai"
  },
  { 
    no: 81, nip: "200006132022031003", name: "IBNU SAHID", 
    jabatan: "OPERATOR KOMPUTER", eselon: "-", tmtJabatan: "08/01/2024",
    gol: "II/a", lastKgb: "03/01/2023", masaKerja: "-", salaryNow: "-", 
    nextKgb: "-", salaryNext: "-", birthPlace: "Samarinda", birthDate: "13/06/2000",
    pensiun: "-", gender: "L", religion: "Islam", phone: "89654015001", email: "ibnusahid777@gmail.com",
    status: "Selesai"
  }
];
