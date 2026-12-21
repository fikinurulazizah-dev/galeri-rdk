// Nama album = nama folder di Google Drive (harus sama persis)
const SUB = ["Grand Opening","Ramadan Menata Arah dan Asa","Kajian Keilmuan","RDK Competition","Family Inspiring Talk","RDK Festival"];
const PRE = ["First Gathering Staf Panitia","Mabit All Panitia"];
const HARIAN = ["Buka Bersama","Sahur Bersama","Tarawih","Ramadhan Public Lecture","SAMUDRA","Mimbar Subuh"];
const FOTOGRAFER = [{nama:"Nama Fotografer", peran:"Fotografer", ig:"username", foto:""}];
// TIM: o("Nama","Fakultas","nama-file-foto.jpg"). Foto diunggah sejajar index.html.
const o=(nama,fakultas="Fakultas",foto="",kampus="Universitas Gadjah Mada")=>({nama,fakultas,foto,kampus});
const TIM = {
  "Koordinator Divisi Mulmed":[o("Nama")],
  "Koordinator Subdivisi Dokumentasi":[o("Nama")],
  "Staf Fotografi":[o("Nama"),o("Nama")],
  "Staf Videografi":[o("Nama"),o("Nama")],
  "Staf Manajemen Aset Digital":[o("Nama")]
};
