import pool from "../../config/db.js";
const query = pool.query.bind(pool);

// CREATE
export async function createStudent(name, email, age, className) {
    const result = await query(
        "INSERT INTO students (name, email, age, class) VALUES ($1, $2, $3, $4) RETURNING *",
        [name, email, age, className]
    );
    return result.rows[0];
}

// GET ALL (PAGINATED)
export async function getStudents(limit, offset) {
    const data = await query(
        "SELECT * FROM students ORDER BY id DESC LIMIT $1 OFFSET $2",
        [limit, offset]
    );

    const count = await query("SELECT COUNT(*) FROM students");

    return {
        rows: data.rows,
        total: parseInt(count.rows[0].count),
    };
}

// GET BY ID + MARKS
export async function getStudentById(id) {
    const result = await query(
        `SELECT s.id, s.name, s.email, s.age, s.class, m.id as mark_id, m.subject, m.score
     FROM students s
     LEFT JOIN marks m ON s.id = m.student_id
     WHERE s.id = $1
     ORDER BY m.id ASC`,
        [id]
    );

    return result.rows;
}

// UPDATE
export async function updateStudent(id, name, email, age, className) {
    const result = await query(
        "UPDATE students SET name=$1, email=$2, age=$3, class=$4 WHERE id=$5 RETURNING *",
        [name, email, age, className, id]
    );
    return result.rows[0];
}

// DELETE
export async function deleteStudent(id) {
    await query("DELETE FROM students WHERE id=$1", [id]);
}