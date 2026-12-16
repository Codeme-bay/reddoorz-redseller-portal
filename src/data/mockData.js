export const MOCK_DATA = {
  bookingContext: {
    bookingId: '.........',
    guestNameMasked: '.........',
    propertyName: '.........',
    checkInDateRange: '......... - .........',
    roomType: '.........',
    resellerPartner: 'Mitra Resmi RedSeller',
    linkDomain: 'corporate.reddoorz.com',
    totalAmountFormatted: 'Rp .........',
  },
  antiPhishingRules: [
    {
      id: 'rule-domain',
      title: 'Selalu Periksa Alamat Tautan (URL)',
      description:
        'Pastikan alamat situs diawali ikon gembok (https://) dan menggunakan domain resmi reddoorz.com, corporate.reddoorz.com, atau redseller.id.',
      safeExample: 'https://corporate.reddoorz.com/id-id/external/payments?...',
      fakeExample: 'http://reddoorz-promo-bayar.xyz/link',
    },
    {
      id: 'rule-account',
      title: 'Tolak Transfer ke Rekening Pribadi',
      description:
        'Pembayaran resmi RedDoorz hanya diproses melalui sistem Payment Gateway otomatis (Virtual Account perusahaan atau QRIS resmi), bukan transfer ke rekening atas nama perorangan.',
      safeExample: 'VA / QRIS a.n. RedDoorz Indonesia',
      fakeExample: 'Transfer Bank a.n. Pribadi',
    },
    {
      id: 'rule-otp',
      title: 'Jangan Pernah Bagikan Kode OTP & PIN',
      description:
        'Tim RedDoorz maupun mitra reseller tidak pernah meminta kode OTP SMS/WhatsApp, PIN aplikasi keuangan, atau kata sandi akun Anda dalam kondisi apa pun.',
      safeExample: 'Input OTP hanya di aplikasi bank/pembayaran Anda',
      fakeExample: 'Admin/Reseller meminta kode OTP via chat',
    },
  ],
  weekendAdvisory: {
    title: 'Informasi Kenyamanan Check-in (Weekend & High Season)',
    message:
      'Demi kenyamanan saat proses check-in, kami menginformasikan bahwa pemesanan khusus weekend atau high season lebih baik dilakukan dengan metode transfer, terutama jika check-in di atas jam 3 sore untuk menghindari pembatalan secara otomatis dari pihak unit / penginapan.',
  },
  paymentEcosystem: {
    qris: {
      label: 'QRIS',
      subtitle: 'QR Code Indonesia Standard (mendukung M-Banking & dompet digital)',
      providers: [
        { name: 'QRIS', logo: '/logos/qris.png' },
      ],
      steps: [
        'Klik tombol pembayaran resmi yang tersedia di bagian bawah halaman ini.',
        'Pilih metode pembayaran QRIS.',
        'Tekan Confirm untuk menampilkan kode QR resmi RedDoorz.',
        'Selesaikan pembayaran melalui aplikasi M-Banking atau dompet digital Anda.',
      ],
    },
    store: {
      label: 'Pay at Store',
      subtitle: 'Bayar tunai di kasir gerai minimarket terdekat',
      providers: [
        { name: 'Alfamart', logo: '/logos/alfamart.png' },
        { name: 'Indomaret', logo: '/logos/indomaret.png' },
      ],
      steps: [
        'Klik tombol pembayaran resmi yang tersedia di bagian bawah halaman ini.',
        'Pilih metode pembayaran Pay at Store (Alfamart atau Indomaret).',
        'Tekan Konfirm untuk mendapatkan kode pembayaran.',
        'Sampaikan kode pembayaran kepada kasir gerai pilihan Anda.',
        'Kode booking akan dikirim ke email terdaftar atau SMS payment.',
        'Selesaikan pembayaran maksimal dalam 2 jam.',
      ],
    },
    paylater: {
      label: 'Paket Angsuran',
      subtitle: 'Cicilan atau bayar nanti melalui Kredivo',
      providers: [
        { name: 'Kredivo', logo: '/logos/kredivo.png' },
      ],
      steps: [
        'Klik tombol pembayaran resmi yang tersedia di bagian bawah halaman ini.',
        'Pilih metode pembayaran Paket Angsuran (Kredivo).',
        'Pilih tenor cicilan yang Anda inginkan.',
        'Masukkan kode OTP yang dikirimkan ke nomor terdaftar.',
        'Periksa detail booking dan konfirmasi pengiriman ke email Anda.',
      ],
    },
    bank: {
      label: 'Bank / ATM Transfer',
      subtitle: 'Transfer otomatis ke nomor Virtual Account resmi RedDoorz',
      providers: [
        { name: 'BCA', logo: '/logos/bca.png' },
        { name: 'Mandiri', logo: '/logos/mandiri.png' },
        { name: 'BRI', logo: '/logos/bri.png' },
        { name: 'BNI', logo: '/logos/bni.png' },
        { name: 'Maybank', logo: '/logos/maybank.png' },
        { name: 'BSI', logo: '/logos/bsi.svg' },
        { name: 'Bank Neo', logo: '/logos/bank-neo.png' },
      ],
      steps: [
        'Klik tombol pembayaran resmi yang tersedia di bagian bawah halaman ini.',
        'Pilih metode pembayaran Bank / ATM Transfer.',
        'Tekan Konfirm untuk melanjutkan.',
        'Anda akan mendapatkan nomor rekening resmi atas nama RedDoorz.',
        'Selesaikan transfer sesuai instruksi bank masing-masing.',
        'Kamar akan otomatis terkonfirmasi setelah pembayaran berhasil.',
      ],
    },
    cc: {
      label: 'Kartu Kredit / Debit',
      subtitle: 'Kartu Kredit atau Debit berlogo VISA atau MasterCard',
      providers: [
        { name: 'VISA', logo: '/logos/visa.png' },
        { name: 'MasterCard', logo: '/logos/mastercard.png' },
      ],
      steps: [
        'Klik tombol pembayaran resmi yang tersedia di bagian bawah halaman ini.',
        'Pilih metode pembayaran Kartu Kredit / Debit.',
        'Isi detail nomor kartu kredit atau debit Anda.',
        'Konfirmasi detail kartu (masa berlaku dan kode CVV).',
        'Tekan Konfirm untuk menyelesaikan transaksi.',
      ],
    },
  },
  closingAssurance: {
    highlight:
      'Semua metode pembayaran resmi di atas langsung atas nama RedDoorz, bukan nomor rekening pribadi.',
    closingText:
      'Terima kasih atas pengertian dan kerjasamanya. Jika memerlukan bantuan lebih lanjut, silakan hubungi saluran bantuan resmi kami.',
  },
  faqItems: [
    {
      id: 'faq-1',
      category: 'Pembayaran Aman',
      question: 'Mengapa saya diarahkan ke halaman ini sebelum masuk ke halaman pembayaran?',
      answer:
        'Halaman ini adalah portal verifikasi dan edukasi resmi dari ekosistem RedDoorz (RedSeller). Tujuannya untuk memastikan Anda mengetahui cara mengenali tautan resmi dan panduan pembayaran yang benar sebelum bertransaksi.',
    },
    {
      id: 'faq-2',
      category: 'Pembayaran Aman',
      question: 'Apakah membayar melalui tautan dari mitra reseller dijamin aman?',
      answer:
        'Ya, selama tautan tersebut mengarah ke domain resmi RedDoorz dan pembayaran dilakukan melalui kanal resmi di halaman Payment Gateway (bukan transfer ke rekening pribadi). Dana Anda langsung masuk ke sistem pemesanan resmi RedDoorz.',
    },
    {
      id: 'faq-3',
      category: 'MFA',
      question: 'Apa itu fitur keamanan MFA (Multi-Factor Authentication) pada transaksi ini?',
      answer:
        'Multi-Factor Authentication (MFA) adalah lapisan perlindungan ganda yang memastikan hanya pemilik sah akun atau metode pembayaran yang dapat menyetujui transaksi. Contohnya adalah verifikasi kode OTP ke nomor terdaftar, PIN aplikasi, atau autentikasi biometrik saat Anda menyelesaikan pembayaran.',
    },
    {
      id: 'faq-4',
      category: 'MFA',
      question: 'Bagaimana cara menjaga keamanan MFA agar akun saya tidak disalahgunakan?',
      answer:
        'Jangan pernah meneruskan kode OTP kepada siapa pun termasuk pihak yang mengaku sebagai staf RedDoorz atau reseller. Aktifkan juga kunci layar (biometrik/PIN) pada ponsel dan aplikasi pesan instan Anda.',
    },
    {
      id: 'faq-5',
      category: 'Pemulihan Akun',
      question: 'Apa yang harus dilakukan jika saya tidak menerima kode OTP atau terkendala akses akun?',
      answer:
        'Pastikan nomor ponsel Anda memiliki sinyal seluler aktif dan kotak masuk SMS/WhatsApp tidak penuh. Tunggu 60 detik sebelum meminta kirim ulang kode. Jika nomor lama sudah hilang atau tidak aktif, segera hubungi Layanan Pelanggan Resmi RedDoorz untuk proses verifikasi identitas dan pemulihan akun.',
    },
    {
      id: 'faq-6',
      category: 'Pemulihan Akun',
      question: 'Ke mana saya harus melapor jika menemukan tautan pembayaran yang mencurigakan?',
      answer:
        'Segera hentikan proses transaksi, jangan masukkan data apa pun, tangkap layar (screenshot) tautan mencurigakan tersebut, dan laporkan melalui saluran bantuan resmi RedDoorz di dalam aplikasi atau situs resmi reddoorz.com.',
    },
  ],
}
