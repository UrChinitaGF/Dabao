"use strict";

function renderDashboard() {
  const items = Store.getItems();
  const txs   = Store.getTransactions();

  const totalValue = items.reduce(function(sum, i) { return sum + (i.price * i.stock); }, 0);
  const lowCount   = items.filter(function(i) { return i.stock <= i.threshold; }).length;

  $("#statTotalItems").text(items.length);
  $("#statTotalValue").text(formatPeso(totalValue));
  $("#statLowStock").text(lowCount);
  $("#statTotalTx").text(txs.length);

  // Low stock list
  const $lowList = $("#dashLowStockList").empty();
  const lowItems  = items.filter(function(i) { return i.stock <= i.threshold; });

  if (lowItems.length === 0) {
    $lowList.html(
      '<div class="empty-state"><i class="fas fa-check-circle text-success"></i>' +
      '<p>All items are sufficiently stocked</p></div>'
    );
  } else {
    lowItems.forEach(function(item) {
      const colorClass = item.stock === 0 ? "text-danger" : "text-warning";
      $lowList.append(
        '<div class="list-group-item d-flex justify-content-between align-items-center px-3 py-2">' +
          '<div>' +
            '<span class="fw-semibold">' + item.name + '</span>' +
            '<span class="text-muted ms-2 small">' + item.sku + '</span>' +
          '</div>' +
          '<span class="' + colorClass + ' fw-bold">' + item.stock + ' left</span>' +
        '</div>'
      );
    });
  }

  // Recent transactions (last 5)
  const $txList = $("#dashRecentTx").empty();
  const recent   = txs.slice(0, 5);

  if (recent.length === 0) {
    $txList.html(
      '<div class="empty-state"><i class="fas fa-receipt"></i><p>No transactions yet</p></div>'
    );
  } else {
    recent.forEach(function(tx) {
      const iconClass = tx.type === "Restock" ? "fa-arrow-down text-success" : "fa-arrow-up text-danger";
      $txList.append(
        '<div class="list-group-item d-flex justify-content-between align-items-center px-3 py-2">' +
          '<div>' +
            '<i class="fas ' + iconClass + ' me-2"></i>' +
            '<span class="fw-semibold">' + tx.itemName + '</span>' +
            '<span class="text-muted ms-2 small">×' + tx.qty + '</span>' +
          '</div>' +
          '<span class="text-muted small">' + formatDate(tx.date) + '</span>' +
        '</div>'
      );
    });
  }
}
