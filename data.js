// Nama album = nama folder di Google Drive (harus sama persis)
const SUB = ["Grand Opening","Ramadan Menata Arah dan Asa","Kajian Keilmuan","RDK Competition","Family Inspiring Talk","RDK Festival"];
const PRE = ["First Gathering Staf Panitia","Mabit All Panitia"];
const HARIAN = ["Buka Bersama","Sahur Bersama","Tarawih","Ramadhan Public Lecture","SAMUDRA","Mimbar Subuh"];
// o("Nama","Program Studi","nama-file-foto.jpg"). Kosongkan "" kalau belum tahu.
const o=(nama,fakultas="",foto="",kampus="Universitas Gadjah Mada")=>({nama,fakultas,foto,kampus});
const TIM = {
  "Koordinator Divisi Mulmed":[o("Muhammad Azmi Noor Falah","Program Studi Teknik Biomedis")],
  "Koordinator Subdivisi Dokumentasi":[o("Fiki Nurul Azizah","Program Studi Filsafat")],
  "Staf Fotografi":[o("Muhammad Naufal Laudzaki"),o("M. Ridwan Ilhamsyah"),o("Rafi Surya Ramadhan"),o("Syahidah Nada Silma Ar Royyan")],
  "Staf Videografi":[o("Ganang Furqon Nawawi"),o("Fayyadl Tsaqib"),o("Fahmi Irfan Faiz"),o("Daneswara")],
  "Staf Manajemen Aset Digital":[o("Maylane"),o("Herjun Ananta Kusuma"),o("Fikri Asshidiqi"),o("Radya Paradyudha")]
};
