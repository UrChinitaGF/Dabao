"use strict";

function openTxModal(type) {
  $("#txType").val(type);
  $("#txModalTitle").text(type === "Restock" ? "New Restock" : "New Sale");
  $("#txQty").val("");
  $("#txNotes").val("");
  $(".is-invalid").removeClass("is-invalid");

  const items = Store.getItems();
  const $sel  = $("#txProduct").empty().append('<option value="">Select product...</option>');
  items.forEach(function(i) {
    $sel.append('<option value="' + i.id + '">' + i.name + ' (Stock: ' + i.stock + ')</option>');
  });

  txModalInstance.show();
}

function saveTransaction() {
  const type   = $("#txType").val();
  const itemId = $("#txProduct").val();
  const qty    = parseInt($("#txQty").val());
  const notes  = $("#txNotes").val().trim();

  let valid = true;
  if (!itemId)               { $("#txProduct").addClass("is-invalid"); valid = false; }
  if (isNaN(qty) || qty < 1) { $("#txQty").addClass("is-invalid");    valid = false; }
  if (!valid) return;

  $(".is-invalid").removeClass("is-invalid");

  const item    = Store.findItem(itemId);
  const current = Store.getCurrentUser();

  try {
    if (type === "Restock") item.restock(qty);
    else item.sell(qty); // throws if not enough stock
  } catch (err) {
    showToast(err.message, "danger");
    return;
  }

  Store.updateItem(item);

  Store.addTransaction(new Transaction(
    Store.generateId("tx"),
    item.id, item.name, type, qty, item.price,
    notes, current.id, current.name
  ));

  txModalInstance.hide();
  renderTransactions();
  renderInventory();
  updateLowStockBanner();
  showToast(type + " recorded for " + item.name + "!", type === "Restock" ? "success" : "info");
}
