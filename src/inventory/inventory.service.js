const InventoryItem = require("./inventory.model");
const { ITEM_TYPES } = require("./inventory.model");

const getUserInventory = async (userId, type = null) => {
  const query = { userId };
  if (type) query.type = type;
  return InventoryItem.find(query).sort({ createdAt: -1 });
};

const addItem = async (userId, { name, type }) => {
  if (type === ITEM_TYPES.UNIQUE) {
    return InventoryItem.create({ userId, name, type, quantity: 1 });
  }

  if (type === ITEM_TYPES.STACKABLE) {
    const existing = await InventoryItem.findOne({ userId, name, type: ITEM_TYPES.STACKABLE });
    if (existing) {
      existing.quantity += 1;
      await existing.save();
      return existing;
    }
    return InventoryItem.create({ userId, name, type, quantity: 1 });
  }

  throw Object.assign(new Error("Invalid item type"), { statusCode: 400 });
};

const removeItem = async (userId, itemId) => {
  const item = await InventoryItem.findOne({ _id: itemId, userId });
  if (!item) throw Object.assign(new Error("Item not found"), { statusCode: 404 });

  if (item.type === ITEM_TYPES.STACKABLE && item.quantity > 1) {
    item.quantity -= 1;
    await item.save();
    return item;
  }

  await item.deleteOne();
  return null;
};

module.exports = { getUserInventory, addItem, removeItem };
