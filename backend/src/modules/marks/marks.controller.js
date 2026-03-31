import * as service from "./marks.service.js";
import * as response from "../../utils/response.js";

// ADD MARK
export const addMarks = async (req, res, next) => {
  try {
    const data = await service.addMarks(req.body);
    response.success(res, data, "Marks added");
  } catch (err) {
    next(err);
  }
};

// UPDATE MARK
export const updateMarks = async (req, res, next) => {
  try {
    const data = await service.updateMarks(req.params.id, req.body);
    response.success(res, data, "Marks updated");
  } catch (err) {
    next(err);
  }
};

// DELETE MARK
export const deleteMarks = async (req, res, next) => {
  try {
    await service.deleteMarks(req.params.id);
    response.success(res, null, "Marks deleted");
  } catch (err) {
    next(err);
  }
};