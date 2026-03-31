import * as repo from "./student.repository.js";

// CREATE
export const createStudent = async (data) => {
  if (data.age && (data.age < 1 || data.age > 100)) throw new Error("Age must be between 1 and 100");
  return await repo.createStudent(data.name, data.email, data.age, data.class);
};

// GET ALL
export const getStudents = async ({ page = 1, limit = 10 }) => {
  const offset = (page - 1) * limit;

  const result = await repo.getStudents(limit, offset);

  return {
    data: result.rows,
    pagination: {
      total: result.total,
      page,
      limit,
      totalPages: Math.ceil(result.total / limit),
    },
  };
};

// GET BY ID
export const getStudentById = async (id) => {
  const rows = await repo.getStudentById(id);

  if (!rows.length) return null;

  const student = {
    id: rows[0].id,
    name: rows[0].name,
    email: rows[0].email,
    age: rows[0].age,
    class: rows[0].class,
    marks: [],
  };

  rows.forEach((row) => {
    if (row.subject) {
      student.marks.push({
        id: row.mark_id,
        subject: row.subject,
        score: row.score,
      });
    }
  });

  return student;
};

// UPDATE
export const updateStudent = async (id, data) => {
  if (data.age && (data.age < 1 || data.age > 100)) throw new Error("Age must be between 1 and 100");
  return await repo.updateStudent(id, data.name, data.email, data.age, data.class);
};

// DELETE
export const deleteStudent = async (id) => {
  return await repo.deleteStudent(id);
};