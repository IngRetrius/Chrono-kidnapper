const inventoryService = require("./inventory.service");
const { success } = require("../shared/utils/response");

const getInventory = async (req, res, next) => {
  try {
    const items = await inventoryService.getUserInventory(req.user._id, req.query.type);
    success(res, items, "Inventory retrieved");
  } catch (err) {
    next(err);
  }
};

const addItem = async (req, res, next) => {
  try {
    const { name, type } = req.body;
    const item = await inventoryService.addItem(req.user._id, { name, type });
    success(res, item, "Item added", 201);
  } catch (err) {
    next(err);
  }
};

const removeItem = async (req, res, next) => {
  try {
    const item = await inventoryService.removeItem(req.user._id, req.params.itemId);
    success(res, item, "Item removed");
  } catch (err) {
    next(err);
  }
};

module.exports = { getInventory, addItem, removeItem };
