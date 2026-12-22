const SUB = ["Grand Opening","Ramadan Menata Arah dan Asa","Kajian Keilmuan","RDK Competition","Family Inspiring Talk","RDK Festival"];
const PRE = ["First Gathering Staf Panitia","Mabit All Panitia"];
const HARIAN = ["Buka Bersama","Sahur Bersama","Tarawih","Ramadhan Public Lecture","SAMUDRA","Mimbar Subuh"];
const FOTOGRAFER = [{nama:"Nama Fotografer", peran:"Fotografer", ig:"username", foto:""}];
const o=(nama,fakultas="Fakultas",foto="",kampus="Universitas Gadjah Mada")=>({nama,fakultas,foto,kampus});
const TIM = {
  "Koordinator Divisi Mulmed":[o("Nama Koor Mulmed","Fakultas")],
  "Koordinator Subdivisi Dokumentasi":[o("Nama Koor Dokum","Fakultas")],
  "Staf Fotografi":[o("Foto 1"),o("Foto 2"),o("Foto 3"),o("Foto 4")],
  "Staf Videografi":[o("Video 1"),o("Video 2"),o("Video 3"),o("Video 4")],
  "Staf Manajemen Aset Digital":[o("Aset 1"),o("Aset 2"),o("Aset 3"),o("Aset 4")]
};
