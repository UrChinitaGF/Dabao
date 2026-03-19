"use strict";

// Runs once — skips if data already exists in localStorage
function seedDummyData() {

  if (Store.getUsers().length === 0) {
    Store.saveUsers([
      new User("u1", "Naruto Uzumaki",  "demoadmin@login.com",  "admin123", "Admin",    "2024-01-10T08:00:00.000Z"),
      new User("u2", "Levi Ackerman",   "demostaff@login.com",    "staff123", "Staff",    "2024-01-15T09:00:00.000Z"),
      new User("u3", "Zero Two",        "zerotwo@login.com", "staff456", "Staff",    "2024-02-01T10:00:00.000Z"),
      new User("u4", "Monkey D. Luffy", "demosupplier@login.com",   "sup123",   "Supplier", "2024-02-10T08:30:00.000Z"),
      new User("u5", "Mikasa Ackerman", "mikasa@login.com",  "mik2024",  "Admin",    "2024-03-01T07:00:00.000Z")
    ]);
  }

  if (Store.getItems().length === 0) {
    Store.saveItems([
      new InventoryItem("i1","ELEC-001","Wireless Mouse",  "Electronics",  850,  45, 10, "TechSupply PH",  "Bluetooth 5.0",        "2024-01-12T08:00:00.000Z"),
      new InventoryItem("i2","ELEC-002","USB-C Hub",       "Electronics", 1250,   8,  5, "TechSupply PH",  "7-in-1 USB-C hub",     "2024-01-13T09:00:00.000Z"),
      new InventoryItem("i3","CLO-001", "Polo Shirt",      "Clothing",     450, 120, 20, "Fashion Depot",  "Dry-fit polo",         "2024-01-14T10:00:00.000Z"),
      new InventoryItem("i4","FOO-001", "Instant Noodles", "Food",          25,   6, 10, "PrimeFoods Inc", "12-pack ramen",        "2024-01-15T11:00:00.000Z"),
      new InventoryItem("i5","OFF-001", "Ballpen Set",     "Office",        90, 200, 30, "OfficeWorld",    "12pcs black ballpens", "2024-01-16T12:00:00.000Z"),
      new InventoryItem("i6","HRD-001", "Hammer",          "Hardware",     350,  30, 10, "BuildRight PH",  "16oz claw hammer",     "2024-01-17T13:00:00.000Z"),
      new InventoryItem("i7","ELEC-003","HDMI Cable 2m",   "Electronics",  380,   3,  5, "TechSupply PH",  "4K HDMI 2.0 cable",    "2024-01-18T14:00:00.000Z"),
      new InventoryItem("i8","OFF-002", "Stapler",         "Office",       145,  50, 10, "OfficeWorld",    "Heavy duty stapler",   "2024-01-19T15:00:00.000Z")
    ]);
  }

  if (Store.getTransactions().length === 0) {
    Store.saveTransactions([
      new Transaction("t1","i1","Wireless Mouse", "Restock", 20,  850, "Initial stock",   "u1","Naruto Uzumaki",  "2024-01-20T08:00:00.000Z"),
      new Transaction("t2","i3","Polo Shirt",      "Sale",    5,  450, "Walk-in customer","u2","Levi Ackerman",   "2024-01-21T09:30:00.000Z"),
      new Transaction("t3","i4","Instant Noodles", "Restock", 50,  25, "Weekly reorder",  "u4","Monkey D. Luffy", "2024-01-22T10:00:00.000Z"),
      new Transaction("t4","i2","USB-C Hub",       "Sale",    2, 1250, "Online order",    "u2","Levi Ackerman",   "2024-01-23T11:00:00.000Z"),
      new Transaction("t5","i7","HDMI Cable 2m",   "Sale",    1,  380, "Direct sale",     "u3","Zero Two",        "2024-01-24T14:00:00.000Z")
    ]);
  }
}
