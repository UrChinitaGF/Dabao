"use strict";

function renderReports() {
  const items = Store.getItems();
  const txs   = Store.getTransactions();

  let revenue = 0, restocked = 0;
  txs.forEach(function(tx) {
    if (tx.type === "Sale")    revenue   += tx.amount;
    if (tx.type === "Restock") restocked += tx.amount;
  });

  const outCount = items.filter(function(i) { return i.stock === 0; }).length;

  $("#repRevenue").text(formatPeso(revenue));
  $("#repRestocked").text(formatPeso(restocked));
  $("#repOutOfStock").text(outCount);

  // Stock by category
  const catMap = {};
  items.forEach(function(i) {
    if (!catMap[i.category]) catMap[i.category] = { count: 0, stock: 0 };
    catMap[i.category].count++;
    catMap[i.category].stock += i.stock;
  });

  const $catTable = $("#repCategoryTable").empty();
  const categories = Object.keys(catMap);

  if (categories.length === 0) {
    $catTable.html('<tr><td colspan="3" class="text-center text-muted py-3">No data</td></tr>');
  } else {
    categories.forEach(function(cat) {
      $catTable.append(
        '<tr>' +
          '<td class="ps-3">' + cat + '</td>' +
          '<td>' + catMap[cat].count + '</td>' +
          '<td>' + catMap[cat].stock + '</td>' +
        '</tr>'
      );
    });
  }

  // Top 5 items by total value (price × stock)
  const sorted = items.slice().sort(function(a, b) {
    return (b.price * b.stock) - (a.price * a.stock);
  }).slice(0, 5);

  const $topTable = $("#repTopItems").empty();

  if (sorted.length === 0) {
    $topTable.html('<tr><td colspan="3" class="text-center text-muted py-3">No data</td></tr>');
  } else {
    sorted.forEach(function(item) {
      $topTable.append(
        '<tr>' +
          '<td class="ps-3">' + item.name + '</td>' +
          '<td>' + item.stock + '</td>' +
          '<td>' + formatPeso(item.price * item.stock) + '</td>' +
        '</tr>'
      );
    });
  }
}
