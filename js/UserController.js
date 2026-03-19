"use strict";

// -- Modals --

function openAddUserModal() {
  $("#userEditId").val("");
  $("#userName, #userEmail, #userPassword").val("");
  $("#userRole").val("");
  $(".is-invalid").removeClass("is-invalid");
  $("#userModalTitle").text("Add User");
  userModalInstance.show();
}

function openEditUserModal(id) {
  const user = Store.getUsers().find(function(u) { return u.id === id; });
  if (!user) return;
  $("#userEditId").val(user.id);
  $("#userName").val(user.name);
  $("#userEmail").val(user.email);
  $("#userRole").val(user.role);
  $("#userPassword").val(user.password);
  $(".is-invalid").removeClass("is-invalid");
  $("#userModalTitle").text("Edit User");
  userModalInstance.show();
}

// -- Save (create or update) --

function saveUser() {
  const id       = $("#userEditId").val();
  const name     = $("#userName").val().trim();
  const email    = $("#userEmail").val().trim();
  const role     = $("#userRole").val();
  const password = $("#userPassword").val();

  let valid = true;
  if (!name)                             { $("#userName").addClass("is-invalid");     valid = false; }
  if (!email || !email.endsWith("@login.com")) { $("#userEmail").addClass("is-invalid"); valid = false; }
  if (!role)                             { $("#userRole").addClass("is-invalid");     valid = false; }
  if (!password || password.length < 6) { $("#userPassword").addClass("is-invalid"); valid = false; }
  if (!valid) return;

  $(".is-invalid").removeClass("is-invalid");

  const existing = Store.findUserByEmail(email);
  if (existing && existing.id !== id) {
    $("#userEmail").addClass("is-invalid");
    showToast("That email is already in use.", "danger");
    return;
  }

  if (id) {
    const user = Store.getUsers().find(function(u) { return u.id === id; });
    user.name = name; user.email = email; user.role = role; user.password = password;
    Store.updateUser(user);
    showToast("User updated!", "success");
  } else {
    Store.addUser(new User(Store.generateId("user"), name, email, password, role));
    showToast("User added!", "success");
  }

  userModalInstance.hide();
  renderUsers();
}

// -- Delete --

function deleteUser(id) {
  const current = Store.getCurrentUser();
  if (current && current.id === id) {
    showToast("You cannot delete your own account.", "danger");
    return;
  }

  const user = Store.getUsers().find(function(u) { return u.id === id; });
  if (!user) return;

  confirmDelete(
    'Delete user "' + user.name + '"? This cannot be undone.',
    function() {
      Store.deleteUser(id);
      renderUsers();
      showToast("User deleted.", "warning");
      deleteModalInstance.hide();
    }
  );
}
