"use strict";

const Store = {

  // -- Users --

  getUsers() {
    const raw = localStorage.getItem("inv_users");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    const result = [];
    for (let i = 0; i < parsed.length; i++) result.push(User.fromObject(parsed[i]));
    return result;
  },

  saveUsers(users) {
    const result = [];
    for (let i = 0; i < users.length; i++) result.push(users[i].toObject());
    localStorage.setItem("inv_users", JSON.stringify(result));
  },

  addUser(user) {
    const users = this.getUsers();
    users.push(user);
    this.saveUsers(users);
  },

  updateUser(updated) {
    const users = this.getUsers();
    const result = [];
    for (let i = 0; i < users.length; i++) {
      result.push(users[i].id === updated.id ? updated : users[i]);
    }
    this.saveUsers(result);
  },

  deleteUser(id) {
    this.saveUsers(this.getUsers().filter(u => u.id !== id));
  },

  findUserByEmail(email) {
    return this.getUsers().find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
  },

  // -- Inventory items --

  getItems() {
    const raw = localStorage.getItem("inv_items");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    const result = [];
    for (let i = 0; i < parsed.length; i++) result.push(InventoryItem.fromObject(parsed[i]));
    return result;
  },

  saveItems(items) {
    const result = [];
    for (let i = 0; i < items.length; i++) result.push(items[i].toObject());
    localStorage.setItem("inv_items", JSON.stringify(result));
  },

  addItem(item) {
    const items = this.getItems();
    items.push(item);
    this.saveItems(items);
  },

  updateItem(updated) {
    const items = this.getItems();
    const result = [];
    for (let i = 0; i < items.length; i++) {
      result.push(items[i].id === updated.id ? updated : items[i]);
    }
    this.saveItems(result);
  },

  deleteItem(id) {
    this.saveItems(this.getItems().filter(i => i.id !== id));
  },

  findItem(id) {
    return this.getItems().find(i => i.id === id) || null;
  },

  // -- Archive --

  getArchive() {
    const raw = localStorage.getItem("inv_archive");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    const result = [];
    for (let i = 0; i < parsed.length; i++) result.push(InventoryItem.fromObject(parsed[i]));
    return result;
  },

  saveArchive(items) {
    const result = [];
    for (let i = 0; i < items.length; i++) result.push(items[i].toObject());
    localStorage.setItem("inv_archive", JSON.stringify(result));
  },

  archiveItem(id) {
    const item = this.findItem(id);
    if (!item) return;
    this.deleteItem(id);
    const archive = this.getArchive();
    archive.push(item);
    this.saveArchive(archive);
  },

  restoreItem(id) {
    const archive = this.getArchive();
    const item    = archive.find(i => i.id === id);
    if (!item) return;
    this.saveArchive(archive.filter(i => i.id !== id));
    this.addItem(item);
  },

  deleteArchivedItem(id) {
    this.saveArchive(this.getArchive().filter(i => i.id !== id));
  },

  restoreAllArchived() {
    this.saveItems(this.getItems().concat(this.getArchive()));
    this.saveArchive([]);
  },

  deleteAllArchived() {
    this.saveArchive([]);
  },

  // -- Transactions --

  getTransactions() {
    const raw = localStorage.getItem("inv_transactions");
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    const result = [];
    for (let i = 0; i < parsed.length; i++) result.push(Transaction.fromObject(parsed[i]));
    return result;
  },

  saveTransactions(txs) {
    const result = [];
    for (let i = 0; i < txs.length; i++) result.push(txs[i].toObject());
    localStorage.setItem("inv_transactions", JSON.stringify(result));
  },

  addTransaction(tx) {
    const txs = this.getTransactions();
    txs.unshift(tx); // newest first
    this.saveTransactions(txs);
  },

  // -- Session --

  setCurrentUser(user) {
    localStorage.setItem("inv_current_user", JSON.stringify(user.toObject()));
  },

  getCurrentUser() {
    const raw = localStorage.getItem("inv_current_user");
    return raw ? User.fromObject(JSON.parse(raw)) : null;
  },

  clearCurrentUser() {
    localStorage.removeItem("inv_current_user");
  },

  // -- Utility --

  generateId(prefix) {
    return prefix + "_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
  }
};
