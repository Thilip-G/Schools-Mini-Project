import db from "../db.js";
export const addSchool = (req, res) => {
  const { name, address, city, state, contact, email_id } = req.body;
  const image = req.file.filename;

  const sql =
    "INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)";
  db.query(sql, [name, address, city, state, contact, image, email_id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "School added successfully!" });
  });
};

export const getSchools = (req, res) => {
  const sql = "SELECT * FROM schools";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};
