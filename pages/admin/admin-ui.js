/* ==========================================================================
   VectorSpace – Admin UI Controller (pages/admin/admin-ui.js)
   Owner: SV3 (Tạ Phùng Phú Quang)
   Branch: feature/rebuild-ui-admin
   Handles Mốc 2 UI interactions (query tab switching, theme toggle, mobile
   drawer, filter/search preview, mandatory-reason modal validation, UI state
   chips, AI mini-chat preview). Mốc 3 will wire data to SV2's Mock API.
   ========================================================================== */

(function () {
  "use strict";

  const THEME_STORAGE_KEY = "vectorspace-theme";

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function initThemeToggle() {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme === "dark" || savedTheme === "light") {
      document.documentElement.setAttribute("data-theme", savedTheme);
    }

    const toggleBtn = document.getElementById("themeToggleBtn");
    if (!toggleBtn) return;

    toggleBtn.addEventListener("click", function () {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem(THEME_STORAGE_KEY, next);
    });
  }

  function initMobileNav() {
    const toggleBtn = document.getElementById("mobileNavToggle");
    const drawer = document.getElementById("mobileNavDrawer");
    if (!toggleBtn || !drawer) return;

    toggleBtn.addEventListener("click", function () {
      const isOpen = drawer.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  function syncActiveViewFromQuery() {
    const pageType = document.body.getAttribute("data-admin-page");
    const params = new URLSearchParams(window.location.search);
    const muc = params.get("muc");

    let activeKey = "tong-quan";
    if (pageType === "dashboard") {
      activeKey = muc === "he-thong" ? "he-thong" : "tong-quan";
    } else if (pageType === "users") {
      if (muc === "lop-hoc") activeKey = "lop-hoc";
      else if (muc === "phan-quyen") activeKey = "phan-quyen";
      else activeKey = "tai-khoan";
    } else if (pageType === "courses") {
      activeKey = "noi-dung";
    }

    document.querySelectorAll("[data-section-key]").forEach(function (sec) {
      sec.hidden = sec.getAttribute("data-section-key") !== activeKey;
    });

    document.querySelectorAll("[data-nav-key]").forEach(function (link) {
      const isActive = link.getAttribute("data-nav-key") === activeKey;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    const pageTitles = {
      "tong-quan": "Tổng quan quản trị – VectorSpace",
      "he-thong": "Cấu hình hệ thống & Nhật ký – VectorSpace",
      "tai-khoan": "Quản lý tài khoản – VectorSpace",
      "lop-hoc": "Danh mục lớp học chuẩn – VectorSpace",
      "phan-quyen": "Phân quyền 4 vai trò – VectorSpace",
      "noi-dung": "Nội dung học tập & Bộ học liệu – VectorSpace"
    };
    if (pageTitles[activeKey]) {
      document.title = pageTitles[activeKey];
    }
  }

  function showStateBox(boxEl, state, htmlMessage) {
    if (!boxEl) return;
    boxEl.setAttribute("data-state", state);
    boxEl.innerHTML = htmlMessage;
    boxEl.hidden = false;
  }

  function hideStateBox(boxEl) {
    if (!boxEl) return;
    boxEl.hidden = true;
    boxEl.innerHTML = "";
  }

  function initStatePreviewChips() {
    document.querySelectorAll("[data-preview-state]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        const target = chip.getAttribute("data-target");
        const state = chip.getAttribute("data-preview-state");

        document
          .querySelectorAll('[data-preview-state][data-target="' + target + '"]')
          .forEach(function (btn) {
            btn.classList.toggle("is-active", btn === chip);
          });

        let stateBox = null;
        let tableWrap = null;
        if (target === "dashboard") {
          stateBox = document.getElementById("dashboardStateBox");
          tableWrap = document.getElementById("activityTableWrap");
        } else if (target === "users") {
          stateBox = document.getElementById("usersStateBox");
          tableWrap = document.getElementById("usersTableWrap");
        } else if (target === "courses") {
          stateBox = document.getElementById("coursesStateBox");
          tableWrap = document.getElementById("coursesTableWrap");
        }

        if (!stateBox || !tableWrap) return;

        if (state === "normal") {
          hideStateBox(stateBox);
          tableWrap.hidden = false;
        } else if (state === "loading") {
          tableWrap.hidden = true;
          showStateBox(
            stateBox,
            "loading",
            '<span><span class="admin-spinner" aria-hidden="true"></span>Đang tải dữ liệu từ hệ thống VectorSpace...</span>'
          );
        } else if (state === "empty") {
          tableWrap.hidden = true;
          showStateBox(
            stateBox,
            "empty",
            "<span>Chưa có bản ghi nào phù hợp với điều kiện lọc hiện tại.</span>"
          );
        } else if (state === "error") {
          tableWrap.hidden = true;
          showStateBox(
            stateBox,
            "error",
            '<span>Không thể kết nối Mock API. Vui lòng thử lại sau khi hoàn tất API contract Mốc 3.</span><button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" data-retry-target="' +
              target +
              '">Thử lại</button>'
          );
          const retryBtn = stateBox.querySelector("[data-retry-target]");
          if (retryBtn) {
            retryBtn.addEventListener("click", function () {
              const normalChip = document.querySelector(
                '[data-preview-state="normal"][data-target="' + target + '"]'
              );
              if (normalChip) normalChip.click();
            });
          }
        }
      });
    });
  }

  /* Page 1: Dashboard & System Config */
  function initDashboardPage() {
    if (document.body.getAttribute("data-admin-page") !== "dashboard") return;

    const searchInput = document.getElementById("logSearchInput");
    const actorFilter = document.getElementById("logActorFilter");
    const tbody = document.getElementById("activityLogBody");
    const countText = document.getElementById("logCountText");
    const stateBox = document.getElementById("dashboardStateBox");
    const tableWrap = document.getElementById("activityTableWrap");

    function filterLogs() {
      if (!tbody) return;
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const actor = actorFilter ? actorFilter.value : "all";
      const rows = Array.from(tbody.querySelectorAll("tr"));
      let visible = 0;

      rows.forEach(function (row) {
        const text = row.textContent.toLowerCase();
        const rowActor = row.getAttribute("data-actor") || "";
        const show = (!query || text.indexOf(query) !== -1) && (actor === "all" || rowActor === actor);
        row.hidden = !show;
        if (show) visible += 1;
      });

      if (countText) countText.textContent = "Hiển thị " + visible + " hoạt động";

      if (visible === 0) {
        if (tableWrap) tableWrap.hidden = true;
        showStateBox(stateBox, "empty", "<span>Không tìm thấy hoạt động nào khớp với từ khóa đã nhập.</span>");
      } else {
        if (tableWrap) tableWrap.hidden = false;
        hideStateBox(stateBox);
      }
    }

    if (searchInput) searchInput.addEventListener("input", filterLogs);
    if (actorFilter) actorFilter.addEventListener("change", filterLogs);

    const configForm = document.getElementById("systemConfigForm");
    const configFeedback = document.getElementById("systemConfigFeedback");
    const platformNameInput = document.getElementById("platformNameInput");

    if (configForm && configFeedback && platformNameInput) {
      configForm.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!platformNameInput.value.trim()) {
          showStateBox(
            configFeedback,
            "error",
            "<span>Vui lòng nhập tên hiển thị nền tảng trước khi lưu cấu hình.</span>"
          );
          platformNameInput.focus();
          return;
        }
        showStateBox(
          configFeedback,
          "success",
          "<span>✓ Đã lưu cấu hình hệ thống (chế độ xem trước Mốc 2). Thay đổi sẽ đồng bộ với Mock API ở Mốc 3.</span>"
        );
      });
    }
  }

  /* Page 2: Admin Users, Classes & Role Permissions */
  function initUsersPage() {
    if (document.body.getAttribute("data-admin-page") !== "users") return;

    const searchInput = document.getElementById("userSearchInput");
    const roleFilter = document.getElementById("userRoleFilter");
    const statusFilter = document.getElementById("userStatusFilter");
    const usersBody = document.getElementById("usersTableBody");
    const usersCount = document.getElementById("usersCountText");
    const usersStateBox = document.getElementById("usersStateBox");
    const usersTableWrap = document.getElementById("usersTableWrap");

    function filterUsers() {
      if (!usersBody) return;
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const role = roleFilter ? roleFilter.value : "all";
      const status = statusFilter ? statusFilter.value : "all";
      const rows = Array.from(usersBody.querySelectorAll("tr"));
      let visible = 0;

      rows.forEach(function (row) {
        const text = row.textContent.toLowerCase();
        const rowRole = row.getAttribute("data-role") || "";
        const rowStatus = row.getAttribute("data-status") || "";
        const show =
          (!query || text.indexOf(query) !== -1) &&
          (role === "all" || rowRole === role) &&
          (status === "all" || rowStatus === status);
        row.hidden = !show;
        if (show) visible += 1;
      });

      if (usersCount) usersCount.textContent = "Hiển thị " + visible + " tài khoản";

      if (visible === 0) {
        if (usersTableWrap) usersTableWrap.hidden = true;
        showStateBox(usersStateBox, "empty", "<span>Không có tài khoản nào phù hợp với điều kiện tìm kiếm/lọc.</span>");
      } else {
        if (usersTableWrap) usersTableWrap.hidden = false;
        hideStateBox(usersStateBox);
      }
    }

    if (searchInput) searchInput.addEventListener("input", filterUsers);
    if (roleFilter) roleFilter.addEventListener("change", filterUsers);
    if (statusFilter) statusFilter.addEventListener("change", filterUsers);

    const editModal = document.getElementById("editUserModal");
    const editForm = document.getElementById("editUserForm");
    const editNameEl = document.getElementById("editUserName");
    const editStatusEl = document.getElementById("editUserStatus");
    const editClassEl = document.getElementById("editUserClass");
    const editReasonEl = document.getElementById("editUserReason");
    const editErrorBox = document.getElementById("editUserFeedback");
    let currentEditRow = null;

    if (usersBody && editModal) {
      usersBody.addEventListener("click", function (event) {
        const btn = event.target.closest("[data-open-edit-user]");
        if (!btn) return;
        currentEditRow = btn.closest("tr");
        if (!currentEditRow) return;

        if (editNameEl) editNameEl.value = currentEditRow.getAttribute("data-name") || "";
        if (editStatusEl) editStatusEl.value = currentEditRow.getAttribute("data-status") || "Hoạt động";
        if (editClassEl) editClassEl.value = currentEditRow.getAttribute("data-class") || "";
        if (editReasonEl) editReasonEl.value = "";
        hideStateBox(editErrorBox);
        editModal.hidden = false;
        if (editReasonEl) editReasonEl.focus();
      });
    }

    if (editForm && editModal) {
      editForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const reason = editReasonEl ? editReasonEl.value.trim() : "";
        if (reason.length < 8) {
          showStateBox(
            editErrorBox,
            "error",
            "<span>Bắt buộc nhập lý do chính đáng (tối thiểu 8 ký tự) để ghi vào Nhật ký hoạt động.</span>"
          );
          if (editReasonEl) editReasonEl.focus();
          return;
        }

        if (currentEditRow && editStatusEl && editClassEl) {
          const newStatus = editStatusEl.value;
          const newClass = editClassEl.value.trim() || "Chưa gán lớp";
          currentEditRow.setAttribute("data-status", newStatus);
          currentEditRow.setAttribute("data-class", newClass);
          const cells = currentEditRow.querySelectorAll("td");
          if (cells[3]) cells[3].textContent = newClass;
          if (cells[4]) {
            let badgeClass = "vs-badge--mint";
            if (newStatus === "Chờ duyệt") badgeClass = "vs-badge--orange";
            else if (newStatus === "Vô hiệu hóa" || newStatus === "Bị từ chối") badgeClass = "vs-badge--red";
            else if (currentEditRow.getAttribute("data-role") === "Giảng viên") badgeClass = "vs-badge--blue";
            cells[4].innerHTML = '<span class="vs-badge ' + badgeClass + '">' + escapeHtml(newStatus) + "</span>";
          }
        }

        editModal.hidden = true;
        showStateBox(
          usersStateBox,
          "success",
          "<span>✓ Đã cập nhật tài khoản và ghi nhận lý do vào nhật ký quản trị (xem trước Mốc 2).</span>"
        );
      });
    }

    const createModal = document.getElementById("createUserModal");
    const openCreateBtn = document.getElementById("openCreateUserBtn");
    const createForm = document.getElementById("createUserForm");
    const createFeedback = document.getElementById("createUserFeedback");

    if (openCreateBtn && createModal) {
      openCreateBtn.addEventListener("click", function () {
        hideStateBox(createFeedback);
        if (createForm) createForm.reset();
        createModal.hidden = false;
      });
    }

    if (createForm && createModal && usersBody) {
      createForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const name = document.getElementById("newUserName").value.trim();
        const email = document.getElementById("newUserEmail").value.trim();
        const role = document.getElementById("newUserRole").value;
        const classInfo = document.getElementById("newUserClass").value.trim() || "Chờ gán lớp";

        if (!name || !email || email.indexOf("@") === -1) {
          showStateBox(createFeedback, "error", "<span>Vui lòng nhập đầy đủ họ tên và email hợp lệ.</span>");
          return;
        }

        const badgeClass = role === "Giảng viên" ? "vs-badge--blue" : "vs-badge--mint";
        const tr = document.createElement("tr");
        tr.setAttribute("data-name", name);
        tr.setAttribute("data-role", role);
        tr.setAttribute("data-status", "Hoạt động");
        tr.setAttribute("data-class", classInfo);
        tr.innerHTML =
          "<td>" +
          escapeHtml(name) +
          "</td><td>" +
          escapeHtml(email) +
          "</td><td>" +
          escapeHtml(role) +
          "</td><td>" +
          escapeHtml(classInfo) +
          '</td><td><span class="vs-badge ' +
          badgeClass +
          '">Hoạt động</span></td><td><button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" data-open-edit-user>Duyệt · Sửa (Có lý do)</button></td>';
        usersBody.prepend(tr);
        createModal.hidden = true;
        filterUsers();
        showStateBox(
          usersStateBox,
          "success",
          "<span>✓ Đã tạo tài khoản mới <strong>" + escapeHtml(name) + "</strong> (dữ liệu tạm Mốc 2).</span>"
        );
      });
    }

    const classSearch = document.getElementById("classSearchInput");
    const classBody = document.getElementById("classesTableBody");
    const classStateBox = document.getElementById("classesStateBox");
    const openAddClassBtn = document.getElementById("openAddClassBtn");
    const addClassModal = document.getElementById("addClassModal");
    const addClassForm = document.getElementById("addClassForm");
    const addClassFeedback = document.getElementById("addClassFeedback");

    if (classSearch && classBody) {
      classSearch.addEventListener("input", function () {
        const q = classSearch.value.trim().toLowerCase();
        let visible = 0;
        Array.from(classBody.querySelectorAll("tr")).forEach(function (row) {
          const show = !q || row.textContent.toLowerCase().indexOf(q) !== -1;
          row.hidden = !show;
          if (show) visible += 1;
        });
        if (visible === 0) {
          showStateBox(classStateBox, "empty", "<span>Không tìm thấy lớp học chuẩn phù hợp.</span>");
        } else {
          hideStateBox(classStateBox);
        }
      });
    }

    if (openAddClassBtn && addClassModal) {
      openAddClassBtn.addEventListener("click", function () {
        hideStateBox(addClassFeedback);
        if (addClassForm) addClassForm.reset();
        addClassModal.hidden = false;
      });
    }

    if (addClassForm && addClassModal && classBody) {
      addClassForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const code = document.getElementById("newClassCode").value.trim();
        const title = document.getElementById("newClassTitle").value.trim();
        const teacher = document.getElementById("newClassTeacher").value.trim();

        if (!code || !title || !teacher) {
          showStateBox(addClassFeedback, "error", "<span>Vui lòng nhập đầy đủ mã lớp, tên lớp và giảng viên phụ trách.</span>");
          return;
        }

        const tr = document.createElement("tr");
        tr.innerHTML =
          "<td>" +
          escapeHtml(code) +
          "</td><td>" +
          escapeHtml(title) +
          "</td><td>" +
          escapeHtml(teacher) +
          '</td><td>0 SV</td><td><span class="vs-badge vs-badge--mint">Đang mở</span></td>';
        classBody.prepend(tr);
        addClassModal.hidden = true;
        showStateBox(
          classStateBox,
          "success",
          "<span>✓ Đã thêm lớp học chuẩn <strong>" + escapeHtml(code) + "</strong> (chế độ xem trước Mốc 2).</span>"
        );
      });
    }

    const openPermBtn = document.getElementById("openPermissionModalBtn");
    const permModal = document.getElementById("permissionPolicyModal");
    if (openPermBtn && permModal) {
      openPermBtn.addEventListener("click", function () {
        permModal.hidden = false;
      });
    }
  }

  /* Page 3: Admin Courses & Content Structure */
  function initCoursesPage() {
    if (document.body.getAttribute("data-admin-page") !== "courses") return;

    const searchInput = document.getElementById("courseSearchInput");
    const statusFilter = document.getElementById("courseStatusFilter");
    const ownerFilter = document.getElementById("courseOwnerFilter");
    const coursesBody = document.getElementById("coursesTableBody");
    const coursesCount = document.getElementById("coursesCountText");
    const coursesStateBox = document.getElementById("coursesStateBox");
    const coursesTableWrap = document.getElementById("coursesTableWrap");

    function filterCourses() {
      if (!coursesBody) return;
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const status = statusFilter ? statusFilter.value : "all";
      const owner = ownerFilter ? ownerFilter.value : "all";
      const rows = Array.from(coursesBody.querySelectorAll("tr"));
      let visible = 0;

      rows.forEach(function (row) {
        const text = row.textContent.toLowerCase();
        const rowStatus = row.getAttribute("data-status") || "";
        const rowOwner = row.getAttribute("data-owner") || "";
        const show =
          (!query || text.indexOf(query) !== -1) &&
          (status === "all" || rowStatus === status) &&
          (owner === "all" || rowOwner === owner);
        row.hidden = !show;
        if (show) visible += 1;
      });

      if (coursesCount) coursesCount.textContent = "Hiển thị " + visible + " khóa học / bộ học liệu";

      if (visible === 0) {
        if (coursesTableWrap) coursesTableWrap.hidden = true;
        showStateBox(coursesStateBox, "empty", "<span>Không tìm thấy khóa học hoặc bộ học liệu nào phù hợp.</span>");
      } else {
        if (coursesTableWrap) coursesTableWrap.hidden = false;
        hideStateBox(coursesStateBox);
      }
    }

    if (searchInput) searchInput.addEventListener("input", filterCourses);
    if (statusFilter) statusFilter.addEventListener("change", filterCourses);
    if (ownerFilter) ownerFilter.addEventListener("change", filterCourses);

    const manageBtn = document.getElementById("scrollToCatalogBtn");
    const catalogSection = document.getElementById("courseCatalogSection");
    if (manageBtn && catalogSection) {
      manageBtn.addEventListener("click", function () {
        catalogSection.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    const createCourseModal = document.getElementById("courseModal");
    const openCourseBtn = document.getElementById("openCreateCourseBtn");
    const courseForm = document.getElementById("courseForm");
    const courseFeedback = document.getElementById("courseModalFeedback");
    const courseModalTitle = document.getElementById("courseModalTitle");
    let editingCourseRow = null;

    if (openCourseBtn && createCourseModal) {
      openCourseBtn.addEventListener("click", function () {
        editingCourseRow = null;
        if (courseModalTitle) courseModalTitle.textContent = "Tạo khóa học / Bộ học liệu mới";
        if (courseForm) courseForm.reset();
        hideStateBox(courseFeedback);
        createCourseModal.hidden = false;
      });
    }

    if (coursesBody && createCourseModal) {
      coursesBody.addEventListener("click", function (event) {
        const editBtn = event.target.closest("[data-edit-course]");
        if (!editBtn) return;
        editingCourseRow = editBtn.closest("tr");
        if (!editingCourseRow) return;

        if (courseModalTitle) courseModalTitle.textContent = "Chỉnh sửa thông tin khóa học";
        document.getElementById("courseCodeInput").value = editingCourseRow.getAttribute("data-code") || "";
        document.getElementById("courseNameInput").value = editingCourseRow.getAttribute("data-title") || "";
        document.getElementById("courseOwnerInput").value = editingCourseRow.getAttribute("data-owner") || "";
        document.getElementById("courseChaptersInput").value = editingCourseRow.getAttribute("data-chapters") || "";
        document.getElementById("courseStatusInput").value = editingCourseRow.getAttribute("data-status") || "Đang mở";
        hideStateBox(courseFeedback);
        createCourseModal.hidden = false;
      });
    }

    if (courseForm && createCourseModal && coursesBody) {
      courseForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const code = document.getElementById("courseCodeInput").value.trim();
        const title = document.getElementById("courseNameInput").value.trim();
        const owner = document.getElementById("courseOwnerInput").value.trim();
        const chapters = document.getElementById("courseChaptersInput").value.trim() || "1 chương";
        const status = document.getElementById("courseStatusInput").value;

        if (!code || !title || !owner) {
          showStateBox(
            courseFeedback,
            "error",
            "<span>Vui lòng nhập đầy đủ mã học phần, tên khóa học và người phụ trách.</span>"
          );
          return;
        }

        const badgeClass =
          status === "Đang mở"
            ? "vs-badge--mint"
            : status === "Bản nháp"
            ? "vs-badge--orange"
            : "vs-badge--neutral";

        if (editingCourseRow) {
          editingCourseRow.setAttribute("data-code", code);
          editingCourseRow.setAttribute("data-title", title);
          editingCourseRow.setAttribute("data-owner", owner);
          editingCourseRow.setAttribute("data-chapters", chapters);
          editingCourseRow.setAttribute("data-status", status);
          const cells = editingCourseRow.querySelectorAll("td");
          if (cells[0]) cells[0].textContent = code;
          if (cells[1]) cells[1].textContent = title;
          if (cells[2]) cells[2].textContent = owner;
          if (cells[3]) cells[3].textContent = chapters;
          if (cells[4]) cells[4].innerHTML = '<span class="vs-badge ' + badgeClass + '">' + escapeHtml(status) + "</span>";
        } else {
          const tr = document.createElement("tr");
          tr.setAttribute("data-code", code);
          tr.setAttribute("data-title", title);
          tr.setAttribute("data-owner", owner);
          tr.setAttribute("data-chapters", chapters);
          tr.setAttribute("data-status", status);
          tr.innerHTML =
            "<td>" +
            escapeHtml(code) +
            "</td><td>" +
            escapeHtml(title) +
            "</td><td>" +
            escapeHtml(owner) +
            "</td><td>" +
            escapeHtml(chapters) +
            '</td><td><span class="vs-badge ' +
            badgeClass +
            '">' +
            escapeHtml(status) +
            '</span></td><td><div class="admin-cell-actions"><button type="button" class="vs-btn vs-btn-secondary vs-btn-sm" data-edit-course>Chỉnh sửa</button><a class="vs-btn vs-btn-secondary vs-btn-sm" href="../guest/courses.html">Xem công khai</a></div></td>';
          coursesBody.prepend(tr);
        }

        createCourseModal.hidden = true;
        filterCourses();
        showStateBox(
          coursesStateBox,
          "success",
          "<span>✓ Đã lưu thông tin khóa học <strong>" + escapeHtml(code) + "</strong> (chế độ xem trước Mốc 2).</span>"
        );
      });
    }
  }

  function initModals() {
    document.addEventListener("click", function (event) {
      const closeBtn = event.target.closest("[data-close-modal]");
      if (closeBtn) {
        const backdrop = closeBtn.closest(".admin-modal-backdrop");
        if (backdrop) backdrop.hidden = true;
        return;
      }
      if (event.target.classList.contains("admin-modal-backdrop")) {
        event.target.hidden = true;
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      document.querySelectorAll(".admin-modal-backdrop").forEach(function (m) {
        m.hidden = true;
      });
      const aiPanel = document.getElementById("aiChatPanel");
      const aiToggle = document.getElementById("aiChatToggleBtn");
      if (aiPanel && !aiPanel.hidden) {
        aiPanel.hidden = true;
        if (aiToggle) aiToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  function initAiChatPreview() {
    const toggleBtn = document.getElementById("aiChatToggleBtn");
    const closeBtn = document.getElementById("aiChatCloseBtn");
    const panel = document.getElementById("aiChatPanel");
    const form = document.getElementById("aiChatForm");
    const input = document.getElementById("aiChatInput");
    const messages = document.getElementById("aiChatMessages");
    if (!toggleBtn || !panel) return;

    let currentMode = "Gợi mở tư duy";

    function togglePanel(forceOpen) {
      const willOpen = typeof forceOpen === "boolean" ? forceOpen : panel.hidden;
      panel.hidden = !willOpen;
      toggleBtn.setAttribute("aria-expanded", String(willOpen));
      if (willOpen && input) input.focus();
    }

    toggleBtn.addEventListener("click", function () {
      togglePanel();
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        togglePanel(false);
      });
    }

    panel.querySelectorAll("[data-ai-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentMode = btn.getAttribute("data-ai-mode") || "Gợi mở tư duy";
        panel.querySelectorAll("[data-ai-mode]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
      });
    });

    function appendSampleReply(promptText) {
      if (!messages) return;
      const userBubble = document.createElement("div");
      userBubble.className = "ai-msg-user";
      userBubble.textContent = promptText;
      messages.appendChild(userBubble);

      const botBubble = document.createElement("div");
      botBubble.className = "ai-msg-bot";
      botBubble.textContent =
        "[" +
        currentMode +
        "] Dữ liệu hỏi đáp mẫu Mốc 2: Quản trị viên theo dõi tổng quan, quản lý tài khoản (bắt buộc ghi lý do), lớp học chuẩn, phân quyền và cấu trúc bộ học liệu.";
      messages.appendChild(botBubble);
      messages.scrollTop = messages.scrollHeight;
    }

    panel.querySelectorAll("[data-ai-prompt]").forEach(function (quickBtn) {
      quickBtn.addEventListener("click", function () {
        const text = quickBtn.getAttribute("data-ai-prompt") || "";
        if (text) appendSampleReply(text);
      });
    });

    if (form && input) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        const text = input.value.trim();
        if (!text) return;
        appendSampleReply(text);
        input.value = "";
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initMobileNav();
    syncActiveViewFromQuery();
    initStatePreviewChips();
    initDashboardPage();
    initUsersPage();
    initCoursesPage();
    initModals();
    initAiChatPreview();
  });
})();
