// Membaca foto dari folder Google Drive. Env: GOOGLE_API_KEY, DRIVE_ROOT_ID
async function daftar(q, token) {
  const u = new URL("https://www.googleapis.com/drive/v3/files");
  u.search = new URLSearchParams({ q, key: process.env.GOOGLE_API_KEY, pageSize: "1000",
    orderBy: "name", fields: "nextPageToken,files(id,name)", ...(token && { pageToken: token }) });
  const r = await fetch(u);
  if (!r.ok) throw new Error(await r.text());
  return r.json();
}
module.exports = async (req, res) => {
  try {
    let id = process.env.DRIVE_ROOT_ID;
    for (const nama of String(req.query.path || "").split("/").filter(Boolean)) {
      const aman = nama.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
      const d = await daftar(`'${id}' in parents and name='${aman}' and mimeType='application/vnd.google-apps.folder' and trashed=false`);
      if (!d.files.length) return res.status(200).json([]);
      id = d.files[0].id;
    }
    let semua = [], token;
    do {
      const d = await daftar(`'${id}' in parents and mimeType contains 'image/' and trashed=false`, token);
      semua.push(...d.files); token = d.nextPageToken;
    } while (token);
    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
    res.status(200).json(semua);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Gagal membaca Drive" });
  }
};
