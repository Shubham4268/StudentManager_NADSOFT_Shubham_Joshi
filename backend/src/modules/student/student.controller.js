import * as service from "./student.service.js";
import * as response from "../../utils/response.js";

// CREATE
export const createStudent = async (req, res, next) => {
  try {
    const data = await service.createStudent(req.body);
    response.success(res, data, "Student created");
  } catch (err) {
    next(err);
  }
};

// GET ALL
export const getStudents = async (req, res, next) => {
  try {
    const data = await service.getStudents(req.query);
    response.success(res, data);
  } catch (err) {
    next(err);
  }
};

// GET BY ID
export const getStudentById = async (req, res, next) => {
  try {
    const data = await service.getStudentById(req.params.id);
    if (!data) return response.error(res, "Student not found", 404);
    response.success(res, data);
  } catch (err) {
    next(err);
  }
};

// UPDATE
export const updateStudent = async (req, res, next) => {
  try {
    const data = await service.updateStudent(req.params.id, req.body);
    response.success(res, data, "Student updated");
  } catch (err) {
    next(err);
  }
};

// DELETE
export const deleteStudent = async (req, res, next) => {
  try {
    await service.deleteStudent(req.params.id);
    response.success(res, null, "Student deleted");
  } catch (err) {
    next(err);
  }
};