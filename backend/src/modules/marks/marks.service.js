import * as repo from "./marks.repository.js";

export const addMarks = async (data) => {
  return await repo.addMarks(data.student_id, data.subject, data.score);
};

export const updateMarks = async (id, data) => {
  return await repo.updateMarks(id, data.subject, data.score);
};

export const deleteMarks = async (id) => {
  return await repo.deleteMarks(id);
};