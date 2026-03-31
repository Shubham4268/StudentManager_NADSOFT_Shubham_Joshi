import pool from "../../config/db.js";
const query = pool.query.bind(pool);

// CREATE MARK
export const addMarks = async (studentId, subject, score) => {
  const result = await query(
    "INSERT INTO marks (student_id, subject, score) VALUES ($1, $2, $3) RETURNING *",
    [studentId, subject, score]
  );
  return result.rows[0];
};

// UPDATE MARK
export const updateMarks = async (id, subject, score) => {
  const result = await query(
    "UPDATE marks SET subject=$1, score=$2 WHERE id=$3 RETURNING *",
    [subject, score, id]
  );
  return result.rows[0];
};

// DELETE MARK
export const deleteMarks = async (id) => {
  await query("DELETE FROM marks WHERE id=$1", [id]);
};