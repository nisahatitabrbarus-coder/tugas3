const express = require("express");
const app = express();

app.use(express.json());

// Data sementara (sebagai database sementara)
let sunscreens = [
  { id: 1, nama: "UV Shield", merek: "Wardah", spf: 50 },
  { id: 2, nama: "Sunplay Skin Aqua", merek: "Rohto", spf: 30 },
];

// READ (lihat semua sunscreen)
app.get("/sunscreens", (req, res) => {
  res.json(sunscreens);
});

// READ by ID
app.get("/sunscreens/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const sunscreen = sunscreens.find((item) => item.id === id);
  if (!sunscreen) {
    return res.status(404).json({ message: "Sunscreen tidak ditemukan" });
  }
  res.json(sunscreen);
});

// CREATE (tambah sunscreen baru)
app.post("/sunscreens", (req, res) => {
  const { nama, merek, spf } = req.body;
  const newSunscreen = {
    id: sunscreens.length + 1,
    nama,
    merek,
    spf,
  };
  sunscreens.push(newSunscreen);
  res.status(201).json(newSunscreen);
});

// UPDATE (ubah data sunscreen)
app.put("/sunscreens/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { nama, merek, spf } = req.body;
  const sunscreen = sunscreens.find((item) => item.id === id);
  if (!sunscreen) {
    return res.status(404).json({ message: "Sunscreen tidak ditemukan" });
  }
  sunscreen.nama = nama;
  sunscreen.merek = merek;
  sunscreen.spf = spf;
  res.json(sunscreen);
});

// DELETE (hapus sunscreen)
app.delete("/sunscreens/:id", (req, res) => {
  const id = parseInt(req.params.id);
  sunscreens = sunscreens.filter((item) => item.id !== id);
  res.json({ message: "Sunscreen berhasil dihapus" });
});

// Jalankan server
app.listen(3000, () => {
  console.log("Server sunscreen berjalan di port 3000");
});
