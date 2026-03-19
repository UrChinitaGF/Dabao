"use strict";

const SKU_PREFIXES = {
  Electronics: "ELEC-",
  Clothing:    "CLO-",
  Food:        "FOO-",
  Office:      "OFF-",
  Hardware:    "HRD-"
};

// -- Modals --

function openAddItemModal() {
  $("#itemEditId").val("");
  $("#itemSku, #itemName, #itemSupplier, #itemDesc").val("");
  $("#itemCategory").val("");
  $("#itemPrice, #itemStock").val("");
  $("#itemThreshold").val("10");
  $(".is-invalid").removeClass("is-invalid");
  $("#itemSku").attr("placeholder", "Select a category first");
  $("#skuHint").text("");
  $("#itemModalTitle").text("Add Inventory Item");
  itemModalInstance.show();
}

function openEditItemModal(id) {
  const item = Store.findItem(id);
  if (!item) return;

  $("#itemEditId").val(item.id);
  $("#itemSku").val(item.sku);
  $("#itemName").val(item.name);
  $("#itemCategory").val(item.category);
  $("#itemPrice").val(item.price);
  $("#itemStock").val(item.stock);
  $("#itemThreshold").val(item.threshold);
  $("#itemSupplier").val(item.supplier);
  $("#itemDesc").val(item.description);
  $(".is-invalid").removeClass("is-invalid");
  updateSkuHint(item.category);
  $("#itemSku").attr("placeholder", (SKU_PREFIXES[item.category] || "") + "001");
  $("#itemModalTitle").text("Edit Inventory Item");
  itemModalInstance.show();
}

// -- SKU helpers --

function updateSkuHint(category) {
  const prefix = SKU_PREFIXES[category];
  if (prefix) {
    $("#skuHint").html(
      '<i class="fas fa-tag me-1"></i>Must start with <code>' + prefix + '</code> &mdash; no spaces allowed.'
    );
    $("#itemSku").attr("placeholder", prefix + "001");
  } else {
    $("#skuHint").text("");
    $("#itemSku").attr("placeholder", "Select a category first");
  }
}

// Returns "" if valid, or an error string.
function validateSku(sku, category, editId) {
  if (!sku) return "SKU is required.";
  if (/\s/.test(sku)) return "SKU must not contain spaces.";

  const prefix = SKU_PREFIXES[category];
  if (prefix && !sku.toUpperCase().startsWith(prefix.toUpperCase())) {
    return 'SKU for ' + category + ' must start with "' + prefix + '" (e.g. ' + prefix + '001).';
  }

  const duplicate = Store.getItems().find(function (i) {
    return i.sku.toUpperCase() === sku.toUpperCase() && i.id !== editId;
  });
  if (duplicate) {
    return 'SKU "' + sku + '" is already used by "' + duplicate.name + '".';
  }

  return "";
}

// -- Save (create or update) --

function saveItem() {
  const id        = $("#itemEditId").val();
  const sku       = $("#itemSku").val().trim();
  const name      = $("#itemName").val().trim();
  const category  = $("#itemCategory").val();
  const price     = parseFloat($("#itemPrice").val());
  const stock     = parseInt($("#itemStock").val());
  const threshold = parseInt($("#itemThreshold").val()) || 10;
  const supplier  = $("#itemSupplier").val().trim();
  const desc      = $("#itemDesc").val().trim();

  let valid = true;

  if (!category) { $("#itemCategory").addClass("is-invalid"); valid = false; }

  const skuError = validateSku(sku, category, id);
  if (skuError) {
    $("#itemSku").addClass("is-invalid");
    $("#skuFeedback").text(skuError);
    valid = false;
  }

  if (!name)                       { $("#itemName").addClass("is-invalid");  valid = false; }
  if (isNaN(price) || price < 0)   { $("#itemPrice").addClass("is-invalid"); valid = false; }
  if (isNaN(stock) || stock < 0)   { $("#itemStock").addClass("is-invalid"); valid = false; }
  if (!valid) return;

  $(".is-invalid").removeClass("is-invalid");

  if (id) {
    const item       = Store.findItem(id);
    item.sku         = sku;
    item.name        = name;
    item.category    = category;
    item.price       = price;
    item.stock       = stock;
    item.threshold   = threshold;
    item.supplier    = supplier;
    item.description = desc;
    Store.updateItem(item);
    showToast("Item updated successfully!", "success");
  } else {
    const newItem = new InventoryItem(
      Store.generateId("item"),
      sku, name, category, price, stock,
      threshold, supplier, desc
    );
    Store.addItem(newItem);
    showToast("Item added successfully!", "success");
  }

  itemModalInstance.hide();
  renderInventory();
  updateLowStockBanner();
}

// -- Archive / restore / delete --

function archiveItem(id) {
  const item = Store.findItem(id);
  if (!item) return;
  Store.archiveItem(id);
  renderInventory();
  updateLowStockBanner();
  showToast('"' + item.name + '" archived. You can restore it below.', "warning");
}

function restoreItem(id) {
  const item = Store.getArchive().find(function (i) { return i.id === id; });
  if (!item) return;
  Store.restoreItem(id);
  renderInventory();
  updateLowStockBanner();
  showToast('"' + item.name + '" restored to inventory!', "success");
}

function restoreAllItems() {
  const count = Store.getArchive().length;
  if (count === 0) return;
  Store.restoreAllArchived();
  renderInventory();
  updateLowStockBanner();
  showToast(count + " item" + (count !== 1 ? "s" : "") + " restored to inventory!", "success");
}

function deleteArchivedItem(id) {
  const item = Store.getArchive().find(function (i) { return i.id === id; });
  if (!item) return;
  confirmDelete(
    'Permanently delete "' + item.name + '"? This cannot be undone.',
    function () {
      Store.deleteArchivedItem(id);
      renderInventory();
      showToast('"' + item.name + '" permanently deleted.', "danger");
      deleteModalInstance.hide();
    }
  );
}

function deleteAllArchivedItems() {
  const count = Store.getArchive().length;
  if (count === 0) return;
  confirmDelete(
    'Permanently delete all ' + count + ' archived item' + (count !== 1 ? "s" : "") + '? This cannot be undone.',
    function () {
      Store.deleteAllArchived();
      renderInventory();
      showToast("All archived items permanently deleted.", "danger");
      deleteModalInstance.hide();
    }
  );
}
