// js/app.js - Main Application Logic

document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.getElementById('sidebar');
    const toggleBtn = document.getElementById('toggle-sidebar');
    const navItems = document.querySelectorAll('.nav-item');
    const contentWrapper = document.getElementById('content-wrapper');
    const pageTitle = document.getElementById('page-title');

    // Toggle Sidebar
    toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
    });

    // Populate global account switcher
    const switcher = document.getElementById('global-account-switcher');
    if (switcher) {
        switcher.innerHTML = mockData.users.map(u => `<option value="${u.id}" ${mockData.currentUser.id === u.id ? 'selected' : ''}>${u.levelName} - ${u.name}</option>`).join('');
        switcher.addEventListener('change', (e) => {
            const selectedUser = mockData.users.find(u => u.id === e.target.value);
            if (selectedUser) {
                mockData.currentUser = selectedUser;

                // Refresh notification badge on user swap
                if (window.updateNotificationUI) {
                    window.updateNotificationUI();
                }

                // Re-render current active view
                const activeNav = document.querySelector('.nav-item.active');
                if (activeNav) {
                    const target = activeNav.getAttribute('data-target');
                    renderView(target);
                }
            }
        });
    }

    // Close custom dropdowns on outside click
    document.addEventListener('click', () => {
        document.querySelectorAll('.custom-dropdown .dropdown-menu').forEach(menu => {
            menu.style.display = 'none';
        });
    });

    window.togglePhoiHop = function(checkbox, event) {
        if (event) event.stopPropagation();
        const parent = checkbox.closest('.custom-dropdown');
        if (!parent) return;

        if (checkbox.value === 'Tất cả đơn vị') {
            const isChecked = checkbox.checked;
            parent.querySelectorAll('.phoi-hop-item').forEach(cb => {
                if (cb.value !== 'Tất cả đơn vị') cb.checked = isChecked;
            });
        } else {
            if (!checkbox.checked) {
                const selectAllCb = parent.querySelector('.phoi-hop-item[value="Tất cả đơn vị"]');
                if (selectAllCb) selectAllCb.checked = false;
            } else {
                const allNormal = Array.from(parent.querySelectorAll('.phoi-hop-item')).filter(cb => cb.value !== 'Tất cả đơn vị');
                if (allNormal.length > 0 && allNormal.every(cb => cb.checked)) {
                    const selectAllCb = parent.querySelector('.phoi-hop-item[value="Tất cả đơn vị"]');
                    if (selectAllCb) selectAllCb.checked = true;
                }
            }
        }
        
        const triggerSpan = parent.querySelector('.dropdown-trigger span');
        let displayText = 'Chọn đơn vị...';
        const selectAllCb = parent.querySelector('.phoi-hop-item[value="Tất cả đơn vị"]');
        
        if (selectAllCb && selectAllCb.checked) {
            displayText = 'Tất cả đơn vị';
        } else {
            const checkedValues = Array.from(parent.querySelectorAll('.phoi-hop-item:checked'))
                .filter(cb => cb.value !== 'Tất cả đơn vị')
                .map(cb => cb.value);
            if (checkedValues.length > 0) {
                displayText = checkedValues.join(', ');
            }
        }
        
        triggerSpan.textContent = displayText;
        parent.querySelector('.dropdown-trigger').title = displayText;
    };

    // Submenu variables
    window.m1ActiveSubTab = 'coquan';
    window.m2ActiveSubTab = 'linhvuc';
    window.m4ActiveSubTab = 'nhap_hd';

    // Submenu-item clicks
    document.querySelectorAll('.submenu-item').forEach(subItem => {
        subItem.addEventListener('click', (e) => {
            e.stopPropagation();
            
            // Find parent submenu container
            const container = subItem.closest('.submenu-container');
            const parentId = container.id; // e.g. submenu-module1, submenu-module2, submenu-module4
            
            // Highlight active submenu item only within this submenu container
            container.querySelectorAll('.submenu-item').forEach(s => s.classList.remove('active'));
            subItem.classList.add('active');

            // Highlight parent nav item
            navItems.forEach(n => n.classList.remove('active'));
            let targetModule = 'module1';
            if (parentId === 'submenu-module2') targetModule = 'module2';
            if (parentId === 'submenu-module4') targetModule = 'module4';
            if (parentId === 'submenu-module5') targetModule = 'module5';
            const parentNav = document.getElementById(`nav-${targetModule}`);
            if (parentNav) parentNav.classList.add('active');

            const subTarget = subItem.getAttribute('data-sub');
            if (targetModule === 'module1') {
                window.m1ActiveSubTab = subTarget;
            } else if (targetModule === 'module2') {
                window.m2ActiveSubTab = subTarget;
            } else if (targetModule === 'module4') {
                window.m4ActiveSubTab = subTarget;
            } else if (targetModule === 'module5') {
                window.m5ActiveTab = subTarget;
            }
            
            const parentTitle = parentNav.querySelector('span').innerText;
            const subTitle = subItem.innerText.trim();
            pageTitle.innerText = `${parentTitle} › ${subTitle}`;
            
            renderView(targetModule);
        });
    });

    // Navigation
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const target = item.getAttribute('data-target');
            
            // Handle submenu toggle for Module 1
            if (target === 'module1') {
                const submenu = document.getElementById('submenu-module1');
                const arrow = item.querySelector('.submenu-arrow');
                if (submenu) {
                    const isCollapsed = submenu.style.display === 'none';
                    if (isCollapsed) {
                        submenu.style.display = 'block';
                        if (arrow) arrow.style.transform = 'rotate(180deg)';
                    } else {
                        submenu.style.display = 'none';
                        if (arrow) arrow.style.transform = 'rotate(0deg)';
                    }
                }
                
                // Submenu items will only be highlighted when explicitly clicked
                document.querySelectorAll('#submenu-module1 .submenu-item').forEach(s => s.classList.remove('active'));

                // Set parent active
                navItems.forEach(n => n.classList.remove('active'));
                item.classList.add('active');

                // Render active sub-view
                renderView('module1');
                const subItemActive = document.querySelector(`#submenu-module1 .submenu-item[data-sub="${window.m1ActiveSubTab}"]`);
                const subTitle = subItemActive ? subItemActive.innerText.trim() : 'Kế hoạch triển khai của cơ quan';
                pageTitle.innerText = `${item.querySelector('span').innerText} › ${subTitle}`;
                return;
            }

            // Handle submenu toggle for Module 2
            if (target === 'module2') {
                const submenu = document.getElementById('submenu-module2');
                const arrow = item.querySelector('.submenu-arrow');
                if (submenu) {
                    const isCollapsed = submenu.style.display === 'none';
                    if (isCollapsed) {
                        submenu.style.display = 'block';
                        if (arrow) arrow.style.transform = 'rotate(180deg)';
                    } else {
                        submenu.style.display = 'none';
                        if (arrow) arrow.style.transform = 'rotate(0deg)';
                    }
                }
                
                // Submenu items will only be highlighted when explicitly clicked
                document.querySelectorAll('#submenu-module2 .submenu-item').forEach(s => s.classList.remove('active'));

                // Set parent active
                navItems.forEach(n => n.classList.remove('active'));
                item.classList.add('active');

                // Render active sub-view
                renderView('module2');
                const subItemActive = document.querySelector(`#submenu-module2 .submenu-item[data-sub="${window.m2ActiveSubTab}"]`);
                const subTitle = subItemActive ? subItemActive.innerText.trim() : 'Lĩnh vực trọng tâm, liên ngành';
                pageTitle.innerText = `${item.querySelector('span').innerText} › ${subTitle}`;
                return;
            }

            // Handle submenu toggle for Module 4
            if (target === 'module4') {
                const submenu = document.getElementById('submenu-module4');
                const arrow = item.querySelector('.submenu-arrow');
                if (submenu) {
                    const isCollapsed = submenu.style.display === 'none';
                    if (isCollapsed) {
                        submenu.style.display = 'block';
                        if (arrow) arrow.style.transform = 'rotate(180deg)';
                    } else {
                        submenu.style.display = 'none';
                        if (arrow) arrow.style.transform = 'rotate(0deg)';
                    }
                }
                
                // Submenu items will only be highlighted when explicitly clicked
                document.querySelectorAll('#submenu-module4 .submenu-item').forEach(s => s.classList.remove('active'));

                // Set parent active
                navItems.forEach(n => n.classList.remove('active'));
                item.classList.add('active');

                // Render active sub-view
                renderView('module4');
                const subItemActive = document.querySelector(`#submenu-module4 .submenu-item[data-sub="${window.m4ActiveSubTab}"]`);
                const subTitle = subItemActive ? subItemActive.innerText.trim() : 'Nhập hướng dẫn áp dụng';
                pageTitle.innerText = `${item.querySelector('span').innerText} › ${subTitle}`;
                return;
            }

            // Handle submenu toggle for Module 5
            if (target === 'module5') {
                const submenu = document.getElementById('submenu-module5');
                const arrow = item.querySelector('.submenu-arrow');
                if (submenu) {
                    const isCollapsed = submenu.style.display === 'none';
                    if (isCollapsed) {
                        submenu.style.display = 'block';
                        if (arrow) arrow.style.transform = 'rotate(180deg)';
                    } else {
                        submenu.style.display = 'none';
                        if (arrow) arrow.style.transform = 'rotate(0deg)';
                    }
                }
                
                // Submenu items will only be highlighted when explicitly clicked
                document.querySelectorAll('#submenu-module5 .submenu-item').forEach(s => s.classList.remove('active'));

                // Set parent active
                navItems.forEach(n => n.classList.remove('active'));
                item.classList.add('active');

                // Render active sub-view
                renderView('module5');
                const subItemActive = document.querySelector(`#submenu-module5 .submenu-item[data-sub="${window.m5ActiveTab}"]`);
                const subTitle = subItemActive ? subItemActive.innerText.trim() : 'Tiền kiểm';
                pageTitle.innerText = `${item.querySelector('span').innerText} › ${subTitle}`;
                return;
            }

            // Collapse submenus for other views
            ['module1', 'module2', 'module4', 'module5'].forEach(mod => {
                const submenu = document.getElementById(`submenu-${mod}`);
                const arrow = document.querySelector(`#nav-${mod} .submenu-arrow`);
                if (submenu) {
                    submenu.style.display = 'none';
                    if (arrow) arrow.style.transform = 'rotate(0deg)';
                }
            });

            // Update active state
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');

            // Render View
            const title = item.querySelector('span').innerText;
            pageTitle.innerText = title;
            renderView(target);
        });
    });

    // Initial Render
    renderView('dashboard');
    checkAlerts();

    function renderView(viewName) {
        contentWrapper.innerHTML = ''; // Clear current content
        contentWrapper.className = 'content-wrapper animate-fade-in';

        // Force reflow for animation
        void contentWrapper.offsetWidth;

        switch (viewName) {
            case 'dashboard':
                renderDashboardView();
                break;
            case 'module1':
                renderModule1View();
                break;
            case 'module2':
                renderModule2View();
                break;
            case 'module3':
                renderModule3View();
                break;
            case 'module4':
                renderModule4View();
                break;
            case 'module5':
                renderModule5View();
                break;
            case 'thuthap':
                renderThuThapView();
                break;
            case 'rbac':
                renderRBACView();
                break;
            case 'workflow':
                renderWorkflowView();
                break;
        }
    }
    window.renderView = renderView;
    window.renderModule1View = function () { renderModule1View(); };
    window.renderModule2View = function () { renderModule2View(); };
    window.renderModule3View = function () { renderModule3View(); };

    function formatDate(value) {
        if (!value) return 'N/A';
        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return value;
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = String(date.getFullYear());
        return `${day}/${month}/${year}`;
    }

    function parseDateInput(value) {
        if (!value) return '';
        const normalized = value.trim().replace(/[-\.]/g, '/');
        const match = normalized.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
        if (!match) return value;
        const day = String(Number(match[1])).padStart(2, '0');
        const month = String(Number(match[2])).padStart(2, '0');
        const year = match[3];
        const date = new Date(`${year}-${month}-${day}`);
        if (Number.isNaN(date.getTime())) return value;
        return `${day}/${month}/${year}`;
    }

    function initGlobalDatePickers() {
        document.querySelectorAll('input[type="date"]').forEach(input => {
            if (input.dataset.customized || input.style.opacity === '0' || input.style.opacity === 0) return;
            input.dataset.customized = "true";

            const wrapper = document.createElement('div');
            wrapper.style.position = 'relative';
            wrapper.style.display = 'flex';
            wrapper.style.alignItems = 'center';
            wrapper.style.flex = input.style.flex || '';
            wrapper.style.width = input.style.width || (input.classList.contains('form-control') ? '100%' : 'auto');

            const displayInput = document.createElement('input');
            displayInput.type = 'text';
            displayInput.className = input.className;
            displayInput.placeholder = 'dd/mm/yyyy';
            displayInput.style.paddingRight = '40px';
            displayInput.value = input.value ? formatDate(input.value) : '';
            displayInput.title = input.title || '';

            input.style.position = 'absolute';
            input.style.right = '10px';
            input.style.width = '24px';
            input.style.height = '24px';
            input.style.opacity = '0';
            input.style.cursor = 'pointer';
            input.style.zIndex = '2';

            const icon = document.createElement('i');
            icon.className = 'fa-regular fa-calendar';
            icon.style.position = 'absolute';
            icon.style.right = '14px';
            icon.style.color = 'var(--text-muted)';
            icon.style.zIndex = '1';
            icon.style.pointerEvents = 'none';

            input.parentNode.insertBefore(wrapper, input);
            wrapper.appendChild(displayInput);
            wrapper.appendChild(input);
            wrapper.appendChild(icon);

            input.addEventListener('change', (e) => {
                displayInput.value = formatDate(e.target.value);
            });

            displayInput.addEventListener('blur', (e) => {
                const parsed = parseDateInput(e.target.value);
                if (parsed && parsed.includes('/')) {
                    const parts = parsed.split('/');
                    if (parts.length === 3) {
                        input.value = `${parts[2]}-${parts[1]}-${parts[0]}`;
                        displayInput.value = parsed;
                        input.dispatchEvent(new Event('change', { bubbles: true }));
                    }
                }
            });
        });
    }

    const domObserver = new MutationObserver(() => {
        initGlobalDatePickers();
    });
    domObserver.observe(contentWrapper, { childList: true, subtree: true });

    window.renderPaginationUI = function (totalItems, currentPage, pageSize, functionName) {
        const totalPages = Math.ceil(totalItems / pageSize) || 1;
        let html = `<div style="display: flex; justify-content: flex-end; align-items: center; gap: 8px; margin-top: 16px;">`;
        html += `<button class="btn btn-secondary" style="padding: 4px 8px;" ${currentPage <= 1 ? 'disabled' : ''} onclick="${functionName}(${currentPage - 1})"><i class="fa-solid fa-chevron-left"></i></button>`;
        html += `<span style="font-size: 0.9rem; color: var(--text-muted);">Trang ${currentPage} / ${totalPages}</span>`;
        html += `<button class="btn btn-secondary" style="padding: 4px 8px;" ${currentPage >= totalPages ? 'disabled' : ''} onclick="${functionName}(${currentPage + 1})"><i class="fa-solid fa-chevron-right"></i></button>`;
        html += `</div>`;
        return html;
    };

    window.m1CurrentPage = window.m1CurrentPage || 1;
    window.changeM1Page = function (page) {
        window.m1CurrentPage = page;
        renderModule1View();
    };

    window.openFileViewer = function (fileName) {
        if (!fileName || fileName === 'Chưa đính kèm') return;

        const cw = document.getElementById('content-wrapper');
        const originalOverflow = cw.style.overflow;
        cw.style.overflow = 'hidden'; // Prevent scrolling while modal is open

        const overlay = document.createElement('div');
        overlay.style.position = 'absolute';
        overlay.style.top = cw.scrollTop + 'px';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = cw.clientHeight + 'px';
        overlay.style.backgroundColor = 'rgba(0,0,0,0.5)';
        overlay.style.zIndex = '9999';
        overlay.style.display = 'flex';
        overlay.style.justifyContent = 'center';
        overlay.style.alignItems = 'center';
        overlay.style.backdropFilter = 'blur(4px)';

        const modal = document.createElement('div');
        modal.style.width = '90%';
        modal.style.height = '90%';
        modal.style.backgroundColor = '#e2e8f0';
        modal.style.borderRadius = '8px';
        modal.style.display = 'flex';
        modal.style.flexDirection = 'column';
        modal.style.overflow = 'hidden';
        modal.style.boxShadow = '0 10px 25px rgba(0,0,0,0.2)';

        // Top bar
        const topBar = document.createElement('div');
        topBar.style.height = '48px';
        topBar.style.backgroundColor = '#cbd5e1';
        topBar.style.display = 'flex';
        topBar.style.justifyContent = 'space-between';
        topBar.style.alignItems = 'center';
        topBar.style.padding = '0 16px';
        topBar.style.borderBottom = '1px solid #94a3b8';
        topBar.style.color = '#334155';
        topBar.style.flexShrink = '0';

        const leftSide = document.createElement('div');
        leftSide.style.display = 'flex';
        leftSide.style.alignItems = 'center';
        leftSide.style.gap = '8px';
        leftSide.style.fontWeight = '500';
        leftSide.innerHTML = `<i class="fa-solid fa-file-pdf" style="color: #dc2626;"></i> <span>${fileName}</span>`;

        const rightSide = document.createElement('div');
        rightSide.style.display = 'flex';
        rightSide.style.alignItems = 'center';
        rightSide.style.gap = '16px';

        rightSide.innerHTML = `
            <i class="fa-solid fa-magnifying-glass-minus" style="cursor:pointer; color: #64748b;" title="Thu nhỏ"></i>
            <span style="font-size: 0.9rem; color: #64748b; font-weight: 500;">100%</span>
            <i class="fa-solid fa-magnifying-glass-plus" style="cursor:pointer; color: #64748b;" title="Phóng to"></i>
            <div style="width: 1px; height: 16px; background: #94a3b8; margin: 0 4px;"></div>
            <i class="fa-solid fa-print" style="cursor:pointer; color: #64748b;" title="In file" onclick="alert('Bắt đầu in file...')"></i>
            <i class="fa-solid fa-download" style="cursor:pointer; color: #64748b;" title="Tải về" onclick="alert('Đang tải file ${fileName}...')"></i>
            <div style="width: 1px; height: 16px; background: #94a3b8; margin: 0 4px;"></div>
            <i class="fa-solid fa-xmark" style="cursor:pointer; font-size: 1.2rem; color: #475569;" title="Đóng"></i>
        `;

        topBar.appendChild(leftSide);
        topBar.appendChild(rightSide);

        // Content Area
        const contentArea = document.createElement('div');
        contentArea.style.flex = '1';
        contentArea.style.display = 'flex';
        contentArea.style.justifyContent = 'center';
        contentArea.style.padding = '32px';
        contentArea.style.overflowY = 'auto';

        const page = document.createElement('div');
        page.style.backgroundColor = 'white';
        page.style.width = '800px';
        page.style.minHeight = '1000px';
        page.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
        page.style.display = 'flex';
        page.style.justifyContent = 'center';
        page.style.alignItems = 'center';
        page.style.color = '#94a3b8';
        page.style.fontSize = '1.1rem';
        page.innerHTML = `(Bản scan PDF gốc của Kế hoạch hiển thị tại đây)`;

        contentArea.appendChild(page);

        modal.appendChild(topBar);
        modal.appendChild(contentArea);
        overlay.appendChild(modal);
        cw.appendChild(overlay);

        const closeBtn = rightSide.querySelector('.fa-xmark');
        closeBtn.addEventListener('click', () => {
            cw.removeChild(overlay);
            cw.style.overflow = originalOverflow;
        });

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                cw.removeChild(overlay);
                cw.style.overflow = originalOverflow;
            }
        });
    };

    // --- Module Renderers ---

    function renderDashboardView() {
        // Chức năng 6: Báo cáo tổng quan 360 độ
        contentWrapper.innerHTML = `
            <div class="dashboard-grid">
                <div class="glass-card stat-card">
                    <div class="stat-icon icon-blue"><i class="fa-solid fa-file-lines"></i></div>
                    <div class="stat-info">
                        <h3>Tổng số Văn bản QPPL</h3>
                        <div class="value">1,245</div>
                    </div>
                </div>
                <div class="glass-card stat-card">
                    <div class="stat-icon icon-green"><i class="fa-solid fa-check-double"></i></div>
                    <div class="stat-info">
                        <h3>Đã ban hành KH (Đúng hạn)</h3>
                        <div class="value">886</div>
                    </div>
                </div>
                <div class="glass-card stat-card">
                    <div class="stat-icon icon-orange"><i class="fa-solid fa-triangle-exclamation"></i></div>
                    <div class="stat-info">
                        <h3>Vướng mắc đang xử lý</h3>
                        <div class="value">42</div>
                    </div>
                </div>
                <div class="glass-card stat-card">
                    <div class="stat-icon icon-purple"><i class="fa-solid fa-magnifying-glass-chart"></i></div>
                    <div class="stat-info">
                        <h3>Đợt kiểm tra năm nay</h3>
                        <div class="value">15</div>
                    </div>
                </div>

                <div class="glass-card chart-container">
                    <div class="card-header">
                        <div class="card-title">Tình hình triển khai văn bản QPPL theo tháng</div>
                    </div>
                    <canvas id="barChart"></canvas>
                </div>

                <div class="glass-card pie-chart-container">
                    <div class="card-header">
                        <div class="card-title">Trạng thái Kế hoạch Hàng năm</div>
                    </div>
                    <canvas id="pieChart"></canvas>
                </div>
            </div>
        `;

        // Init Charts
        const ctxBar = document.getElementById('barChart').getContext('2d');
        new Chart(ctxBar, {
            type: 'bar',
            data: {
                labels: ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6'],
                datasets: [
                    {
                        label: 'Đúng hạn',
                        data: [65, 59, 80, 81, 56, 55],
                        backgroundColor: '#0436c0ff', // Blue 700
                    },
                    {
                        label: 'Quá hạn',
                        data: [28, 48, 40, 19, 86, 27],
                        backgroundColor: '#60a5fa', // Blue 400
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { labels: { color: '#1e293b' } }
                },
                scales: {
                    y: { ticks: { color: '#64748b' }, grid: { color: 'rgba(0,0,0,0.1)' } },
                    x: { ticks: { color: '#64748b' }, grid: { display: false } }
                }
            }
        });

        const ctxPie = document.getElementById('pieChart').getContext('2d');
        new Chart(ctxPie, {
            type: 'doughnut',
            data: {
                labels: ['Đúng hạn', 'Quá hạn', 'Chưa ban hành'],
                datasets: [{
                    data: [300, 50, 100],
                    backgroundColor: [
                        '#1d4ed8', // Blue 700 - Đúng hạn
                        '#60a5fa', // Blue 400 - Quá hạn
                        '#bfdbfe'  // Blue 200 - Chưa ban hành
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom', labels: { color: '#1e293b', padding: 20 } }
                },
                cutout: '70%'
            }
        });
    }

    window.m1Filters = window.m1Filters || {
        searchText: '',
        coQuan: '',
        vanBanId: '',
        fromYear: '',
        toYear: ''
    };

    window.applyM1Filters = function () {
        window.m1Filters.searchText = document.getElementById('m1SearchText').value.trim();
        window.m1Filters.coQuan = document.getElementById('m1FilterCoQuan').value;
        window.m1Filters.vanBanId = document.getElementById('m1FilterVB').value;
        const fromY = document.getElementById('fromYear');
        const toY = document.getElementById('toYear');
        if (fromY) window.m1Filters.fromYear = fromY.value;
        if (toY) window.m1Filters.toYear = toY.value;
        window.m1CurrentPage = 1;
        renderModule1View();
    };

    function renderModule1View() {
        let filterData = mockData.keHoachTrienKhai.filter(kh => {
            if (kh.status === 1) return false;

            // Filter by sub-menu: coquan, vanban_trienkhai or nhan
            if (window.m1ActiveSubTab === 'coquan' || window.m1ActiveSubTab === 'vanban_trienkhai') {
                if (kh.coQuan !== mockData.currentUser.agency) return false;
            } else if (window.m1ActiveSubTab === 'nhan') {
                if (kh.coQuan === mockData.currentUser.agency) return false;
                const matchesTask = (kh.danhSachCongViec || []).some(task => 
                    task.donViChuTri === mockData.currentUser.agency || 
                    task.donViPhoiHop === mockData.currentUser.agency
                );
                if (!matchesTask) return false;
            }

            if (window.m1Filters.searchText &&
                !kh.soHieu.toLowerCase().includes(window.m1Filters.searchText.toLowerCase()) &&
                !kh.trichYeu.toLowerCase().includes(window.m1Filters.searchText.toLowerCase())) {
                return false;
            }
            if (window.m1Filters.coQuan && kh.coQuan !== window.m1Filters.coQuan) return false;
            if (window.m1Filters.vanBanId && (!kh.vanBanDich || !kh.vanBanDich.includes(window.m1Filters.vanBanId))) return false;
            if (kh.ngayBanHanh) {
                const year = new Date(kh.ngayBanHanh).getFullYear();
                if (window.m1Filters.fromYear && year < parseInt(window.m1Filters.fromYear)) return false;
                if (window.m1Filters.toYear && year > parseInt(window.m1Filters.toYear)) return false;
            }
            return true;
        });

        const pageSize = 20;
        const totalItems = filterData.length;
        const totalPages = Math.ceil(totalItems / pageSize) || 1;
        if (window.m1CurrentPage > totalPages) window.m1CurrentPage = totalPages;
        const startIndex = (window.m1CurrentPage - 1) * pageSize;
        const paginatedData = filterData.slice(startIndex, startIndex + pageSize);

        let rows = paginatedData.map((kh, index) => {
            let stt = startIndex + index + 1;
            let firstDocId = kh.vanBanDich && kh.vanBanDich.length > 0 ? kh.vanBanDich[0] : null;
            let docsDeployed = '';
            if (firstDocId) {
                let vb = mockData.vanBanQPPL.find(v => v.id === firstDocId);
                docsDeployed = vb ? `${vb.soHieu} - ${vb.ten}` : firstDocId;
            }

            return `
                <tr style="cursor:pointer;" onclick="renderModule1DetailView('${kh.id}')">
                    <td>${stt}</td>
                    <td><strong>${kh.soHieu}</strong></td>
                    <td style="max-width: 250px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${kh.ten || kh.trichYeu}">${kh.ten || kh.trichYeu}</td>
                    <td>${kh.coQuan}</td>
                    <td>${formatDate(kh.ngayBanHanh)}</td>
                    <td>
                        ${firstDocId ? `
                            <a href="https://vbqppl.gov.vn/doc/${firstDocId}" target="_blank" onclick="event.stopPropagation();" class="doc-link-highlight" title="${docsDeployed}">
                                ${docsDeployed}
                            </a>
                        ` : 'N/A'}
                    </td>
                    <td>
                        <div style="display: flex; gap: 12px; align-items: center; flex-wrap: nowrap;">
                            <button class="icon-btn" style="color: var(--primary); font-size: 1.15rem;" title="Xem chi tiết công việc" onclick="event.stopPropagation(); renderModule1DetailView('${kh.id}', 'tasks')"><i class="fa-regular fa-eye"></i></button>
                            ${window.m1ActiveSubTab !== 'nhan' ? `
                                <button class="icon-btn" style="color: #f59e0b;" title="Sửa" onclick="event.stopPropagation(); renderModule1CreateForm('${kh.id}')"><i class="fa-regular fa-pen-to-square"></i></button>
                                <button class="icon-btn" style="color: var(--status-danger);" title="Xóa" onclick="event.stopPropagation(); if(confirm('Xác nhận xóa kế hoạch: ${kh.soHieu}?')) { window.deleteKeHoach('${kh.id}') }"><i class="fa-regular fa-trash-can"></i></button>
                            ` : ''}
                        </div>
                    </td>
                </tr>
            `;
        }).join('');

        contentWrapper.innerHTML = `
            <div class="glass-card" style="margin-bottom: 24px; display: flex; flex-direction: column; min-height: 500px;">
                <div class="card-header" style="flex-shrink: 0; padding-bottom: 16px; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;">
                    <div class="card-title">Quản lý Kế hoạch Triển khai thi hành VBQPPL</div>
                    ${window.m1ActiveSubTab !== 'nhan' ? `<button class="btn btn-primary" onclick="renderModule1CreateForm()"><i class="fa-solid fa-plus"></i> Thêm mới</button>` : ''}
                </div>
                
                <!-- TAB: Danh sách Kế hoạch -->
                <div id="tab-m1-danhsach" class="tab-content" style="padding: 24px; display: ${(window.m1ActiveSubTab === 'coquan' || window.m1ActiveSubTab === 'vanban_trienkhai' || window.m1ActiveSubTab === 'nhan') ? 'block' : 'none'};">
                    <!-- Advanced Search -->
                    <div style="display: flex; gap: 16px; margin-bottom: 20px;">
                        <div class="search-bar" style="flex: 1.5;">
                            <i class="fa-solid fa-magnifying-glass"></i>
                            <input type="text" id="m1SearchText" placeholder="Tìm theo Số hiệu, Trích yếu..." style="width: 100%;" value="${window.m1Filters.searchText || ''}">
                        </div>
                        <select class="form-control" style="flex: 1;" id="m1FilterCoQuan">
                            <option value="">Tất cả Cơ quan ban hành</option>
                            <option value="UBND TP Hà Nội" ${window.m1Filters.coQuan === 'UBND TP Hà Nội' ? 'selected' : ''}>UBND TP Hà Nội</option>
                            <option value="UBND Tỉnh Bắc Ninh" ${window.m1Filters.coQuan === 'UBND Tỉnh Bắc Ninh' ? 'selected' : ''}>UBND Tỉnh Bắc Ninh</option>
                            <option value="UBND TP Hải Phòng" ${window.m1Filters.coQuan === 'UBND TP Hải Phòng' ? 'selected' : ''}>UBND TP Hải Phòng</option>
                        </select>
                        <select class="form-control" style="flex: 1;" id="m1FilterVB">
                            <option value="">Tất cả Văn bản triển khai</option>
                            ${mockData.vanBanQPPL.map(vb => `<option value="${vb.id}" ${window.m1Filters.vanBanId === vb.id ? 'selected' : ''}>${vb.soHieu} - ${vb.ten}</option>`).join('')}
                        </select>
                        <div style="position: relative; flex: 1;" id="yearRangeContainer">
                            <div style="position: relative; display: flex; align-items: center; cursor: pointer;" id="yearRangeTrigger">
                                <input type="text" id="yearRangeDisplay" class="form-control" placeholder="Từ năm - Đến năm" style="width: 100%; padding-right: 36px; cursor: pointer;" readonly value="${(window.m1Filters.fromYear || window.m1Filters.toYear) ? (window.m1Filters.fromYear + ' - ' + window.m1Filters.toYear) : ''}">
                                <i class="fa-regular fa-calendar" style="position: absolute; right: 12px; color: var(--text-muted); pointer-events: none; z-index: 1;"></i>
                            </div>
                            <div id="yearRangeDropdown" style="display: none; position: absolute; top: 100%; left: 0; right: 0; margin-top: 4px; background: #fff; border: 1px solid var(--border-color); border-radius: 8px; padding: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); z-index: 10;">
                                <div style="display: flex; gap: 8px; align-items: center; margin-bottom: 12px;">
                                    <input type="number" id="fromYear" class="form-control" placeholder="Từ" min="1900" max="2100" style="padding: 6px 10px;" value="${window.m1Filters.fromYear || ''}">
                                    <span style="color: var(--text-muted);">-</span>
                                    <input type="number" id="toYear" class="form-control" placeholder="Đến" min="1900" max="2100" style="padding: 6px 10px;" value="${window.m1Filters.toYear || ''}">
                                </div>
                                <button id="applyYearRange" class="btn btn-primary" style="width: 100%; padding: 6px;" onclick="applyM1Filters()">Áp dụng</button>
                            </div>
                        </div>
                        <button class="btn btn-primary" onclick="applyM1Filters()"><i class="fa-solid fa-filter"></i> Lọc</button>
                    </div>

                    <div class="table-container">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th style="width: 50px;">STT</th>
                                    <th>Số hiệu</th>
                                    <th>Tên văn bản</th>
                                    <th>Cơ quan ban hành</th>
                                    <th>Ngày ban hành</th>
                                    <th>Văn bản được triển khai</th>
                                    <th>Thao tác</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${rows.length ? rows : '<tr><td colspan="7" style="text-align:center">Chưa có dữ liệu</td></tr>'}
                            </tbody>
                        </table>
                    </div>
                    ${window.renderPaginationUI(totalItems, window.m1CurrentPage, pageSize, 'window.changeM1Page')}
                </div>

                <!-- TAB: Thống kê & Phân tích -->
                <div id="tab-m1-thongke" class="tab-content" style="padding: 24px; display: ${window.m1ActiveSubTab === 'thongke' ? 'block' : 'none'};">
                    <!-- Bộ lọc biểu đồ -->
                    <div style="display: flex; gap: 12px; margin-bottom: 20px; flex-wrap: wrap; background: #f8fafc; padding: 16px; border-radius: 8px; border: 1px solid var(--border-color); align-items: center;">
                        <div style="display: flex; gap: 8px; align-items: center; flex: 1.5; min-width: 250px;">
                            <span style="font-size:0.85rem; font-weight:600; color:var(--text-muted); min-width:65px;">Thời gian:</span>
                            <input type="date" id="m1ChartTuNgay" class="form-control" style="padding: 6px 10px; height: 34px; font-size:0.85rem;" title="Từ ngày">
                            <span style="color: var(--text-muted);">-</span>
                            <input type="date" id="m1ChartDenNgay" class="form-control" style="padding: 6px 10px; height: 34px; font-size:0.85rem;" title="Đến ngày">
                        </div>
                        <div style="display: flex; gap: 8px; align-items: center; flex: 1; min-width: 180px;">
                            <span style="font-size:0.85rem; font-weight:600; color:var(--text-muted); min-width:60px;">Cơ quan:</span>
                            <select class="form-control" id="m1ChartFilterCoQuan" style="padding: 4px 8px; height: 34px; font-size:0.85rem;">
                                <option value="">Tất cả</option>
                                <option value="UBND TP Hà Nội">UBND TP Hà Nội</option>
                                <option value="UBND Tỉnh Bắc Ninh">UBND Tỉnh Bắc Ninh</option>
                                <option value="Bộ Tài nguyên và Môi trường">Bộ TN&MT</option>
                                <option value="Bộ Tư pháp">Bộ Tư pháp</option>
                            </select>
                        </div>
                        <div style="display: flex; gap: 8px; align-items: center; flex: 1; min-width: 180px;">
                            <span style="font-size:0.85rem; font-weight:600; color:var(--text-muted); min-width:60px;">Lĩnh vực:</span>
                            <select class="form-control" id="m1ChartFilterLinhVuc" style="padding: 4px 8px; height: 34px; font-size:0.85rem;">
                                <option value="">Tất cả</option>
                                <option value="Đất đai">Đất đai</option>
                                <option value="Công nghệ thông tin">Công nghệ thông tin</option>
                                <option value="Hành chính - Tư pháp">Hành chính - Tư pháp</option>
                            </select>
                        </div>
                        <button class="btn btn-primary" onclick="window.renderModule1Charts()" style="padding: 0 16px; height: 34px; font-size:0.85rem;"><i class="fa-solid fa-filter"></i> Lọc</button>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 24px;">
                        <div class="glass-card" style="padding: 20px;">
                            <h5 style="font-size: 0.95rem; font-weight: 700; color: var(--primary); margin-bottom: 16px;"><i class="fa-solid fa-chart-pie"></i> Cơ cấu theo Loại văn bản triển khai</h5>
                            <div style="height: 250px; display: flex; justify-content: center; align-items: center; position: relative;">
                                <canvas id="m1ChartLoaiVB"></canvas>
                            </div>
                        </div>
                        <div class="glass-card" style="padding: 20px;">
                            <h5 style="font-size: 0.95rem; font-weight: 700; color: var(--primary); margin-bottom: 16px;"><i class="fa-solid fa-chart-bar"></i> Thống kê theo Cơ quan ban hành</h5>
                            <div style="height: 250px; position: relative;">
                                <canvas id="m1ChartCoQuan"></canvas>
                            </div>
                        </div>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 24px;">
                        <div class="glass-card" style="padding: 20px;">
                            <h5 style="font-size: 0.95rem; font-weight: 700; color: var(--primary); margin-bottom: 16px;"><i class="fa-solid fa-chart-line"></i> Phân loại hoạt động theo lĩnh vực</h5>
                            <div style="height: 250px; position: relative;">
                                <canvas id="m1ChartCongViec"></canvas>
                            </div>
                        </div>
                        <div class="glass-card" style="padding: 20px;">
                            <h5 style="font-size: 0.95rem; font-weight: 700; color: var(--primary); margin-bottom: 16px;"><i class="fa-solid fa-chart-simple"></i> Thống kê công việc theo Cơ quan & Trạng thái</h5>
                            <div style="height: 250px; position: relative;">
                                <canvas id="m1ChartTrangThaiCoQuan"></canvas>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- TAB: Nhật ký triển khai -->
                <div id="tab-m1-nhatky" class="tab-content" style="padding: 24px; display: ${window.m1ActiveSubTab === 'nhatky' ? 'block' : 'none'};">
                    <div style="display: flex; gap: 16px; margin-bottom: 24px; flex-wrap: wrap;">
                        <select id="filterCoQuan" class="form-control" style="flex: 1; min-width: 200px;">
                            <option value="">Tất cả Cơ quan</option>
                            <option value="UBND TP Hà Nội">UBND TP Hà Nội</option>
                            <option value="Bộ Tài nguyên và Môi trường">Bộ Tài nguyên và Môi trường</option>
                            <option value="UBND Tỉnh Bắc Ninh">UBND Tỉnh Bắc Ninh</option>
                            <option value="Bộ Tư pháp">Bộ Tư pháp</option>
                        </select>
                        <select id="filterLinhVuc" class="form-control" style="flex: 1; min-width: 200px;">
                            <option value="">Tất cả Nhóm lĩnh vực</option>
                            <option value="Đất đai">Đất đai</option>
                            <option value="Công nghệ thông tin">Công nghệ thông tin</option>
                            <option value="Hành chính - Tư pháp">Hành chính - Tư pháp</option>
                        </select>
                        <select id="filterVanBan" class="form-control" style="flex: 1; min-width: 200px;">
                            <option value="">Tất cả Văn bản liên quan</option>
                            ${mockData.vanBanQPPL.map(vb => `<option value="${vb.id}">${vb.soHieu}</option>`).join('')}
                        </select>
                        <select id="filterHoatDong" class="form-control" style="flex: 1; min-width: 200px;">
                            <option value="">Tất cả Nhóm hoạt động</option>
                            <option value="Ban hành Kế hoạch">Ban hành Kế hoạch</option>
                            <option value="Tổ chức hội nghị tập huấn">Tổ chức hội nghị tập huấn</option>
                            <option value="Rà soát văn bản">Rà soát văn bản</option>
                        </select>
                        <div style="display: flex; gap: 8px; flex: 1.5; min-width: 250px;">
                            <input type="date" id="filterTuNgay" class="form-control" title="Từ ngày">
                            <span style="align-self: center; color: var(--text-muted);">-</span>
                            <input type="date" id="filterDenNgay" class="form-control" title="Đến ngày">
                        </div>
                    </div>

                    <div id="nhatKyDashboard" style="display: flex; gap: 16px; margin-bottom: 24px; flex-wrap: wrap;"></div>

                    <div id="nhatKyTimeline" style="padding: 16px; background: rgba(0,0,0,0.02); border-radius: 8px;">
                    </div>
                </div>
            </div>
        `;

        const yearRangeContainer = document.getElementById('yearRangeContainer');
        const yearRangeTrigger = document.getElementById('yearRangeTrigger');
        const yearRangeDropdown = document.getElementById('yearRangeDropdown');
        const yearRangeDisplay = document.getElementById('yearRangeDisplay');
        const applyYearRange = document.getElementById('applyYearRange');
        const fromYear = document.getElementById('fromYear');
        const toYear = document.getElementById('toYear');

        if (yearRangeTrigger) {
            yearRangeTrigger.addEventListener('click', (e) => {
                yearRangeDropdown.style.display = yearRangeDropdown.style.display === 'none' ? 'block' : 'none';
            });

            applyYearRange.addEventListener('click', () => {
                const from = fromYear.value;
                const to = toYear.value;
                if (from && to) {
                    yearRangeDisplay.value = `${from} - ${to}`;
                } else if (from) {
                    yearRangeDisplay.value = `Từ ${from}`;
                } else if (to) {
                    yearRangeDisplay.value = `Đến ${to}`;
                } else {
                    yearRangeDisplay.value = '';
                }
                yearRangeDropdown.style.display = 'none';
            });

            [fromYear, toYear].forEach(input => {
                input.addEventListener('focus', function () {
                    if (!this.value) {
                        this.value = 2026;
                        this.select();
                    }
                });
            });

            document.addEventListener('click', function closeDropdown(e) {
                if (!document.contains(yearRangeContainer)) {
                    document.removeEventListener('click', closeDropdown);
                    return;
                }
                if (!yearRangeContainer.contains(e.target)) {
                    yearRangeDropdown.style.display = 'none';
                }
            });
        }

        ['filterCoQuan', 'filterLinhVuc', 'filterVanBan', 'filterTuNgay', 'filterDenNgay', 'filterHoatDong'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.addEventListener('change', renderNhatKyTimeline);
        });

        if (window.m1ActiveSubTab === 'nhatky') {
            setTimeout(renderNhatKyTimeline, 50);
        } else if (window.m1ActiveSubTab === 'thongke') {
            setTimeout(window.renderModule1Charts, 50);
        }
    }

    window.switchModule1Tab = function (tabId) {
        window.m1ActiveSubTab = tabId;
        
        // Hide/show tab contents
        document.querySelectorAll('#tab-m1-danhsach, #tab-m1-nhatky, #tab-m1-thongke').forEach(el => el.style.display = 'none');
        const activeTabEl = document.getElementById(`tab-m1-${tabId}`);
        if (activeTabEl) activeTabEl.style.display = 'block';

        // Submenu items will only be highlighted when explicitly clicked via sidebar

        // Update page title
        const parentNav = document.getElementById('nav-module1');
        const subItemActive = document.querySelector(`.submenu-item[data-sub="${tabId}"]`);
        if (parentNav && subItemActive) {
            const parentTitle = parentNav.querySelector('span').innerText;
            const subTitle = subItemActive.innerText.trim();
            pageTitle.innerText = `${parentTitle} › ${subTitle}`;
        }

        if (tabId === 'nhatky') {
            renderNhatKyTimeline();
        } else if (tabId === 'thongke') {
            setTimeout(() => {
                window.renderModule1Charts();
            }, 50);
        }
    };

    window.renderModule1Charts = function () {
        if (window.m1Chart1) window.m1Chart1.destroy();
        if (window.m1Chart2) window.m1Chart2.destroy();
        if (window.m1Chart3) window.m1Chart3.destroy();
        if (window.m1Chart4) window.m1Chart4.destroy();

        // Lấy điều kiện lọc
        const tuNgay = document.getElementById('m1ChartTuNgay') ? document.getElementById('m1ChartTuNgay').value : '';
        const denNgay = document.getElementById('m1ChartDenNgay') ? document.getElementById('m1ChartDenNgay').value : '';
        const coQuan = document.getElementById('m1ChartFilterCoQuan') ? document.getElementById('m1ChartFilterCoQuan').value : '';
        const linhVuc = document.getElementById('m1ChartFilterLinhVuc') ? document.getElementById('m1ChartFilterLinhVuc').value : '';

        // Lọc danh sách kế hoạch
        const filteredPlans = mockData.keHoachTrienKhai.filter(kh => {
            if (kh.trangThai === 'Hết hiệu lực') return false;
            if (tuNgay && kh.ngayBanHanh < tuNgay) return false;
            if (denNgay && kh.ngayBanHanh > denNgay) return false;
            if (coQuan && kh.coQuan !== coQuan) return false;
            if (linhVuc) {
                const hasField = (kh.vanBanDich || []).some(vid => {
                    const vb = mockData.vanBanQPPL.find(v => v.id === vid);
                    if (linhVuc === 'Đất đai' && vb && vb.ten.toLowerCase().includes('đất đai')) return true;
                    if (linhVuc === 'Công nghệ thông tin' && vb && (vb.ten.toLowerCase().includes('số hóa') || vb.ten.toLowerCase().includes('chuyển đổi số'))) return true;
                    if (linhVuc === 'Hành chính - Tư pháp' && vb && vb.ten.toLowerCase().includes('nghiệp vụ')) return true;
                    return false;
                });
                if (!hasField) return false;
            }
            return true;
        });

        // Lọc danh sách hoạt động nhật ký
        const filteredActivities = mockData.nhatKyTrienKhai.filter(nk => {
            if (tuNgay && nk.thoiGian < tuNgay) return false;
            if (denNgay && nk.thoiGian > denNgay) return false;
            if (coQuan && nk.coQuan !== coQuan) return false;
            if (linhVuc && nk.nhomLinhVuc !== linhVuc) return false;
            return true;
        });

        // 1. Chart Loại văn bản
        const counts = { 'Luật': 0, 'Nghị định': 0, 'Thông tư': 0, 'Quyết định': 0, 'Khác': 0 };
        filteredPlans.forEach(kh => {
            (kh.vanBanDich || []).forEach(vid => {
                const vb = mockData.vanBanQPPL.find(v => v.id === vid);
                if (vb) {
                    if (vb.soHieu.includes('QH')) counts['Luật']++;
                    else if (vb.soHieu.includes('NĐ-CP')) counts['Nghị định']++;
                    else if (vb.soHieu.includes('TT-')) counts['Thông tư']++;
                    else if (vb.soHieu.includes('QĐ-TTg') || vb.soHieu.includes('QĐ-')) counts['Quyết định']++;
                    else counts['Khác']++;
                }
            });
        });

        const ctx1 = document.getElementById('m1ChartLoaiVB').getContext('2d');
        window.m1Chart1 = new Chart(ctx1, {
            type: 'doughnut',
            data: {
                labels: Object.keys(counts),
                datasets: [{
                    data: Object.values(counts),
                    backgroundColor: ['#2563eb', '#10b981', '#f59e0b', '#ec4899', '#64748b'],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom' }
                }
            }
        });

        // 2. Chart Cơ quan ban hành
        const coQuanCounts = {};
        filteredPlans.forEach(kh => {
            coQuanCounts[kh.coQuan] = (coQuanCounts[kh.coQuan] || 0) + 1;
        });

        const ctx2 = document.getElementById('m1ChartCoQuan').getContext('2d');
        window.m1Chart2 = new Chart(ctx2, {
            type: 'bar',
            data: {
                labels: Object.keys(coQuanCounts),
                datasets: [{
                    label: 'Số lượng kế hoạch',
                    data: Object.values(coQuanCounts),
                    backgroundColor: 'rgba(37, 99, 235, 0.8)',
                    borderColor: '#2563eb',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: { beginAtZero: true, ticks: { stepSize: 1 } }
                },
                plugins: {
                    legend: { display: false }
                }
            }
        });

        // 3. Chart phân loại hoạt động theo lĩnh vực kết hợp Trạng thái (Stacked Horizontal Bar)
        const domains = ['Đất đai', 'Công nghệ thông tin', 'Hành chính - Tư pháp'];
        const domainCompleted = [0, 0, 0];
        const domainInProgress = [0, 0, 0];
        const domainInitialized = [0, 0, 0];

        filteredActivities.forEach(nk => {
            const dIdx = domains.indexOf(nk.nhomLinhVuc);
            if (dIdx !== -1) {
                if (nk.hanhDong.includes('Ban hành') || nk.hanhDong.includes('hoàn thành')) {
                    domainCompleted[dIdx]++;
                } else if (nk.hanhDong.includes('tập huấn') || nk.hanhDong.includes('Rà soát')) {
                    domainInProgress[dIdx]++;
                } else {
                    domainInitialized[dIdx]++;
                }
            }
        });

        const ctx3 = document.getElementById('m1ChartCongViec').getContext('2d');
        window.m1Chart3 = new Chart(ctx3, {
            type: 'bar',
            data: {
                labels: domains,
                datasets: [
                    {
                        label: 'Đã hoàn thành',
                        data: domainCompleted,
                        backgroundColor: '#10b981',
                    },
                    {
                        label: 'Đang thực hiện',
                        data: domainInProgress,
                        backgroundColor: '#f59e0b',
                    },
                    {
                        label: 'Khởi tạo',
                        data: domainInitialized,
                        backgroundColor: '#94a3b8',
                    }
                ]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: { stacked: true, beginAtZero: true, ticks: { stepSize: 1 } },
                    y: { stacked: true }
                },
                plugins: {
                    legend: { position: 'bottom' }
                }
            }
        });

        // 4. Chart trạng thái công việc kết hợp cơ quan ban hành (Stacked Bar)
        const activeAgencies = Array.from(new Set(filteredPlans.map(kh => kh.coQuan)));
        const completedData = [];
        const inProgressData = [];
        const initializedData = [];

        activeAgencies.forEach(agency => {
            let completed = 0;
            let inProgress = 0;
            let initialized = 0;
            filteredPlans.filter(kh => kh.coQuan === agency).forEach(kh => {
                if (kh.id === 'KH01') {
                    completed += 3;
                    inProgress += 1;
                    initialized += 1;
                } else if (kh.id === 'KH02') {
                    completed += 2;
                    inProgress += 2;
                    initialized += 1;
                } else {
                    completed += 1;
                    inProgress += 1;
                    initialized += 3;
                }
            });
            completedData.push(completed);
            inProgressData.push(inProgress);
            initializedData.push(initialized);
        });

        const ctx4 = document.getElementById('m1ChartTrangThaiCoQuan').getContext('2d');
        window.m1Chart4 = new Chart(ctx4, {
            type: 'bar',
            data: {
                labels: activeAgencies,
                datasets: [
                    {
                        label: 'Đã hoàn thành',
                        data: completedData,
                        backgroundColor: '#10b981',
                    },
                    {
                        label: 'Đang thực hiện',
                        data: inProgressData,
                        backgroundColor: '#f59e0b',
                    },
                    {
                        label: 'Khởi tạo',
                        data: initializedData,
                        backgroundColor: '#94a3b8',
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: { stacked: true },
                    y: { stacked: true, beginAtZero: true, ticks: { stepSize: 1 } }
                },
                plugins: {
                    legend: { position: 'bottom' }
                }
            }
        });
    };

    window.renderNhatKyTimeline = function () {
        const container = document.getElementById('nhatKyTimeline');
        const dashboard = document.getElementById('nhatKyDashboard');
        if (!container) return;

        const coQuan = document.getElementById('filterCoQuan').value;
        const linhVuc = document.getElementById('filterLinhVuc').value;
        const vanBan = document.getElementById('filterVanBan').value;
        const tuNgay = document.getElementById('filterTuNgay').value;
        const denNgay = document.getElementById('filterDenNgay').value;
        const hoatDong = document.getElementById('filterHoatDong').value;

        let filteredData = mockData.nhatKyTrienKhai.filter(nk => {
            if (coQuan && nk.coQuan !== coQuan) return false;
            if (linhVuc && nk.nhomLinhVuc !== linhVuc) return false;
            if (vanBan && nk.vanBanId !== vanBan) return false;
            if (tuNgay && nk.thoiGian < tuNgay) return false;
            if (denNgay && nk.thoiGian > denNgay) return false;
            if (hoatDong && nk.hanhDong !== hoatDong) return false;
            return true;
        });

        // Cập nhật Dashboard Tổng hợp
        if (dashboard) {
            const coQuanSet = new Set(filteredData.map(nk => nk.coQuan));
            const uniqueCoQuan = coQuanSet.size;
            const coQuanList = Array.from(coQuanSet).join('&#10;');

            const vanBanSet = new Set(filteredData.map(nk => nk.vanBanId));
            const uniqueVanBan = vanBanSet.size;
            const vanBanList = Array.from(vanBanSet).map(id => {
                let vb = mockData.vanBanQPPL.find(v => v.id === id);
                return vb ? vb.soHieu : id;
            }).join('&#10;');

            const linhVucSet = new Set(filteredData.map(nk => nk.nhomLinhVuc));
            const uniqueLinhVuc = linhVucSet.size;
            const linhVucList = Array.from(linhVucSet).join('&#10;');

            const totalHoatDong = filteredData.length;

            dashboard.innerHTML = `
                <div class="stat-card" style="flex: 1; min-width: 160px; padding: 16px; background: #fff; border: 1px solid var(--border-color); border-radius: 12px; text-align: center; box-shadow: 0 2px 4px rgba(0,0,0,0.02);">
                    <div style="font-size: 1.75rem; font-weight: 700; color: var(--primary); margin-bottom: 4px;">${totalHoatDong}</div>
                    <div style="font-size: 0.85rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase;">Số hoạt động</div>
                </div>
                <div class="stat-card" style="flex: 1; min-width: 160px; padding: 16px; background: #fff; border: 1px solid var(--border-color); border-radius: 12px; text-align: center; box-shadow: 0 2px 4px rgba(0,0,0,0.02); cursor: help;" title="Các cơ quan tham gia:&#10;${coQuanList.replace(/"/g, '&quot;')}">
                    <div style="font-size: 1.75rem; font-weight: 700; color: var(--status-success); margin-bottom: 4px;">${uniqueCoQuan}</div>
                    <div style="font-size: 0.85rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase;">Cơ quan tham gia</div>
                </div>
                <div class="stat-card" style="flex: 1; min-width: 160px; padding: 16px; background: #fff; border: 1px solid var(--border-color); border-radius: 12px; text-align: center; box-shadow: 0 2px 4px rgba(0,0,0,0.02); cursor: help;" title="Các văn bản liên quan:&#10;${vanBanList.replace(/"/g, '&quot;')}">
                    <div style="font-size: 1.75rem; font-weight: 700; color: var(--status-warning); margin-bottom: 4px;">${uniqueVanBan}</div>
                    <div style="font-size: 0.85rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase;">Văn bản liên quan</div>
                </div>
                <div class="stat-card" style="flex: 1; min-width: 160px; padding: 16px; background: #fff; border: 1px solid var(--border-color); border-radius: 12px; text-align: center; box-shadow: 0 2px 4px rgba(0,0,0,0.02); cursor: help;" title="Các nhóm lĩnh vực:&#10;${linhVucList.replace(/"/g, '&quot;')}">
                    <div style="font-size: 1.75rem; font-weight: 700; color: var(--status-danger); margin-bottom: 4px;">${uniqueLinhVuc}</div>
                    <div style="font-size: 0.85rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase;">Nhóm lĩnh vực</div>
                </div>
            `;
        }

        // Sort descending by time
        filteredData.sort((a, b) => new Date(b.thoiGian) - new Date(a.thoiGian));

        if (filteredData.length === 0) {
            container.innerHTML = '<div style="text-align: center; color: var(--text-muted); padding: 40px; background: #fff; border-radius: 8px; border: 1px dashed var(--border-color);">Không có dữ liệu nhật ký phù hợp với bộ lọc hiện tại.</div>';
            return;
        }

        // Nhóm các hoạt động diễn ra cùng ngày
        let groupedByDate = {};
        filteredData.forEach(nk => {
            let dateStr = formatDate(nk.thoiGian);
            if (!groupedByDate[dateStr]) groupedByDate[dateStr] = [];
            groupedByDate[dateStr].push(nk);
        });

        let html = '';
        const dates = Object.keys(groupedByDate);

        dates.forEach((dateStr, dIdx) => {
            let events = groupedByDate[dateStr];
            html += `
            <div style="position: relative; padding-left: 32px; padding-bottom: 24px;">
                <!-- Timeline Line -->
                <div style="position: absolute; left: 7px; top: 20px; bottom: ${dIdx < dates.length - 1 ? '0' : '24px'}; width: 2px; background: var(--border-color); z-index: 1;"></div>
                
                <!-- Date Marker -->
                <div style="position: absolute; left: -2px; top: 0; width: 20px; height: 20px; border-radius: 50%; background: #fff; border: 4px solid var(--primary); z-index: 2; box-shadow: 0 0 0 4px rgba(29, 78, 216, 0.1);"></div>
                
                <div style="font-weight: 700; color: var(--text-main); margin-bottom: 16px; font-size: 1.1rem; display: flex; align-items: center; gap: 8px;">
                    <i class="fa-regular fa-calendar" style="color: var(--primary);"></i> Ngày ${dateStr}
                </div>
                
                <!-- Events List -->
                <div style="display: flex; flex-direction: column; gap: 16px;">
                    ${events.map(nk => {
                const vb = mockData.vanBanQPPL.find(v => v.id === nk.vanBanId);
                const vbSoHieu = vb ? vb.soHieu : nk.vanBanId;
                return `
                        <div style="position: relative; background: #fff; padding: 20px; border-radius: 12px; border: 1px solid var(--border-color); box-shadow: 0 2px 8px rgba(0,0,0,0.04); transition: transform 0.2s, box-shadow 0.2s;" onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 4px 12px rgba(0,0,0,0.08)';" onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 2px 8px rgba(0,0,0,0.04)';">
                            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                                <h4 style="margin: 0; color: var(--primary); font-size: 1.1rem;">${nk.hanhDong}</h4>
                                <span style="font-size: 0.8rem; background: rgba(0,0,0,0.05); padding: 4px 10px; border-radius: 20px; color: var(--text-muted); border: 1px solid var(--border-color); white-space: nowrap;">${nk.nhomLinhVuc}</span>
                            </div>
                            <div style="display: flex; gap: 24px; margin-bottom: 12px; flex-wrap: wrap;">
                                <div style="font-size: 0.95rem; color: var(--text-main);">
                                    <i class="fa-solid fa-building" style="color: var(--text-muted); width: 16px; text-align: center; margin-right: 6px;"></i> <strong>Cơ quan:</strong> ${nk.coQuan}
                                </div>
                                <div style="font-size: 0.95rem; color: var(--text-main);">
                                    <i class="fa-solid fa-file-signature" style="color: var(--text-muted); width: 16px; text-align: center; margin-right: 6px;"></i> <strong>Văn bản:</strong> ${vbSoHieu}
                                </div>
                            </div>
                            <div style="font-size: 0.95rem; color: var(--text-main); background: #f8fafc; padding: 12px 16px; border-radius: 8px; border-left: 4px solid var(--primary); line-height: 1.5;">${nk.chiTiet}</div>
                        </div>
                        `;
            }).join('')}
                </div>
            </div>
            `;
        });

        container.innerHTML = html;
    };

    window.deleteKeHoach = function (id) {
        let kh = mockData.keHoachTrienKhai.find(k => k.id === id);
        if (kh) {
            kh.status = 1;
            renderView('module1');
        }
    };

    window.addTaskRow = function () {
        const tbody = document.getElementById('tasksBody');
        if (!tbody) return;
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><input type="text" class="form-control" placeholder="Nhập nội dung..."></td>
            <td><input type="date" class="form-control"></td>
            <td>
                <select class="form-control">
                    <option>Chọn đơn vị</option>
                    <option>Vụ Pháp chế</option>
                    <option>Sở Tư pháp</option>
                    <option>Cục KTVB&TCTHPL</option>
                    <option>Văn phòng UBND</option>
                </select>
            </td>
            <td style="width: 180px; max-width: 180px; overflow: visible;">
                <div class="custom-dropdown" style="position: relative; width: 100%; max-width: 100%;">
                    <button type="button" class="form-control dropdown-trigger" style="text-align: left; width: 100%; display: flex; align-items: center; justify-content: space-between;" onclick="const menu = this.nextElementSibling; menu.style.display = menu.style.display === 'block' ? 'none' : 'block'; event.stopPropagation();" title="Chọn đơn vị...">
                        <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1; padding-right: 4px; display: block;">Chọn đơn vị...</span>
                        <i class="fa-solid fa-chevron-down" style="font-size: 0.8rem; color: var(--text-muted); flex-shrink: 0;"></i>
                    </button>
                    <div class="dropdown-menu" style="display: none; position: absolute; top: 100%; left: 0; right: 0; z-index: 1000; background: #fff; border: 1px solid var(--border-color); border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); padding: 12px; min-width: 220px; box-sizing: border-box;">
                        <label style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; cursor: pointer; font-size: 0.9rem; font-weight: 600; color: var(--primary);"><input type="checkbox" value="Tất cả đơn vị" class="phoi-hop-item" onclick="window.togglePhoiHop(this, event)"> <span>Tất cả đơn vị</span></label>
                        <label style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; cursor: pointer; font-size: 0.9rem; font-weight: normal; color: var(--text-main);"><input type="checkbox" value="Sở Tài chính" class="phoi-hop-item" onclick="window.togglePhoiHop(this, event)"> <span>Sở Tài chính</span></label>
                        <label style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; cursor: pointer; font-size: 0.9rem; font-weight: normal; color: var(--text-main);"><input type="checkbox" value="Sở Nội vụ" class="phoi-hop-item" onclick="window.togglePhoiHop(this, event)"> <span>Sở Nội vụ</span></label>
                        <label style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; cursor: pointer; font-size: 0.9rem; font-weight: normal; color: var(--text-main);"><input type="checkbox" value="Sở Kế hoạch và Đầu tư" class="phoi-hop-item" onclick="window.togglePhoiHop(this, event)"> <span>Sở Kế hoạch và Đầu tư</span></label>
                        <label style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; cursor: pointer; font-size: 0.9rem; font-weight: normal; color: var(--text-main);"><input type="checkbox" value="Sở Tư pháp" class="phoi-hop-item" onclick="window.togglePhoiHop(this, event)"> <span>Sở Tư pháp</span></label>
                        <label style="display: flex; align-items: center; gap: 8px; margin-bottom: 0; cursor: pointer; font-size: 0.9rem; font-weight: normal; color: var(--text-main);"><input type="checkbox" value="Sở Xây dựng" class="phoi-hop-item" onclick="window.togglePhoiHop(this, event)"> <span>Sở Xây dựng</span></label>
                    </div>
                </div>
            </td>
            <td>
                <select class="form-control">
                    <option>Ban hành văn bản chi tiết</option>
                    <option>Giải thích Hiến pháp, luật, nghị quyết</option>
                    <option>Phổ biến, giáo dục pháp luật</option>
                    <option>Hướng dẫn áp dụng</option>
                    <option>Tập huấn chuyên môn</option>
                    <option>Kiểm tra, Rà soát</option>
                    <option>Pháp điển</option>
                    <option>Khác</option>
                </select>
            </td>
            <td>
                <select class="form-control">
                    <option>Khởi tạo</option>
                    <option>Đang thực hiện</option>
                    <option>Hoàn thành</option>
                </select>
            </td>
            <td>
                <input type="file" class="form-control" style="font-size: 0.8rem; padding: 4px;">
            </td>
            <td><input type="text" class="form-control" placeholder="Ghi chú..."></td>
            <td style="text-align: center;">
                <button class="icon-btn" style="color: var(--status-danger);" onclick="this.closest('tr').remove()"><i class="fa-solid fa-trash"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    };

    window.saveKeHoach = function (id, isDraft) {
        const soHieu = document.getElementById('khSoHieu').value.trim();
        const ten = document.getElementById('khTen').value.trim();
        const trichYeu = document.getElementById('khTrichYeu').value.trim();
        const loaiVanBan = document.getElementById('loaiVanBan').value;
        const parentKeHoachId = document.getElementById('parentPlanId').value;
        const coQuan = document.getElementById('khCoQuan').value;
        const ngayBanHanh = document.getElementById('ngayBanHanhInput').value;
        const targetSelector = document.getElementById('targetSelector').value;

        if (!soHieu || !ten || !ngayBanHanh || coQuan === 'Chọn cơ quan ban hành' || !targetSelector || !loaiVanBan) {
            alert('Vui lòng điền đầy đủ các thông tin bắt buộc (*)');
            return;
        }

        const congViecGoc = [];
        const taskRows = document.querySelectorAll('#tasksBody tr');
        taskRows.forEach(row => {
            const inputs = row.querySelectorAll('input, select');
            if(inputs.length === 0) return;
            const tenCongViec = row.cells[0].querySelector('input').value.trim();
            const thoiHan = row.cells[1].querySelector('input').value;
            const chuTri = row.cells[2].querySelector('select').value;
            const phoiHopInputs = row.cells[3].querySelectorAll('.phoi-hop-item:checked');
            const phoiHop = Array.from(phoiHopInputs).map(cb => cb.value).filter(val => val !== 'Tất cả đơn vị');
            const phanLoai = row.cells[4].querySelector('select').value;
            const trangThai = row.cells[5].querySelector('select').value;

            if (tenCongViec && chuTri !== 'Chọn đơn vị') {
                const nhiemVu = [];
                nhiemVu.push({ donVi: chuTri, trangThai: trangThai, minhChung: null });
                phoiHop.forEach(ph => {
                    nhiemVu.push({ donVi: ph, trangThai: trangThai, minhChung: null });
                });

                congViecGoc.push({
                    tenCongViec: tenCongViec,
                    nhiemVu: nhiemVu
                });
            }
        });

        const newPlan = {
            id: id || 'KH' + String(mockData.keHoachTrienKhai.length + 1).padStart(2, '0'),
            soHieu: soHieu,
            ten: ten,
            trichYeu: trichYeu,
            loaiVanBan: loaiVanBan,
            parentKeHoachId: parentKeHoachId || null,
            coQuan: coQuan,
            ngayBanHanh: ngayBanHanh,
            hanQuyDinh: '2026-06-30',
            trangThai: isDraft ? 'Lưu nháp' : 'Đang áp dụng',
            vanBanDich: [targetSelector],
            versionHistory: [],
            file: 'kh_trienkhai_new.pdf',
            congViecGoc: congViecGoc.length > 0 ? congViecGoc : undefined
        };

        if (id) {
            const index = mockData.keHoachTrienKhai.findIndex(k => k.id === id);
            if (index !== -1) {
                mockData.keHoachTrienKhai[index] = {
                    ...mockData.keHoachTrienKhai[index],
                    ...newPlan,
                    id: id,
                    versionHistory: mockData.keHoachTrienKhai[index].versionHistory || [],
                    file: mockData.keHoachTrienKhai[index].file || 'kh_trienkhai_new.pdf',
                    congViecGoc: newPlan.congViecGoc || mockData.keHoachTrienKhai[index].congViecGoc
                };
            }
        } else {
            mockData.keHoachTrienKhai.push(newPlan);
        }

        if (!isDraft) {
            alert('Lưu và bóc tách công việc thành công!');
            window.renderModule1CreateForm(newPlan.id, 'tasks');
        } else {
            alert('Đã lưu nháp!');
            window.renderModule1CreateForm(newPlan.id, 'info');
        }
    };

    window.renderModule1CreateForm = function (id = null, defaultTab = 'info') {
        let kh = id ? mockData.keHoachTrienKhai.find(k => k.id === id) : null;
        let vbOptions = mockData.vanBanQPPL.map(vb => `<option value="${vb.id}">${vb.soHieu} - ${vb.ten}</option>`).join('');

        contentWrapper.innerHTML = `
            <div class="glass-card">
                <div class="card-header" style="border-bottom: none; padding-bottom: 0;">
                    <div class="card-title"><i class="fa-solid fa-arrow-left" style="cursor:pointer; margin-right: 12px;" onclick="renderView('module1')"></i> ${kh ? 'Cập nhật' : 'Tạo mới'} Kế hoạch Triển khai</div>
                </div>

                <div style="display: flex; border-bottom: 1px solid var(--border-color); margin-bottom: 16px; padding: 0 24px; margin-top: 16px;">
                    <button class="m1-create-tab-btn active" style="padding: 12px 24px; font-weight: 600; border: none; background: transparent; border-bottom: 2px solid var(--primary); color: var(--primary); cursor: pointer;" onclick="switchM1CreateTab('m1-create-info', this)">Thông tin Kế hoạch</button>
                    <button class="m1-create-tab-btn" style="padding: 12px 24px; font-weight: 600; border: none; background: transparent; border-bottom: 2px solid transparent; color: var(--text-muted); cursor: pointer;" onclick="switchM1CreateTab('m1-create-tasks', this)">Chi tiết công việc</button>
                </div>
                
                <div id="m1-create-info" class="m1-create-tab-content" style="padding: 0 24px 24px 24px; display: block;">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
                    <div>
                        <div class="form-group">
                            <label class="form-label">Số hiệu <span style="color:red">*</span></label>
                            <input type="text" id="khSoHieu" class="form-control" placeholder="Ví dụ: 123/KH-UBND" value="${kh ? kh.soHieu : ''}">
                        </div>

                        <div class="form-group">
                            <label class="form-label">Loại văn bản <span style="color:red">*</span></label>
                            <select id="loaiVanBan" class="form-control">
                                <option value="">-- Chọn loại văn bản --</option>
                                <option value="Kế hoạch" ${kh && kh.loaiVanBan === 'Kế hoạch' ? 'selected' : ''}>Kế hoạch</option>
                                <option value="Công văn" ${kh && kh.loaiVanBan === 'Công văn' ? 'selected' : ''}>Công văn</option>
                                <option value="Chỉ thị" ${kh && kh.loaiVanBan === 'Chỉ thị' ? 'selected' : ''}>Chỉ thị</option>
                                <option value="Thông báo" ${kh && kh.loaiVanBan === 'Thông báo' ? 'selected' : ''}>Thông báo</option>
                                <option value="Biên bản" ${kh && kh.loaiVanBan === 'Biên bản' ? 'selected' : ''}>Biên bản</option>
                                <option value="Khác" ${kh && kh.loaiVanBan === 'Khác' ? 'selected' : ''}>Khác</option>
                            </select>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Trích yếu <span style="color:red"></span></label>
                            <textarea id="khTrichYeu" class="form-control" rows="1" placeholder="Nhập trích yếu kế hoạch...">${kh ? kh.trichYeu : ''}</textarea>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Ngày ban hành <span style="color:red">*</span></label>
                            <div style="position: relative; display: flex; align-items: center;">
                                <input id="ngayBanHanhDisplay" type="text" class="form-control" placeholder="dd/mm/yyyy" style="padding-right: 40px;" value="${kh ? formatDate(kh.ngayBanHanh) : ''}">
                                <input id="ngayBanHanhInput" type="date" lang="vi" style="position: absolute; right: 0; top: 0; bottom: 0; width: 40px; height: 100%; opacity: 0; cursor: pointer; z-index: 2;" aria-label="Chọn ngày ban hành" value="${kh ? kh.ngayBanHanh : ''}" onclick="try{this.showPicker()}catch(e){}">
                                <i class="fa-regular fa-calendar" style="position: absolute; right: 14px; color: var(--text-muted); z-index: 1; pointer-events: none;"></i>
                            </div>
                        </div>
                    </div>
                    
                    <div>
                        <div class="form-group">
                            <label class="form-label">Tên văn bản <span style="color:red">*</span></label>
                            <input type="text" id="khTen" class="form-control" placeholder="Ví dụ: Kế hoạch triển khai thi hành Luật Thủ đô" value="${kh && kh.ten ? kh.ten : ''}">
                        </div>

                        <div class="form-group">
                            <label class="form-label">Kế hoạch cha</label>
                            <div class="multi-select" id="parentPlanSelector" style="position: relative;">
                                <div class="multi-select-control" style="position: relative; display: flex; align-items: center;">
                                    <input type="text" id="parentPlanSearch" class="multi-select-input" placeholder="Tìm theo số hiệu, tên kế hoạch..." autocomplete="off" style="width: 100%; border: none; outline: none;" value="${kh && kh.parentKeHoachId ? (() => {
                const pKh = mockData.keHoachTrienKhai.find(k => k.id === kh.parentKeHoachId);
                return pKh ? `${pKh.soHieu} - ${pKh.trichYeu || pKh.ten || ''}` : '';
            })() : ''}">
                                    <input type="hidden" id="parentPlanId" value="${kh ? (kh.parentKeHoachId || '') : ''}">
                                    <span class="multi-select-arrow" style="position: absolute; right: 12px; cursor: pointer;"><i class="fa-solid fa-chevron-down"></i></span>
                                </div>
                                <div class="dropdown-list" id="parentPlanResults" style="display: none; position: absolute; top: 100%; left: 0; right: 0; background: white; border: 1px solid var(--border-color); border-radius: 8px; max-height: 200px; overflow-y: auto; z-index: 1000; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
                                </div>
                            </div>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Cơ quan ban hành <span style="color:red">*</span></label>
                            <select id="khCoQuan" class="form-control" style="flex: 1;">
                                <option ${!kh ? 'selected' : ''}>Chọn cơ quan ban hành</option>
                                <option ${kh && kh.coQuan === 'Bộ Tư pháp' ? 'selected' : ''}>Bộ Tư pháp</option>
                                <option ${kh && kh.coQuan === 'Bộ Nội vụ' ? 'selected' : ''}>Bộ Nội vụ</option>
                                <option ${kh && kh.coQuan === 'Bộ Khoa học và Công nghệ' ? 'selected' : ''}>Bộ Khoa học và Công nghệ</option>
                                <option ${kh && kh.coQuan === 'UBND TP Hà Nội' ? 'selected' : ''}>UBND TP Hà Nội</option>
                                <option ${kh && kh.coQuan === 'UBND Tỉnh Bắc Ninh' ? 'selected' : ''}>UBND Tỉnh Bắc Ninh</option>
                            </select>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Văn bản QPPL được triển khai <span style="color:red">*</span></label>
                            <select class="form-control" id="targetSelector">
                                <option value="">-- Chọn văn bản QPPL được triển khai --</option>
                                ${mockData.vanBanQPPL.map(vb => `<option value="${vb.id}" ${kh && kh.vanBanDich && kh.vanBanDich.includes(vb.id) ? 'selected' : ''}>${vb.soHieu} - ${vb.ten}</option>`).join('')}
                            </select>
                        </div>
                    </div>
                </div>

                <div class="form-group" style="margin-top: 24px;">
                    <label class="form-label">File đính kèm (PDF/Word)</label>
                    <div id="dropzone" style="border: 2px dashed var(--border-color); padding: 16px; text-align: center; border-radius: 8px; cursor: pointer;">
                        <i class="fa-solid fa-cloud-arrow-up" style="font-size: 2rem; color: var(--text-muted); margin-bottom: 12px;"></i>
                        <p>Kéo thả file vào đây hoặc <span style="color: var(--primary);">nhấn để chọn file</span></p>
                    </div>
                    <input type="file" id="fileAttachment" multiple style="display: none;" accept=".pdf,.doc,.docx">
                    <div id="fileList" style="margin-top: 12px; display: flex; flex-direction: column; gap: 8px;"></div>
                </div>
                <div class="form-group" style="margin-top: 24px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                        <label class="form-label" style="margin-bottom: 0;">Danh sách đầu công việc <span style="color:red">*</span></label>
                        <button class="btn btn-primary" style="padding: 4px 12px; font-size: 0.85rem;" onclick="addTaskRow()"><i class="fa-solid fa-plus"></i> Thêm công việc</button>
                    </div>
                    <div class="table-container" style="overflow: visible;">
                        <table class="data-table compact" id="tasksTable">
                            <thead>
                                <tr>
                                    <th style="min-width: 180px;">Nội dung công việc</th>
                                    <th style="min-width: 120px;">Thời hạn</th>
                                    <th style="min-width: 120px;">Chủ trì</th>
                                    <th style="width: 180px; min-width: 180px;">Phối hợp</th>
                                    <th style="min-width: 130px;">Phân loại</th>
                                    <th style="min-width: 120px;">Trạng thái</th>
                                    <th style="min-width: 130px;">Minh chứng</th>
                                    <th style="min-width: 120px;">Ghi chú</th>
                                    <th style="width: 40px;"></th>
                                </tr>
                            </thead>
                            <tbody id="tasksBody">
                                <tr>
                                    <td><input type="text" class="form-control" placeholder="Nhập nội dung..."></td>
                                    <td><input type="date" class="form-control"></td>
                                    <td>
                                        <select class="form-control">
                                            <option>Chọn đơn vị</option>
                                            <option>Vụ Pháp chế</option>
                                            <option>Sở Tư pháp</option>
                                            <option>Cục KTVB&TCTHPL</option>
                                            <option>Văn phòng UBND</option>
                                        </select>
                                    </td>
                                    <td style="width: 180px; max-width: 180px; overflow: visible;">
                                        <div class="custom-dropdown" style="position: relative; width: 100%; max-width: 100%;">
                                            <button type="button" class="form-control dropdown-trigger" style="text-align: left; width: 100%; display: flex; align-items: center; justify-content: space-between;" onclick="const menu = this.nextElementSibling; menu.style.display = menu.style.display === 'block' ? 'none' : 'block'; event.stopPropagation();" title="Chọn đơn vị...">
                                                <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1; padding-right: 4px; display: block;">Chọn đơn vị...</span>
                                                <i class="fa-solid fa-chevron-down" style="font-size: 0.8rem; color: var(--text-muted); flex-shrink: 0;"></i>
                                            </button>
                                            <div class="dropdown-menu" style="display: none; position: absolute; top: 100%; left: 0; right: 0; z-index: 1000; background: #fff; border: 1px solid var(--border-color); border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); padding: 12px; min-width: 220px; box-sizing: border-box;">
                                                <label style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; cursor: pointer; font-size: 0.9rem; font-weight: 600; color: var(--primary);"><input type="checkbox" value="Tất cả đơn vị" class="phoi-hop-item" onclick="window.togglePhoiHop(this, event)"> <span>Tất cả đơn vị</span></label>
                                                <label style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; cursor: pointer; font-size: 0.9rem; font-weight: normal; color: var(--text-main);"><input type="checkbox" value="Sở Tài chính" class="phoi-hop-item" onclick="window.togglePhoiHop(this, event)"> <span>Sở Tài chính</span></label>
                                                <label style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; cursor: pointer; font-size: 0.9rem; font-weight: normal; color: var(--text-main);"><input type="checkbox" value="Sở Nội vụ" class="phoi-hop-item" onclick="window.togglePhoiHop(this, event)"> <span>Sở Nội vụ</span></label>
                                                <label style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; cursor: pointer; font-size: 0.9rem; font-weight: normal; color: var(--text-main);"><input type="checkbox" value="Sở Kế hoạch và Đầu tư" class="phoi-hop-item" onclick="window.togglePhoiHop(this, event)"> <span>Sở Kế hoạch và Đầu tư</span></label>
                                                <label style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; cursor: pointer; font-size: 0.9rem; font-weight: normal; color: var(--text-main);"><input type="checkbox" value="Sở Tư pháp" class="phoi-hop-item" onclick="window.togglePhoiHop(this, event)"> <span>Sở Tư pháp</span></label>
                                                <label style="display: flex; align-items: center; gap: 8px; margin-bottom: 0; cursor: pointer; font-size: 0.9rem; font-weight: normal; color: var(--text-main);"><input type="checkbox" value="Sở Xây dựng" class="phoi-hop-item" onclick="window.togglePhoiHop(this, event)"> <span>Sở Xây dựng</span></label>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <select class="form-control">
                                            <option>Ban hành văn bản chi tiết</option>
                                            <option>Giải thích Hiến pháp, luật, nghị quyết</option>
                                            <option>Phổ biến, giáo dục pháp luật</option>
                                            <option>Hướng dẫn áp dụng</option>
                                            <option>Tập huấn chuyên môn</option> /* Phần này của KH triển khai*/
                                            <option>Kiểm tra, Rà soát</option>
                                            <option>Pháp điển</option>
                                            <option>Khác</option>
                                        </select>
                                    </td>
                                    <td>
                                        <select class="form-control">
                                            <option>Khởi tạo</option>
                                            <option>Đang thực hiện</option>
                                            <option>Hoàn thành</option>
                                        </select>
                                    </td>
                                    <td>
                                        <input type="file" class="form-control" style="font-size: 0.8rem; padding: 4px;">
                                    </td>
                                    <td><input type="text" class="form-control" placeholder="Ghi chú..."></td>
                                    <td style="text-align: center;">
                                        <button class="icon-btn" style="color: var(--status-danger);" onclick="this.closest('tr').remove()"><i class="fa-solid fa-trash"></i></button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div style="display: flex; gap: 12px; justify-content: flex-end; margin-top: 32px;">
                    <button class="btn btn-primary" style="background: transparent; border: 1px solid var(--border-color); color: var(--text-main);" onclick="renderView('module1')">Hủy</button>
                    <button class="btn btn-primary" style="background: var(--bg-surface); border: 1px solid var(--primary); color: var(--primary);" onclick="saveKeHoach(${kh ? `'${kh.id}'` : 'null'}, true)">Lưu Nháp</button>
                    <button class="btn btn-primary" onclick="saveKeHoach(${kh ? `'${kh.id}'` : 'null'}, false)">Lưu và Ban hành</button>
                </div>
                </div> <!-- End of m1-create-info tab -->

                <div id="m1-create-tasks" class="m1-create-tab-content" style="padding: 0 24px 24px 24px; display: none; min-height: 500px; flex-direction: column;">
                    ${kh && kh.congViecGoc && kh.congViecGoc.length > 0 ? `
                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; background: #f8fafc; border: 1px solid var(--border-color); border-radius: 8px; margin-bottom: 16px;">
                            <div style="font-weight: 600; color: var(--text-main); font-size: 1.1rem;"><i class="fa-solid fa-layer-group" style="color: var(--primary);"></i> Góc nhìn dữ liệu:</div>
                            <div style="display: flex; background: #e2e8f0; border-radius: 8px; padding: 4px;">
                                <button id="btn-create-view-A" class="btn active-view-btn" style="padding: 8px 20px; border: none; background: #fff; border-radius: 6px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); font-weight: 600; color: var(--primary); cursor: pointer; transition: all 0.2s;" onclick="switchM1TaskView('A', '${kh.id}', this, true)">
                                    Theo CÔNG VIỆC
                                </button>
                                <button id="btn-create-view-B" class="btn" style="padding: 8px 20px; border: none; background: transparent; font-weight: 600; color: var(--text-muted); cursor: pointer; transition: all 0.2s;" onclick="switchM1TaskView('B', '${kh.id}', this, true)">
                                    Theo ĐƠN VỊ
                                </button>
                            </div>
                        </div>
                        <div id="m1-create-task-list-container" style="flex: 1; overflow-y: auto; border: 1px solid var(--border-color); border-radius: 8px; background: #f8fafc;">
                            <!-- Rendered by JS -->
                        </div>
                    ` : `
                        <div style="padding: 48px; text-align: center; color: var(--text-muted);">
                            <i class="fa-solid fa-file-circle-plus" style="font-size: 3rem; margin-bottom: 16px; opacity: 0.5;"></i>
                            <div style="font-size: 1.1rem;">Vui lòng nhập thông tin Kế hoạch và bấm <strong>Lưu và Ban hành</strong> để hệ thống tự động bóc tách và hiển thị danh sách công việc.</div>
                        </div>
                    `}
                </div>
            </div>
        `;

        window.switchM1CreateTab = function(tabId, el) {
            document.querySelectorAll('.m1-create-tab-btn').forEach(btn => {
                btn.classList.remove('active');
                btn.style.borderBottomColor = 'transparent';
                btn.style.color = 'var(--text-muted)';
            });
            if (el) {
                el.classList.add('active');
                el.style.borderBottomColor = 'var(--primary)';
                el.style.color = 'var(--primary)';
            }

            document.querySelectorAll('.m1-create-tab-content').forEach(content => content.style.display = 'none');
            const activeContent = document.getElementById(tabId);
            if (activeContent) activeContent.style.display = tabId === 'm1-create-tasks' ? 'flex' : 'block';

            if (tabId === 'm1-create-tasks' && kh && kh.congViecGoc && kh.congViecGoc.length > 0) {
                window.m1CurrentTaskView = 'A'; // reset
                renderM1TaskList(kh.id, 'm1-create-task-list-container');
            }
        };

        if (defaultTab === 'tasks') {
            const taskBtn = contentWrapper.querySelectorAll('.m1-create-tab-btn')[1];
            if (taskBtn) window.switchM1CreateTab('m1-create-tasks', taskBtn);
        }

        const dropzone = document.getElementById('dropzone');
        const fileAttachment = document.getElementById('fileAttachment');
        const fileList = document.getElementById('fileList');
        let selectedFiles = [];

        if (dropzone && fileAttachment) {
            dropzone.addEventListener('click', () => fileAttachment.click());
            fileAttachment.addEventListener('change', (e) => {
                const files = Array.from(e.target.files);
                selectedFiles = [...selectedFiles, ...files];
                renderFileList();
                fileAttachment.value = '';
            });

            function renderFileList() {
                fileList.innerHTML = selectedFiles.map((file, index) => `
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; background: rgba(0,0,0,0.02); border: 1px solid var(--border-color); border-radius: 6px;">
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <i class="fa-solid fa-file-lines" style="color: var(--text-muted);"></i>
                            <span style="font-size: 0.9rem; color: var(--text-main);">${file.name}</span>
                            <span style="font-size: 0.75rem; color: var(--text-muted);">(${(file.size / 1024).toFixed(1)} KB)</span>
                        </div>
                        <button class="icon-btn" style="width: 28px; height: 28px; color: var(--status-danger);" onclick="window.removeFile(${index})"><i class="fa-solid fa-xmark"></i></button>
                    </div>
                `).join('');
            }

            window.removeFile = function (index) {
                selectedFiles.splice(index, 1);
                renderFileList();
            };
        }

        const ngayBanHanhInput = document.getElementById('ngayBanHanhInput');
        const ngayBanHanhDisplay = document.getElementById('ngayBanHanhDisplay');
        if (ngayBanHanhInput && ngayBanHanhDisplay) {
            ngayBanHanhInput.addEventListener('change', (event) => {
                ngayBanHanhDisplay.value = formatDate(event.target.value);
            });
            ngayBanHanhDisplay.addEventListener('blur', (event) => {
                const parsed = parseDateInput(event.target.value);
                if (parsed && parsed.includes('/')) {
                    const parts = parsed.split('/');
                    if (parts.length === 3) {
                        ngayBanHanhInput.value = `${parts[2]}-${parts[1]}-${parts[0]}`;
                        ngayBanHanhDisplay.value = parsed;
                    }
                }
            });
        }

        // Initialize Kế hoạch cha selector
        function initParentPlanSelector(currentId) {
            const selector = document.getElementById('parentPlanSelector');
            if (!selector) return;

            const searchInput = document.getElementById('parentPlanSearch');
            const hiddenInput = document.getElementById('parentPlanId');
            const resultsContainer = document.getElementById('parentPlanResults');
            const arrow = selector.querySelector('.multi-select-arrow');

            const availablePlans = mockData.keHoachTrienKhai.filter(kh => {
                return kh.status !== 1 && (!currentId || kh.id !== currentId);
            });

            const renderResults = (query = '') => {
                const normalized = query.toLowerCase().trim();
                const filtered = availablePlans.filter(p => {
                    const label = `${p.soHieu} ${p.trichYeu || ''} ${p.ten || ''}`.toLowerCase();
                    return normalized === '' || label.includes(normalized);
                });

                if (filtered.length === 0) {
                    resultsContainer.innerHTML = '<div class="dropdown-item empty">Không tìm thấy kế hoạch</div>';
                    return;
                }

                resultsContainer.innerHTML = `
                    <div class="dropdown-item" data-id="" style="color: var(--text-muted); font-style: italic; padding: 8px 12px; cursor: pointer;">-- Không chọn --</div>
                    ` + filtered.map(p => {
                    const isSelected = hiddenInput.value === p.id;
                    return `
                        <div class="dropdown-item${isSelected ? ' selected' : ''}" data-id="${p.id}" style="padding: 8px 12px; cursor: pointer;">
                            <div><strong>${p.soHieu}</strong> - ${p.trichYeu || p.ten || ''}</div>
                        </div>
                    `;
                }).join('');

                resultsContainer.querySelectorAll('.dropdown-item').forEach(item => {
                    item.addEventListener('click', (e) => {
                        e.stopPropagation();
                        const id = item.dataset.id;
                        hiddenInput.value = id;
                        if (id) {
                            const selectedPlan = availablePlans.find(p => p.id === id);
                            searchInput.value = selectedPlan ? `${selectedPlan.soHieu} - ${selectedPlan.trichYeu || selectedPlan.ten || ''}` : '';
                        } else {
                            searchInput.value = '';
                        }
                        resultsContainer.style.display = 'none';
                    });
                });
            };

            searchInput.addEventListener('input', (e) => {
                resultsContainer.style.display = 'block';
                renderResults(e.target.value);
            });

            searchInput.addEventListener('focus', () => {
                resultsContainer.style.display = 'block';
                renderResults(searchInput.value);
            });

            arrow.addEventListener('click', (e) => {
                e.stopPropagation();
                if (resultsContainer.style.display === 'none' || !resultsContainer.style.display) {
                    resultsContainer.style.display = 'block';
                    renderResults(searchInput.value);
                } else {
                    resultsContainer.style.display = 'none';
                }
            });

            document.addEventListener('click', (e) => {
                if (!selector.contains(e.target)) {
                    resultsContainer.style.display = 'none';
                }
            });
        }

        initParentPlanSelector(id);
    }

    function initTargetSelector(initialTargets = []) {
        const selector = document.getElementById('targetSelector');
        if (!selector) return;

        const searchInput = selector.querySelector('#targetSearch');
        const resultsContainer = selector.querySelector('#targetResults');
        const selectedContainer = selector.querySelector('#selectedTargets');
        let selectedTargets = initialTargets;

        const normalizeText = (text) => {
            return text
                .toLowerCase()
                .normalize('NFD')
                .replace(/\p{Diacritic}/gu, '')
                .replace(/[^\w\s/:-]/g, ' ')
                .replace(/\s+/g, ' ')
                .trim();
        };

        const renderPills = () => {
            selectedContainer.innerHTML = selectedTargets.map(id => {
                const item = mockData.vanBanQPPL.find(vb => vb.id === id);
                return item ? `<span class="pill" data-id="${item.id}">${item.soHieu} <strong>${item.ten}</strong><button type="button" class="remove-pill" data-id="${item.id}" aria-label="Xóa">×</button></span>` : '';
            }).join('');

            selectedContainer.querySelectorAll('.remove-pill').forEach(btn => {
                btn.addEventListener('click', (event) => {
                    event.stopPropagation();
                    const id = btn.dataset.id;
                    selectedTargets = selectedTargets.filter(itemId => itemId !== id);
                    renderPills();
                    renderResults(searchInput.value);
                });
            });
        };

        const renderResults = (query = '') => {
            const normalized = normalizeText(query);
            const filtered = mockData.vanBanQPPL.filter(vb => {
                const label = normalizeText(`${vb.soHieu} ${vb.ten}`);
                return normalized === '' || label.includes(normalized);
            });

            if (filtered.length === 0) {
                resultsContainer.innerHTML = '<div class="dropdown-item empty">Không tìm thấy văn bản</div>';
                return;
            }

            resultsContainer.innerHTML = filtered.map(vb => {
                const isSelected = selectedTargets.includes(vb.id);
                return `
                    <div class="dropdown-item${isSelected ? ' selected' : ''}" data-id="${vb.id}">
                        <div>
                            <strong>${vb.soHieu}</strong> - ${vb.ten}
                        </div>
                        <span class="item-tag">${isSelected ? 'Đã chọn' : 'Chọn'}</span>
                    </div>
                `;
            }).join('');

            resultsContainer.querySelectorAll('.dropdown-item').forEach(item => {
                item.addEventListener('click', (event) => {
                    event.stopPropagation();
                    const id = item.dataset.id;
                    if (!selectedTargets.includes(id)) {
                        selectedTargets.push(id);
                        renderPills();
                        renderResults(searchInput.value);
                        searchInput.focus();
                    }
                });
            });
        };

        searchInput.addEventListener('input', (event) => {
            resultsContainer.style.display = 'block';
            renderResults(event.target.value);
        });

        searchInput.addEventListener('focus', () => {
            resultsContainer.style.display = 'block';
            renderResults(searchInput.value);
        });

        document.addEventListener('click', (event) => {
            if (!selector.contains(event.target)) {
                resultsContainer.style.display = 'none';
            }
        });

        const arrow = selector.querySelector('.multi-select-arrow');
        if (arrow) {
            arrow.style.cursor = 'pointer';
            arrow.addEventListener('click', () => {
                if (resultsContainer.style.display === 'none' || !resultsContainer.style.display) {
                    resultsContainer.style.display = 'block';
                    searchInput.focus();
                    renderResults(searchInput.value);
                } else {
                    resultsContainer.style.display = 'none';
                }
            });
        }

        // Hide by default
        resultsContainer.style.display = 'none';

        renderPills();
        renderResults('');
    }

    window.switchTab = function (tabId) {
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        document.querySelector(`.tab-btn[onclick="switchTab('${tabId}')"]`).classList.add('active');
        document.getElementById(tabId).classList.add('active');
    };

    window.renderModule1DetailView = function (id, defaultTab = 'pdf') {
        let kh = mockData.keHoachTrienKhai.find(k => k.id === id);
        if (!kh) return;

        // Find newest version to build complete timeline
        let newestKh = kh;
        let parent = mockData.keHoachTrienKhai.find(k => k.versionHistory && k.versionHistory.includes(newestKh.id));
        while (parent) {
            newestKh = parent;
            parent = mockData.keHoachTrienKhai.find(k => k.versionHistory && k.versionHistory.includes(newestKh.id));
        }

        let historyArr = [newestKh];
        let traverseHistory = (doc) => {
            if (doc.versionHistory && doc.versionHistory.length > 0) {
                doc.versionHistory.forEach(vId => {
                    let oldV = mockData.keHoachTrienKhai.find(k => k.id === vId);
                    if (oldV && !historyArr.includes(oldV)) {
                        historyArr.push(oldV);
                        traverseHistory(oldV);
                    }
                });
            }
        };
        traverseHistory(newestKh);

        let timelineHTML = historyArr.map((v, idx) => {
            let isCurrentView = (v.id === id);
            let circleColor = isCurrentView ? 'var(--primary)' : 'var(--text-muted)';
            let titleColor = isCurrentView ? 'var(--primary)' : 'var(--text-main)';

            return `
            <div style="position: relative; padding-left: 30px; margin-bottom: 24px;">
                <div style="position: absolute; left: 0; top: 0; width: 14px; height: 14px; border-radius: 50%; background: ${circleColor}; z-index: 2; ${isCurrentView ? 'box-shadow: 0 0 0 3px rgba(29, 78, 216, 0.2);' : ''}"></div>
                ${idx < historyArr.length - 1 ? `<div style="position: absolute; left: 6px; top: 14px; bottom: -24px; width: 2px; background: var(--border-color); z-index: 1;"></div>` : ''}
                <h4 style="margin-bottom: 4px; color: ${titleColor}; cursor: pointer;" onclick="renderModule1DetailView('${v.id}')">${v.soHieu} ${isCurrentView ? `<span style="font-size: 0.7rem; background: #eff6ff; color: var(--primary); padding: 2px 6px; border-radius: 4px; margin-left: 8px; vertical-align: middle;">Đang xem</span>` : ''}</h4>
                <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 8px;">Ban hành: ${formatDate(v.ngayBanHanh)} • Trạng thái: ${v.trangThai}</div>
                ${v.lyDoThayThe ? `<div style="font-size: 0.85rem; background: rgba(0,0,0,0.02); padding: 8px; border-radius: 4px; border-left: 3px solid var(--status-warning);"><strong>Lý do bị thay thế:</strong> ${v.lyDoThayThe}</div>` : ''}
            </div>
            `;
        }).join('');

        window.m1CurrentTaskView = 'A'; // Default view

        contentWrapper.innerHTML = `
            <div class="glass-card" style="height: 100%; display: flex; flex-direction: column;">
                <div class="card-header" style="flex-shrink: 0; margin-bottom: 16px;">
                    <div class="card-title"><i class="fa-solid fa-arrow-left" style="cursor:pointer; margin-right: 12px; color: var(--primary);" onclick="renderView('module1')"></i> Chi tiết Kế hoạch: ${kh.soHieu}</div>
                </div>

                <div style="display: flex; border-bottom: 1px solid var(--border-color); margin-bottom: 16px; padding: 0 16px;">
                    <button class="m1-detail-tab-btn active" style="padding: 12px 24px; font-weight: 600; border: none; background: transparent; border-bottom: 2px solid var(--primary); color: var(--primary); cursor: pointer;" onclick="switchM1DetailTab('m1-detail-pdf', this)">Nội dung Kế hoạch</button>
                    <button class="m1-detail-tab-btn" style="padding: 12px 24px; font-weight: 600; border: none; background: transparent; border-bottom: 2px solid transparent; color: var(--text-muted); cursor: pointer;" onclick="switchM1DetailTab('m1-detail-tasks', this)">Danh sách Công việc</button>
                </div>

                <!-- Tab: PDF Viewer -->
                <div id="m1-detail-pdf" class="m1-detail-tab-content" style="display: flex; flex: 1; min-height: 0;">
                    <div style="flex: 1; min-width: 0; border: 1px solid var(--border-color); border-radius: 8px; background: #fff; display: flex; flex-direction: column; overflow: hidden;">
                        <div style="display: flex; flex-direction: column; height: 100%; background: #e2e8f0;">
                            <div style="background: #cbd5e1; padding: 8px 16px; display: flex; justify-content: space-between; align-items: center; font-size: 0.85rem;">
                                <span><i class="fa-solid fa-file-pdf" style="color: #dc2626; margin-right: 8px;"></i>${kh.file}</span>
                                <div style="display: flex; gap: 12px; color: var(--text-muted);">
                                    <i class="fa-solid fa-magnifying-glass-minus"></i>
                                    <span>100%</span>
                                    <i class="fa-solid fa-magnifying-glass-plus"></i>
                                    <i class="fa-solid fa-print" style="margin-left: 12px;"></i>
                                    <i class="fa-solid fa-download"></i>
                                </div>
                            </div>
                            <div style="flex: 1; padding: 20px; overflow-y: auto; display: flex; justify-content: center;">
                                <div style="width: 80%; background: white; padding: 40px; box-shadow: var(--shadow-sm); min-height: 800px; display: flex; align-items: center; justify-content: center;">
                                    <p style="color: #94a3b8; text-align: center;">(Bản scan PDF gốc của Kế hoạch hiển thị tại đây)</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Tab: Tasks with Multi-view Switcher -->
                <div id="m1-detail-tasks" class="m1-detail-tab-content" style="display: none; flex-direction: column; flex: 1; min-height: 0;">
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; background: #f8fafc; border: 1px solid var(--border-color); border-radius: 8px; margin-bottom: 16px;">
                        <div style="font-weight: 600; color: var(--text-main); font-size: 1.1rem;"><i class="fa-solid fa-layer-group" style="color: var(--primary);"></i> Góc nhìn dữ liệu:</div>
                        <div style="display: flex; background: #e2e8f0; border-radius: 8px; padding: 4px;">
                            <button id="btn-view-A" class="btn active-view-btn" style="padding: 8px 20px; border: none; background: #fff; border-radius: 6px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); font-weight: 600; color: var(--primary); cursor: pointer; transition: all 0.2s;" onclick="switchM1TaskView('A', '${kh.id}', this)">
                                Theo CÔNG VIỆC
                            </button>
                            <button id="btn-view-B" class="btn" style="padding: 8px 20px; border: none; background: transparent; font-weight: 600; color: var(--text-muted); cursor: pointer; transition: all 0.2s;" onclick="switchM1TaskView('B', '${kh.id}', this)">
                                Theo ĐƠN VỊ
                            </button>
                        </div>
                    </div>
                    <div id="m1-task-list-container" style="flex: 1; overflow-y: auto; border: 1px solid var(--border-color); border-radius: 8px; background: #f8fafc; min-height: 500px;">
                        <!-- Rendered by JS -->
                    </div>
                </div>
            </div>
        `;

        window.switchM1DetailTab = function(tabId, el) {
            document.querySelectorAll('.m1-detail-tab-btn').forEach(btn => {
                btn.classList.remove('active');
                btn.style.borderBottomColor = 'transparent';
                btn.style.color = 'var(--text-muted)';
            });
            el.classList.add('active');
            el.style.borderBottomColor = 'var(--primary)';
            el.style.color = 'var(--primary)';

            document.querySelectorAll('.m1-detail-tab-content').forEach(content => content.style.display = 'none');
            const activeContent = document.getElementById(tabId);
            if (activeContent) activeContent.style.display = tabId === 'm1-detail-tasks' ? 'flex' : 'flex';
            
            if (tabId === 'm1-detail-tasks') {
                renderM1TaskList(kh.id);
            }
        };

        window.switchM1TaskView = function(viewType, khId, el) {
            window.m1CurrentTaskView = viewType;
            const btnA = document.getElementById('btn-view-A');
            const btnB = document.getElementById('btn-view-B');
            
            btnA.style.background = 'transparent';
            btnA.style.boxShadow = 'none';
            btnA.style.color = 'var(--text-muted)';
            
            btnB.style.background = 'transparent';
            btnB.style.boxShadow = 'none';
            btnB.style.color = 'var(--text-muted)';
            
            el.style.background = '#fff';
            el.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
            el.style.color = 'var(--primary)';

            renderM1TaskList(khId);
        };

        if (defaultTab === 'tasks') {
            const taskBtn = contentWrapper.querySelectorAll('.m1-detail-tab-btn')[1];
            if (taskBtn) window.switchM1DetailTab('m1-detail-tasks', taskBtn);
        }
    }

    window.renderM1TaskList = function(khId) {
        const container = document.getElementById('m1-task-list-container');
        if (!container) return;
        let kh = mockData.keHoachTrienKhai.find(k => k.id === khId);
        if (!kh || !kh.congViecGoc || kh.congViecGoc.length === 0) {
            container.innerHTML = '<div style="padding: 24px; text-align: center; color: var(--text-muted);">Kế hoạch này chưa có dữ liệu công việc.</div>';
            return;
        }

        const isViewB = window.m1CurrentTaskView === 'B';
        const currentUserAgency = mockData.currentUser.agency;
        const isAdmin = mockData.currentUser.level === 0 || mockData.currentUser.level === 1;

        let html = '';

        if (!isViewB) {
            // View A: Theo CÔNG VIỆC
            html += '<div style="display: flex; flex-direction: column; gap: 16px; padding: 16px;">';
            kh.congViecGoc.forEach((cv, idx) => {
                html += `
                    <div style="border: 1px solid var(--border-color); border-radius: 8px; background: #fff; overflow: hidden; box-shadow: 0 1px 2px rgba(0,0,0,0.03);">
                        <div style="background: #f8fafc; padding: 12px 16px; border-bottom: 1px solid var(--border-color); font-weight: 600; color: var(--primary); font-size: 1.05rem;">
                            Công việc ${idx + 1}: ${cv.tenCongViec}
                        </div>
                        <div style="padding: 0;">
                `;
                if (cv.nhiemVu && cv.nhiemVu.length > 0) {
                    cv.nhiemVu.forEach(nv => {
                        let statusColor = 'var(--text-muted)';
                        let statusIcon = '<i class="fa-regular fa-circle"></i>';
                        if (nv.trangThai === 'Đã thực hiện') { statusColor = 'var(--status-success)'; statusIcon = '<i class="fa-solid fa-check"></i>'; }
                        else if (nv.trangThai === 'Đang thực hiện') { statusColor = 'var(--status-warning)'; statusIcon = '<i class="fa-solid fa-clock-rotate-left"></i>'; }
                        else if (nv.trangThai === 'Quá hạn') { statusColor = 'var(--status-danger)'; statusIcon = '<i class="fa-solid fa-triangle-exclamation"></i>'; }
                        
                        html += `
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; border-bottom: 1px solid #f1f5f9;">
                                <div style="display: flex; align-items: center; gap: 12px; flex: 1;">
                                    <i class="fa-solid fa-building" style="color: var(--text-muted);"></i>
                                    <span style="font-weight: 500;">${nv.donVi}</span>
                                </div>
                                <div style="display: flex; align-items: center; justify-content: flex-end; gap: 16px; flex: 1;">
                                    <span style="color: ${statusColor}; font-size: 0.9rem; display: flex; align-items: center; gap: 6px; width: 130px;">
                                        ${statusIcon} ${nv.trangThai}
                                    </span>
                                    ${nv.minhChung 
                                        ? `<button class="btn btn-secondary" style="padding: 4px 10px; font-size: 0.8rem; width: 160px;" onclick="window.openFileViewer('${nv.minhChung}')"><i class="fa-regular fa-eye"></i> Xem file minh chứng</button>` 
                                        : `<div style="width: 160px; font-size: 0.8rem; color: var(--text-muted); font-style: italic; text-align: center;">Chưa đính kèm</div>`
                                    }
                                </div>
                            </div>
                        `;
                    });
                } else {
                    html += '<div style="padding: 12px 16px; color: var(--text-muted); font-size: 0.9rem;">Chưa phân công nhiệm vụ.</div>';
                }
                html += `</div></div>`;
            });
            html += '</div>';
        } else {
            // View B: Theo ĐƠN VỊ
            let agencyTasks = {}; 
            
            kh.congViecGoc.forEach((cv, idx) => {
                if (cv.nhiemVu && cv.nhiemVu.length > 0) {
                    cv.nhiemVu.forEach(nv => {
                        // Tự động lọc theo đơn vị đang đăng nhập nếu không phải Admin
                        if (!isAdmin && nv.donVi !== currentUserAgency) return;

                        if (!agencyTasks[nv.donVi]) agencyTasks[nv.donVi] = [];
                        agencyTasks[nv.donVi].push({
                            tenCongViec: `Công việc ${idx + 1}: ${cv.tenCongViec}`,
                            trangThai: nv.trangThai,
                            minhChung: nv.minhChung
                        });
                    });
                }
            });

            if (Object.keys(agencyTasks).length === 0) {
                html += `<div style="padding: 32px; text-align: center; color: var(--text-muted); font-size: 1.1rem;"><i class="fa-solid fa-inbox" style="font-size: 2rem; margin-bottom: 12px; display: block; opacity: 0.5;"></i>Không có nhiệm vụ nào được giao cho đơn vị của bạn (${currentUserAgency}).</div>`;
            } else {
                html += '<div style="display: flex; flex-direction: column; gap: 24px; padding: 16px;">';
                for (let donVi in agencyTasks) {
                    html += `
                        <div style="border: 1px solid var(--border-color); border-radius: 8px; background: #fff; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
                            <div style="background: #1e293b; color: #fff; padding: 12px 16px; font-weight: 600; text-transform: uppercase; display: flex; align-items: center; gap: 8px;">
                                <i class="fa-solid fa-briefcase"></i> WORKSPACE CỦA: ${donVi}
                            </div>
                            <div style="padding: 0;">
                    `;
                    agencyTasks[donVi].forEach(nv => {
                        let statusColor = 'var(--text-muted)';
                        let statusIcon = '<i class="fa-regular fa-circle"></i>';
                        if (nv.trangThai === 'Đã thực hiện') { statusColor = 'var(--status-success)'; statusIcon = '<i class="fa-solid fa-check"></i>'; }
                        else if (nv.trangThai === 'Đang thực hiện') { statusColor = 'var(--status-warning)'; statusIcon = '<i class="fa-solid fa-clock-rotate-left"></i>'; }
                        else if (nv.trangThai === 'Quá hạn') { statusColor = 'var(--status-danger)'; statusIcon = '<i class="fa-solid fa-triangle-exclamation"></i>'; }

                        html += `
                            <div style="display: flex; justify-content: space-between; align-items: center; padding: 16px; border-bottom: 1px solid #f1f5f9;">
                                <div style="flex: 1; padding-right: 24px;">
                                    <div style="font-weight: 500; color: var(--text-main); margin-bottom: 8px; font-size: 1.05rem;">${nv.tenCongViec}</div>
                                    <span style="color: ${statusColor}; font-size: 0.85rem; display: inline-flex; align-items: center; gap: 4px; background: rgba(0,0,0,0.02); padding: 4px 8px; border-radius: 4px; border: 1px solid #e2e8f0; font-weight: 500;">
                                        ${statusIcon} ${nv.trangThai}
                                    </span>
                                </div>
                                <div style="display: flex; align-items: center; gap: 12px; flex-shrink: 0;">
                                    ${nv.minhChung 
                                        ? `
                                        <button class="btn btn-secondary" style="padding: 6px 12px; border: 1px solid #e2e8f0; border-radius: 6px; background: #fff; cursor: pointer; transition: all 0.2s;" onclick="window.openFileViewer('${nv.minhChung}')" onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background='#fff'">
                                            <i class="fa-solid fa-file-pdf" style="color: #dc2626;"></i> ${nv.minhChung}
                                        </button>
                                        ` 
                                        : `
                                        <label class="btn btn-primary" style="padding: 6px 12px; background: #eff6ff; color: var(--primary); border: 1px dashed var(--primary); border-radius: 6px; cursor: pointer; transition: all 0.2s; font-size: 0.9rem;" onmouseover="this.style.background='#dbeafe'" onmouseout="this.style.background='#eff6ff'">
                                            <input type="file" style="display:none;" onchange="alert('Tính năng tải lên minh chứng cho nhiệm vụ này đang được phát triển.')">
                                            <i class="fa-solid fa-paperclip"></i> Đính kèm file minh chứng
                                        </label>
                                        `
                                    }
                                </div>
                            </div>
                        `;
                    });
                    html += `</div></div>`;
                }
                html += '</div>';
            }
        }

        container.innerHTML = html;
    };

    function renderModule2View() {
        if (window.renderModule2ViewFull) {
            window.renderModule2ViewFull();
        } else {
            console.error("renderModule2ViewFull is not defined yet.");
        }
    }

    function generateTreeHTML(node) {
        const hasChildren = node.children && node.children.length > 0;
        let childrenHTML = '';
        if (hasChildren) {
            childrenHTML = `<div class="tree-children">${node.children.map(child => generateTreeHTML(child)).join('')}</div>`;
        }

        let badgeStatus = '';
        if (node.status === 'green') badgeStatus = '<span class="badge-status badge-success">Đúng hạn</span>';
        if (node.status === 'yellow') badgeStatus = '<span class="badge-status badge-warning">Quá hạn</span>';
        if (node.status === 'red') badgeStatus = '<span class="badge-status badge-danger">Chưa ban hành</span>';

        return `
            <div class="tree-node ${node.id === 'T0' ? 'expanded' : ''}">
                <div class="tree-content" style="display: flex; align-items: center; width: 100%;">
                    <div class="tree-toggle">
                        ${hasChildren ? `<i class="fa-solid ${node.id === 'T0' ? 'fa-chevron-down' : 'fa-chevron-right'}"></i>` : '<i class="fa-solid fa-minus" style="opacity: 0.3;"></i>'}
                    </div>
                    <div class="tree-status status-${node.status}" style="margin-right: 12px;"></div>
                    <div class="tree-label" style="flex: 1; display: flex; align-items: center; gap: 10px;">
                        <span>${node.name}</span>
                        <span style="color: var(--text-muted); font-size: 0.8rem; font-weight: normal;">(Ngày KH: ${node.date || 'N/A'})</span>
                        ${node.linhVuc ? `<span class="badge-status" style="background: rgba(29,78,216,0.1); color: var(--primary); font-size: 0.75rem; font-weight: 500; border: 1px solid rgba(29,78,216,0.2);">${node.linhVuc}</span>` : ''}
                    </div>
                    <div style="display: flex; align-items: center; gap: 12px;">
                        ${badgeStatus}
                        ${node.id && !node.id.toString().startsWith('ROOT') && node.id !== 'T0' ? `<button class="icon-btn" style="padding: 4px;" title="Mở chi tiết kế hoạch" onclick="event.stopPropagation(); renderM2CreateKeHoachForm('${node.id}')"><i class="fa-solid fa-up-right-from-square"></i></button>` : ''}
                    </div>
                </div>
                ${childrenHTML}
            </div>
        `;
    }

    window.m3CurrentPage = window.m3CurrentPage || 1;
    window.changeM3Page = function (p) { window.m3CurrentPage = p; renderModule3View(); };

    window.m3Sort = window.m3Sort || {
        column: 'date',
        dir: 'desc'
    };

    window.toggleM3Sort = function (column) {
        if (window.m3Sort.column === column) {
            window.m3Sort.dir = window.m3Sort.dir === 'asc' ? 'desc' : 'asc';
        } else {
            window.m3Sort.column = column;
            window.m3Sort.dir = 'asc';
        }
        renderModule3View();
    };

    window.deleteM3DeNghi = function(id) {
        if(mockData.faqData) {
            mockData.faqData = mockData.faqData.filter(q => q.id !== id);
        }
        renderModule3View();
    };

    function getM3SortIcon(column) {
        if (window.m3Sort.column !== column) return '<i class="fa-solid fa-sort" style="margin-left: 4px; color: var(--text-muted); opacity: 0.6;"></i>';
        return window.m3Sort.dir === 'asc'
            ? '<i class="fa-solid fa-sort-up" style="margin-left: 4px; color: var(--primary);"></i>'
            : '<i class="fa-solid fa-sort-down" style="margin-left: 4px; color: var(--primary);"></i>';
    }

    // Search and filter states for Module 3
    window.m3Filters = window.m3Filters || {
        searchText: '',
        vanBanId: '',
        coQuanHuongDan: '',
        coQuanDeNghi: '',
        unresolvedOnly: false
    };

    function renderModule3View() {
        const pageSize = 10;

        // Filter logic
        let filtered = mockData.faqData.filter(q => {
            if (window.m3Filters.searchText && !q.noiDung.toLowerCase().includes(window.m3Filters.searchText.toLowerCase())) return false;
            if (window.m3Filters.vanBanId && (!q.vanBanList || !q.vanBanList.includes(window.m3Filters.vanBanId))) return false;
            if (window.m3Filters.coQuanHuongDan && q.coQuanHuongDan !== window.m3Filters.coQuanHuongDan) return false;
            if (window.m3Filters.coQuanDeNghi && q.coQuanDeNghi !== window.m3Filters.coQuanDeNghi) return false;
            if (window.m3Filters.unresolvedOnly && q.trangThai === 'Đã ban hành hướng dẫn') return false;
            return true;
        });

        // Sort logic
        if (window.m3Sort && window.m3Sort.column) {
            filtered.sort((a, b) => {
                let valA = a[window.m3Sort.column] || '';
                let valB = b[window.m3Sort.column] || '';
                if (valA < valB) return window.m3Sort.dir === 'asc' ? -1 : 1;
                if (valA > valB) return window.m3Sort.dir === 'asc' ? 1 : -1;
                return 0;
            });
        }

        const totalItems = filtered.length;
        const totalPages = Math.ceil(totalItems / pageSize) || 1;
        if (window.m3CurrentPage > totalPages) window.m3CurrentPage = totalPages;
        const startIndex = (window.m3CurrentPage - 1) * pageSize;
        const paginatedData = filtered.slice(startIndex, startIndex + pageSize);

        let rows = paginatedData.map((q, index) => {
            const stt = startIndex + index + 1;
            let badgeClass = 'badge-warning';
            if (q.trangThai === 'Đã ban hành hướng dẫn') badgeClass = 'badge-success';
            else if (q.trangThai === 'Chờ tiếp nhận') badgeClass = 'badge-danger';
            else if (q.trangThai === 'Chuyển trả') badgeClass = 'badge-danger';

            let docSoHieus = (q.vanBanList || []).map(vid => {
                let vb = mockData.vanBanQPPL.find(v => v.id === vid);
                return vb ? `${vb.soHieu} - ${vb.ten}` : vid;
            }).join(', ');

            let showHourglass = false;
            if (q.thoiHanXuly && q.trangThai !== 'Đã ban hành hướng dẫn') {
                const deadlineDate = new Date(q.thoiHanXuly);
                const today = new Date();
                deadlineDate.setHours(0, 0, 0, 0);
                today.setHours(0, 0, 0, 0);
                const diffTime = deadlineDate - today;
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                if (diffDays >= 0 && diffDays <= 5) {
                    showHourglass = true;
                }
            }

            return `
                <tr style="cursor: pointer;" onclick="renderModule3DetailView('${q.id}')">
                    <td>${stt}</td>
                    <td>
                        <div style="max-width: 250px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; text-overflow: ellipsis; line-height: 1.4; font-weight: 500;" title="${docSoHieus || 'N/A'}">
                            ${docSoHieus || 'N/A'}
                        </div>
                    </td>
                    <td>${q.coQuanDeNghi}</td>
                    <td>${q.coQuanHuongDan}</td>
                    <td>
                        <div style="max-width: 250px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; text-overflow: ellipsis; line-height: 1.4;" title="${q.noiDung}">
                            ${q.noiDung}
                        </div>
                    </td>
                    <td>${formatDate(q.date)}</td>
                    <td>${formatDate(q.thoiHanXuly) || '<span style="color: var(--text-muted); font-style: italic;">Chưa xác định</span>'}</td>
                    <td><span class="badge-status ${badgeClass}">${q.trangThai}</span></td>
                    <td>
                        <div style="display: flex; gap: 12px; align-items: center; flex-wrap: nowrap;">
                            <button class="icon-btn" style="color: var(--primary); font-size: 1.15rem;" title="Xem chi tiết" onclick="event.stopPropagation(); renderModule3DetailView('${q.id}')"><i class="fa-regular fa-eye"></i></button>
                            <button class="icon-btn" style="color: #f59e0b;" title="Xử lý" onclick="event.stopPropagation(); renderModule3DetailView('${q.id}')"><i class="fa-regular fa-pen-to-square"></i></button>
                            ${q.trangThai === 'Chờ tiếp nhận' && q.coQuanDeNghi === mockData.currentUser.agency ? `<button class="icon-btn" style="color: var(--status-danger);" title="Xóa" onclick="event.stopPropagation(); if(confirm('Xác nhận xóa đề nghị này?')) { window.deleteM3DeNghi('${q.id}') }"><i class="fa-regular fa-trash-can"></i></button>` : ''}
                            ${showHourglass ? `<i class="fa-solid fa-hourglass-half" style="color: #dc2626;" title="Sắp đến hạn xử lý (dưới 5 ngày)"></i>` : ''}
                        </div>
                    </td>
                </tr>
            `;
        }).join('');

        // Get unique lists for filters
        let allDeNghi = Array.from(new Set(mockData.faqData.map(q => q.coQuanDeNghi)));
        let allHuongDan = Array.from(new Set(mockData.faqData.map(q => q.coQuanHuongDan)));

        contentWrapper.innerHTML = `
            <div class="glass-card" style="margin-bottom: 24px; min-height: 500px; display: flex; flex-direction: column;">
                <div class="card-header" style="flex-shrink: 0;">
                    <div class="card-title">Hỏi đáp Nghiệp vụ & Hướng dẫn liên cấp</div>
                    <button class="btn btn-primary" onclick="renderModule3CreateForm()"><i class="fa-solid fa-plus"></i> Tạo đề nghị hướng dẫn</button>
                </div>

                
                <div id="alert-banner" style="display: none; background: var(--status-danger-bg); border: 1px solid var(--status-danger); padding: 16px; border-radius: 8px; margin: 0 24px 20px 24px; align-items: center; gap: 12px;">
                    <i class="fa-solid fa-triangle-exclamation" style="color: var(--status-danger); font-size: 1.5rem;"></i>
                    <div>
                        <h4 style="color: var(--status-danger); margin-bottom: 4px;">Cảnh báo vướng mắc hệ thống</h4>
                        <p style="font-size: 0.9rem; color: #1e293b;" id="alert-message"></p>
                    </div>
                </div>

                <!-- Advanced Filters -->
                <div style="display: flex; gap: 12px; padding: 0 24px 20px 24px; flex-wrap: wrap;">
                    <div class="search-bar" style="flex: 2; min-width: 200px;">
                        <i class="fa-solid fa-magnifying-glass"></i>
                        <input type="text" id="m3SearchText" placeholder="Tìm theo nội dung đề nghị..." style="width: 100%;" value="${window.m3Filters.searchText}">
                    </div>
                    <select class="form-control" id="m3FilterVB" style="flex: 1; min-width: 150px;">
                        <option value="">Tất cả Văn bản</option>
                        ${mockData.vanBanQPPL.map(vb => `<option value="${vb.id}" ${window.m3Filters.vanBanId === vb.id ? 'selected' : ''}>${vb.soHieu}</option>`).join('')}
                    </select>
                    <select class="form-control" id="m3FilterCoQuanDeNghi" style="flex: 1; min-width: 150px;">
                        <option value="">Tất cả Đơn vị đề nghị</option>
                        ${allDeNghi.map(cq => `<option value="${cq}" ${window.m3Filters.coQuanDeNghi === cq ? 'selected' : ''}>${cq}</option>`).join('')}
                    </select>
                    <select class="form-control" id="m3FilterCoQuanHuongDan" style="flex: 1; min-width: 150px;">
                        <option value="">Tất cả Cơ quan hướng dẫn</option>
                        ${allHuongDan.map(cq => `<option value="${cq}" ${window.m3Filters.coQuanHuongDan === cq ? 'selected' : ''}>${cq}</option>`).join('')}
                    </select>
                    <button class="btn btn-primary" onclick="applyM3Filters()"><i class="fa-solid fa-filter"></i> Lọc</button>
                </div>

                <div class="table-container" style="padding: 0 24px; flex: 1;">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th style="width: 50px;">STT</th>
                                <th>Văn bản được HD</th>
                                <th>Đơn vị đề nghị</th>
                                <th>Cơ quan hướng dẫn</th>
                                <th>Nội dung vướng mắc</th>
                                <th style="cursor: pointer;" onclick="toggleM3Sort('date')">Ngày tạo ${getM3SortIcon('date')}</th>
                                <th style="cursor: pointer;" onclick="toggleM3Sort('thoiHanXuly')">Hạn xử lý ${getM3SortIcon('thoiHanXuly')}</th>
                                <th>Trạng thái</th>
                                <th>Thao tác</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${rows.length ? rows : '<tr><td colspan="9" style="text-align:center">Không tìm thấy kết quả phù hợp</td></tr>'}
                        </tbody>
                    </table>
                </div>
                <div style="padding: 0 24px 20px 24px;">
                    ${window.renderPaginationUI(totalItems, window.m3CurrentPage, pageSize, 'window.changeM3Page')}
                </div>
            </div>
        `;

        // Check if any document has >= 5 questions to trigger alert
        checkM3SystemAlerts();
    }

    window.filterM3ByAlertDoc = function (vid) {
        window.m3Filters.vanBanId = vid;
        window.m3Filters.searchText = '';
        window.m3Filters.coQuanHuongDan = '';
        window.m3Filters.coQuanDeNghi = '';
        window.m3Filters.unresolvedOnly = true;
        window.m3CurrentPage = 1;

        const filterVbSelect = document.getElementById('m3FilterVB');
        if (filterVbSelect) filterVbSelect.value = vid;
        const searchInput = document.getElementById('m3SearchText');
        if (searchInput) searchInput.value = '';
        const cqDeNghiSelect = document.getElementById('m3FilterCoQuanDeNghi');
        if (cqDeNghiSelect) cqDeNghiSelect.value = '';
        const cqHuongDanSelect = document.getElementById('m3FilterCoQuanHuongDan');
        if (cqHuongDanSelect) cqHuongDanSelect.value = '';

        renderModule3View();
    };

    window.applyM3Filters = function () {
        window.m3Filters.searchText = document.getElementById('m3SearchText').value.trim();
        window.m3Filters.vanBanId = document.getElementById('m3FilterVB').value;
        window.m3Filters.coQuanDeNghi = document.getElementById('m3FilterCoQuanDeNghi').value;
        window.m3Filters.coQuanHuongDan = document.getElementById('m3FilterCoQuanHuongDan').value;
        window.m3Filters.unresolvedOnly = false;
        window.m3CurrentPage = 1;
        renderModule3View();
    };

    function checkM3SystemAlerts() {
        // Group by document ID and count
        let counts = {};
        mockData.faqData.forEach(q => {
            (q.vanBanList || []).forEach(vid => {
                counts[vid] = (counts[vid] || 0) + 1;
            });
        });

        for (let vid in counts) {
            if (counts[vid] >= 5) {
                let vb = mockData.vanBanQPPL.find(v => v.id === vid);
                let text = vb ? vb.soHieu : vid;
                document.getElementById('alert-message').innerHTML = `Văn bản <strong style="cursor: pointer; text-decoration: underline;" onclick="window.filterM3ByAlertDoc('${vid}')">${text}</strong> có dấu hiệu vướng mắc hệ thống (${counts[vid]} câu hỏi/đề xuất hướng dẫn). Đề xuất Bộ Tài nguyên và Môi trường xem xét ban hành văn bản hướng dẫn chung! <span style="cursor: pointer; text-decoration: underline; font-weight: 600;" onclick="window.filterM3ByAlertDoc('${vid}')">Nhấp vào đây để lọc các đề xuất chưa xử lý!</span>`;
                document.getElementById('alert-banner').style.display = 'flex';
                break;
            }
        }
    }

    // Form: Tạo đề nghị hướng dẫn
    window.renderModule3CreateForm = function () {
        const todayStr = new Date().toISOString().split('T')[0];
        // User profile says: Admin - Nguyễn Văn A - Bộ Tư pháp
        const currentUserOrg = mockData.currentUser.agency;

        contentWrapper.innerHTML = `
            <div class="glass-card" style="max-width: 800px; margin: 0 auto;">
                <div class="card-header">
                    <div class="card-title">
                        <i class="fa-solid fa-arrow-left" style="cursor: pointer; margin-right: 12px; color: var(--primary);" onclick="renderView('module3')"></i>
                        Tạo đề nghị hướng dẫn nghiệp vụ
                    </div>
                </div>
                <div style="padding: 24px;">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                        <div class="form-group">
                            <label class="form-label">Tên đơn vị đề nghị</label>
                            <input type="text" class="form-control" value="${currentUserOrg}" readonly style="background: #f1f5f9; cursor: not-allowed;" id="m3-creator-org">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Ngày tạo</label>
                            <input type="text" class="form-control" value="${formatDate(todayStr)}" readonly style="background: #f1f5f9; cursor: not-allowed;" id="m3-create-date" data-val="${todayStr}">
                        </div>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Văn bản cần hướng dẫn <span style="color:red">*</span></label>
                        <div class="multi-select" id="m3CreateSelector">
                            <div class="multi-select-control">
                                <div class="pill-container" id="m3SelectedDocs"></div>
                                <input type="text" id="m3DocSearch" class="multi-select-input" placeholder="Tìm theo số hiệu/tên văn bản..." autocomplete="off">
                                <span class="multi-select-arrow"><i class="fa-solid fa-chevron-down"></i></span>
                            </div>
                            <div class="dropdown-list" id="m3DocResults"></div>
                        </div>
                        <small style="color: var(--text-muted); display:block; margin-top: 4px;">Click chọn một hoặc nhiều văn bản từ danh mục.</small>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Cơ quan hướng dẫn <span style="color:red">*</span></label>
                        <select class="form-control" id="m3-guidance-org">
                            <option value="">-- Chọn cơ quan hướng dẫn --</option>
                            <option value="Bộ Tư pháp">Bộ Tư pháp</option>
                            <option value="Bộ Tài nguyên và Môi trường">Bộ Tài nguyên và Môi trường</option>
                            <option value="Bộ Tài chính">Bộ Tài chính</option>
                            <option value="Bộ Xây dựng">Bộ Xây dựng</option>
                            <option value="Bộ Y tế">Bộ Y tế</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Nội dung vướng mắc <span style="color:red">*</span></label>
                        <textarea class="form-control" id="m3-question-content" rows="6" placeholder="Nhập chi tiết nội dung vướng mắc, khó khăn trong quá trình thi hành văn bản..."></textarea>
                    </div>

                    <div class="form-group">
                        <label class="form-label" style="font-size: 0.85rem; color: var(--text-muted);">Đính kèm tài liệu (nếu có)</label>
                        <input type="file" id="m3-file-attach" class="form-control" style="font-size: 0.8rem; padding: 6px 12px; width: 300px;">
                    </div>

                    <div style="display: flex; gap: 12px; justify-content: flex-end; margin-top: 32px; border-top: 1px solid var(--border-color); padding-top: 20px;">
                        <button class="btn btn-secondary" onclick="renderView('module3')">Hủy</button>
                        <button class="btn btn-primary" onclick="submitM3Request()"><i class="fa-solid fa-paper-plane"></i> Gửi đề nghị</button>
                    </div>
                </div>
            </div>
        `;

        initM3CreateSelector();
    };

    window.m3SelectedDocIds = [];

    function initM3CreateSelector() {
        window.m3SelectedDocIds = [];
        const selector = document.getElementById('m3CreateSelector');
        if (!selector) return;

        const searchInput = selector.querySelector('#m3DocSearch');
        const resultsContainer = selector.querySelector('#m3DocResults');
        const selectedContainer = selector.querySelector('#m3SelectedDocs');

        const renderPills = () => {
            selectedContainer.innerHTML = window.m3SelectedDocIds.map(id => {
                const item = mockData.vanBanQPPL.find(vb => vb.id === id);
                return item ? `<span class="pill" data-id="${item.id}">${item.soHieu} <button type="button" class="remove-pill" data-id="${item.id}">×</button></span>` : '';
            }).join('');

            selectedContainer.querySelectorAll('.remove-pill').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const id = btn.dataset.id;
                    window.m3SelectedDocIds = window.m3SelectedDocIds.filter(x => x !== id);
                    renderPills();
                    renderResults(searchInput.value);
                });
            });
        };

        const renderResults = (query = '') => {
            const q = query.toLowerCase().trim();
            const filtered = mockData.vanBanQPPL.filter(vb => {
                return q === '' || vb.soHieu.toLowerCase().includes(q) || vb.ten.toLowerCase().includes(q);
            });

            resultsContainer.innerHTML = filtered.map(vb => {
                const isSelected = window.m3SelectedDocIds.includes(vb.id);
                return `
                    <div class="dropdown-item${isSelected ? ' selected' : ''}" data-id="${vb.id}">
                        <div><strong>${vb.soHieu}</strong> - ${vb.ten}</div>
                        <span class="item-tag">${isSelected ? 'Đã chọn' : 'Chọn'}</span>
                    </div>
                `;
            }).join('');

            resultsContainer.querySelectorAll('.dropdown-item').forEach(item => {
                item.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const id = item.dataset.id;
                    if (!window.m3SelectedDocIds.includes(id)) {
                        window.m3SelectedDocIds.push(id);
                        renderPills();
                        renderResults(searchInput.value);
                        searchInput.focus();
                    }
                });
            });
        };

        searchInput.addEventListener('input', (e) => {
            resultsContainer.style.display = 'block';
            renderResults(e.target.value);
        });

        searchInput.addEventListener('focus', () => {
            resultsContainer.style.display = 'block';
            renderResults(searchInput.value);
        });

        document.addEventListener('click', (e) => {
            if (!selector.contains(e.target)) {
                resultsContainer.style.display = 'none';
            }
        });

        renderPills();
    }

    window.submitM3Request = function () {
        const creatorOrg = document.getElementById('m3-creator-org').value;
        const createDate = document.getElementById('m3-create-date').dataset.val;
        const guidanceOrg = document.getElementById('m3-guidance-org').value;
        const content = document.getElementById('m3-question-content').value.trim();
        const fileInput = document.getElementById('m3-file-attach');

        if (window.m3SelectedDocIds.length === 0 || !guidanceOrg || !content) {
            alert('Vui lòng chọn Văn bản cần hướng dẫn, Cơ quan hướng dẫn và nhập Nội dung vướng mắc!');
            return;
        }

        let fileName = '';
        if (fileInput && fileInput.files.length > 0) {
            fileName = fileInput.files[0].name;
        }

        const newId = 'Q' + (mockData.faqData.length + 1);
        const newReq = {
            id: newId,
            vanBanList: [...window.m3SelectedDocIds],
            noiDung: content,
            coQuanDeNghi: creatorOrg,
            coQuanHuongDan: guidanceOrg,
            trangThai: 'Chờ tiếp nhận',
            date: createDate,
            loaiDeNghi: '',
            ngayTiepNhan: '',
            thoiHanXuly: '',
            noiDungXuLy: '',
            fileDinhKem: fileName,
            fileDinhKemXuLy: '',
            lichSuChuyen: [],
            danhGia: null
        };

        mockData.faqData.push(newReq);
        alert('Đã gửi đề nghị hướng dẫn thành công!');
        renderView('module3');
    };

    // Role simulation handler removed

    // Chi tiết đề nghị & Luồng xử lý
    window.renderModule3DetailView = function (id) {
        const q = mockData.faqData.find(x => x.id === id);
        if (!q) return;

        const currentUserOrg = mockData.currentUser.agency;
        const isCurrentHandler = (q.coQuanHuongDan === currentUserOrg);
        const isCreator = (q.coQuanDeNghi === currentUserOrg);

        let docRows = (q.vanBanList || []).map(vid => {
            let vb = mockData.vanBanQPPL.find(v => v.id === vid);
            return vb ? `<li><strong>${vb.soHieu}</strong> - ${vb.ten}</li>` : `<li>${vid}</li>`;
        }).join('');

        let historyHtml = '';
        if (q.lichSuChuyen && q.lichSuChuyen.length > 0) {
            historyHtml = `
                <div style="background: #f8fafc; border: 1px solid var(--border-color); border-radius: 8px; padding: 12px; margin-bottom: 20px;">
                    <strong style="font-size: 0.85rem; color: var(--text-muted); display: block; margin-bottom: 6px;">Lịch sử luân chuyển liên cấp:</strong>
                    <div style="font-size: 0.9rem; display: flex; flex-direction: column; gap: 4px;">
                        ${q.lichSuChuyen.map((cq, idx) => `<div>${idx + 1}. Từ cơ quan: <strong>${cq}</strong> <i class="fa-solid fa-arrow-right-long" style="margin: 0 8px; color: var(--text-muted);"></i> Hướng dẫn tiếp theo</div>`).join('')}
                    </div>
                </div>
            `;
        }

        // Stepper state calculation
        // Steps: 1. Đã Gửi (Created), 2. Đã Tiếp Nhận (Accepted), 3. Đã Xử Lý (Published), 4. Đã Đánh Giá (Rated)
        let step1Class = "completed";
        let step2Class = (q.trangThai !== "Chờ tiếp nhận" && q.trangThai !== "Chuyển trả") ? "completed" : (q.trangThai === "Chờ tiếp nhận" ? "active" : "");
        let step3Class = q.trangThai === "Đã ban hành hướng dẫn" ? "completed" : (["Đang xử lý (Thông thường)", "Đang xử lý (Phức tạp)", "Chuyển trả", "Nháp"].includes(q.trangThai) ? "active" : "");
        let step4Class = q.danhGia ? "completed" : (q.trangThai === "Đã ban hành hướng dẫn" ? "active" : "");

        const stepperHtml = `
            <div style="padding: 20px; background: var(--bg-surface-solid); border: 1px solid var(--border-color); border-radius: 12px; margin-bottom: 24px; box-shadow: var(--shadow-sm);">
                <div style="display: flex; justify-content: space-between; align-items: center; max-width: 700px; margin: 0 auto; position: relative;">
                    <div style="position: absolute; top: 16px; left: 50px; right: 50px; height: 2px; background: var(--border-color); z-index: 1;"></div>
                    
                    <div class="step ${step1Class}">
                        <div class="step-circle" style="width:34px; height:34px; border-radius:50%; background:var(--primary); color:white; display:flex; align-items:center; justify-content:center; z-index:2; border:2px solid var(--primary); font-weight:bold;"><i class="fa-solid fa-check"></i></div>
                        <div class="step-label" style="font-size:0.8rem; font-weight:600; color:var(--text-main); margin-top:8px;">1. Tạo đề nghị</div>
                    </div>
                    
                    <div class="step ${step2Class}">
                        <div class="step-circle" style="width:34px; height:34px; border-radius:50%; background:${step2Class === 'completed' ? 'var(--primary)' : '#fff'}; color:${step2Class === 'completed' ? '#fff' : 'var(--text-muted)'}; display:flex; align-items:center; justify-content:center; z-index:2; border:2px solid ${step2Class ? 'var(--primary)' : 'var(--border-color)'}; font-weight:bold;">
                            ${step2Class === 'completed' ? '<i class="fa-solid fa-check"></i>' : '2'}
                        </div>
                        <div class="step-label" style="font-size:0.8rem; font-weight:${step2Class ? '600' : 'normal'}; color:${step2Class ? 'var(--text-main)' : 'var(--text-muted)'}; margin-top:8px;">2. Tiếp nhận</div>
                    </div>
                    
                    <div class="step ${step3Class}">
                        <div class="step-circle" style="width:34px; height:34px; border-radius:50%; background:${step3Class === 'completed' ? 'var(--primary)' : '#fff'}; color:${step3Class === 'completed' ? '#fff' : 'var(--text-muted)'}; display:flex; align-items:center; justify-content:center; z-index:2; border:2px solid ${step3Class ? 'var(--primary)' : 'var(--border-color)'}; font-weight:bold;">
                            ${step3Class === 'completed' ? '<i class="fa-solid fa-check"></i>' : '3'}
                        </div>
                        <div class="step-label" style="font-size:0.8rem; font-weight:${step3Class ? '600' : 'normal'}; color:${step3Class ? 'var(--text-main)' : 'var(--text-muted)'}; margin-top:8px;">3. Ban hành HD</div>
                    </div>
                    
                    <!-- Bước 4 Đánh giá tạm ẩn -->
                </div>
            </div>
        `;

        // Role Switcher HTML removed
        const roleSwitcherHtml = `
            <input type="hidden" id="m3-detail-id-holder" value="${q.id}">
        `;

        // Action panel logic
        let actionsHtml = '';
        let processFormHtml = '';

        if (isCurrentHandler) {
            if (q.trangThai === 'Chờ tiếp nhận') {
                actionsHtml = `
                    <button class="btn btn-primary" onclick="acceptM3Request('${q.id}')"><i class="fa-solid fa-clipboard-check"></i> Tiếp nhận</button>
                    <button class="btn btn-primary" style="background: var(--status-warning); border-color: var(--status-warning);" onclick="returnM3Request('${q.id}')"><i class="fa-solid fa-rotate-left"></i> Chuyển trả đề nghị</button>
                    <button class="btn btn-primary" style="background: var(--text-muted); border-color: var(--text-muted); display: none;" onclick="forwardM3RequestPopup('${q.id}')"><i class="fa-solid fa-share"></i> Chuyển xử lý</button>
                `;
            } else if (['Đang xử lý (Thông thường)', 'Đang xử lý (Phức tạp)', 'Chuyển trả', 'Nháp'].includes(q.trangThai)) {
                actionsHtml = `
                    <button class="btn btn-primary" style="background: var(--text-muted); border-color: var(--text-muted); display: none;" onclick="forwardM3RequestPopup('${q.id}')"><i class="fa-solid fa-share"></i> Chuyển xử lý</button>
                    <button class="btn btn-primary" onclick="publishM3Response('${q.id}')"><i class="fa-solid fa-bullhorn"></i> Ban hành</button>
                `;

                processFormHtml = `
                    <div class="glass-card" style="margin-top: 24px;">
                        <h4 style="color: var(--primary); margin-bottom: 16px;"><i class="fa-solid fa-pen-nib"></i> Nội dung xử lý hướng dẫn</h4>
                        <div class="form-group">
                            <label class="form-label">Nội dung phản hồi / Hướng dẫn <span style="color:red">*</span></label>
                            <textarea class="form-control" id="m3-response-content" rows="5" placeholder="Nhập nội dung xử lý, hướng dẫn nghiệp vụ...">${q.noiDungXuLy || ''}</textarea>
                        </div>
                        <div class="form-group">
                            <label class="form-label" style="font-size: 0.85rem; color: var(--text-muted);">Đính kèm file kết quả (nếu có)</label>
                            <input type="file" id="m3-response-file" class="form-control" style="width: 300px; font-size: 0.8rem;">
                            ${q.fileDinhKemXuLy ? `<div style="font-size: 0.85rem; margin-top: 6px;"><i class="fa-solid fa-file-pdf" style="color:red;"></i> File hiện tại: ${q.fileDinhKemXuLy}</div>` : ''}
                        </div>
                        <div style="display: flex; gap: 12px; justify-content: flex-end; margin-top: 20px;">
                            <button class="btn btn-secondary" onclick="saveM3ResponseDraft('${q.id}')">Lưu nháp</button>
                            <button class="btn btn-primary" onclick="publishM3Response('${q.id}')"><i class="fa-solid fa-bullhorn"></i> Lưu và Ban hành</button>
                        </div>
                    </div>
                `;
            }
        } else {
            actionsHtml = `
                <div style="font-size: 0.9rem; color: var(--text-muted); font-style: italic;">
                    <i class="fa-solid fa-lock"></i> Chỉ cơ quan hướng dẫn hiện tại (<strong>${q.coQuanHuongDan}</strong>) mới có quyền tiếp nhận/xử lý đề nghị này.
                </div>
            `;
        }

        // Customer Satisfaction rating block (only if status is published and current user is the creator/requesting unit)
        let ratingBlockHtml = '';
        /* Tạm ẩn tính năng Đánh giá
        if (q.trangThai === 'Đã ban hành hướng dẫn') {
            let activeVerySatis = q.danhGia === 'Rất hài lòng' ? 'selected' : '';
            let activeSatis = q.danhGia === 'Hài lòng' ? 'selected' : '';
            let activeNormal = q.danhGia === 'Trung bình' ? 'selected' : '';
            let activeBad = q.danhGia === 'Không hài lòng' ? 'selected' : '';

            // Allow clicking if current user is the requester
            const isClickable = isCreator;
            const clickAttr = isClickable ? (val => `onclick="rateM3Request('${q.id}', '${val}')"`) : (val => '');

            ratingBlockHtml = `
                <div class="glass-card" style="margin-top: 24px;">
                    <h4 style="color: var(--primary); margin-bottom: 12px;"><i class="fa-regular fa-star"></i> Đánh giá kết quả hướng dẫn</h4>
                    ${!isClickable ? `<div style="font-size:0.85rem; color:var(--status-warning); margin-bottom:8px;"><i class="fa-solid fa-triangle-exclamation"></i> Chỉ đơn vị gửi đề xuất (<strong>${q.coQuanDeNghi}</strong>) mới được thực hiện đánh giá. Hãy chuyển vai trò tài khoản để thử nghiệm!</div>` : ''}
                    <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 12px;">Đơn vị đề nghị đánh giá mức độ hài lòng đối với nội dung hướng dẫn:</p>
                    <div class="rating-container">
                        <div class="rating-option ${activeVerySatis}" ${clickAttr('Rất hài lòng')}>
                            <i class="fa-regular fa-face-laugh-beam" style="color: #059669;"></i>
                            <span class="rating-label">Rất hài lòng</span>
                        </div>
                        <div class="rating-option ${activeSatis}" ${clickAttr('Hài lòng')}>
                            <i class="fa-regular fa-face-smile" style="color: #2563eb;"></i>
                            <span class="rating-label">Hài lòng</span>
                        </div>
                        <div class="rating-option ${activeNormal}" ${clickAttr('Trung bình')}>
                            <i class="fa-regular fa-face-meh" style="color: #d97706;"></i>
                            <span class="rating-label">Trung bình</span>
                        </div>
                        <div class="rating-option ${activeBad}" ${clickAttr('Không hài lòng')}>
                            <i class="fa-regular fa-face-frown" style="color: #dc2626;"></i>
                            <span class="rating-label">Không hài lòng</span>
                        </div>
                    </div>
                </div>
            `;
        }
        */

        // Header action buttons matching screenshot
        let headerActionsHtml = '';
        if (isCurrentHandler) {
            if (q.trangThai === 'Chờ tiếp nhận') {
                headerActionsHtml = `
                    <button class="faq-btn-blue" onclick="acceptM3Request('${q.id}')">Tiếp nhận</button>
                    <button class="faq-btn-blue" onclick="returnM3Request('${q.id}')">Chuyển trả</button>
                    <button class="faq-btn-blue" style="display: none;" onclick="forwardM3RequestPopup('${q.id}')">Chuyển xử lý</button>
                `;
            } else if (['Đang xử lý (Thông thường)', 'Đang xử lý (Phức tạp)', 'Chuyển trả', 'Nháp'].includes(q.trangThai)) {
                headerActionsHtml = `
                    <button class="faq-btn-blue" style="display: none;" onclick="forwardM3RequestPopup('${q.id}')">Chuyển xử lý</button>
                    <button class="faq-btn-blue" onclick="publishM3Response('${q.id}')">Ban hành</button>
                `;
            }
        }
        headerActionsHtml += `
            <button class="faq-btn-close" onclick="renderView('module3'); clearM3DetailIdHolder();">
                <i class="fa-regular fa-circle-xmark"></i> Đóng
            </button>
        `;

        if (!q.lichSuTrangThai) {
            q.lichSuTrangThai = [];
            // Initial staff submission event
            q.lichSuTrangThai.push({
                badge: 'TẠO ĐỀ NGHỊ',
                actor: `Đào Ngọc Thành - ${q.coQuanDeNghi}`,
                desc: `Gửi đề nghị hướng dẫn nghiệp vụ. Đơn vị tiếp nhận: ${q.coQuanHuongDan}`,
                time: `Ngày nộp: ${formatDate(q.date)} 17:33`
            });
            // If received
            if (q.ngayTiepNhan) {
                q.lichSuTrangThai.push({
                    badge: 'TIẾP NHẬN HỒ SƠ',
                    actor: `Vũ Thị Thùy Anh - ${q.coQuanHuongDan}`,
                    desc: `Tiếp nhận hồ sơ. Phân loại: ${q.loaiDeNghi || 'Nội dung cơ bản'}`,
                    time: `Ngày tiếp nhận: ${formatDate(q.ngayTiepNhan)} 17:52 - Hạn giải quyết: ${q.thoiHanXuly ? formatDate(q.thoiHanXuly) : ''} 14:00`
                });
            }
            // Show transfers if history is loaded
            if (q.lichSuChuyen && q.lichSuChuyen.length > 0) {
                q.lichSuChuyen.forEach(cq => {
                    q.lichSuTrangThai.push({
                        badge: 'CHUYỂN TIẾP',
                        actor: `Vũ Thị Thùy Anh - ${cq}`,
                        desc: `Chuyển xử lý đề nghị hướng dẫn nghiệp vụ`,
                        time: `Ngày chuyển: ${formatDate(q.date)} 18:01`
                    });
                });
            }
        }

        // Workflow history timeline log content matching screenshot
        let timelineEventsHtml = '';
        let currentStateText = `Chuyên viên Chi nhánh ${q.coQuanHuongDan} - ${q.trangThai}`;
        if (q.trangThai === 'Chờ tiếp nhận') {
            currentStateText = `Chuyên viên Chi nhánh ${q.coQuanHuongDan} - Chờ tiếp nhận`;
        }

        const sortedHistory = [...q.lichSuTrangThai].reverse();
        sortedHistory.forEach(ev => {
            let badgeClass = ev.badge === 'TẠO ĐỀ NGHỊ' ? 'faq-badge-gray' : 'faq-badge-green';
            timelineEventsHtml += `
                <div class="faq-timeline-item">
                    <span class="faq-timeline-badge ${badgeClass}">[${ev.badge}]</span>
                    <span class="faq-timeline-actor">${ev.actor}</span>
                    <div class="faq-timeline-desc">${ev.desc}</div>
                    <div class="faq-timeline-time">${ev.time}</div>
                </div>
            `;
        });

        contentWrapper.innerHTML = `
            <div style="max-width: 1200px; margin: 0 auto;">
                ${roleSwitcherHtml}
                ${stepperHtml}

                <!-- Header action bar matching screenshot -->
                <div class="faq-detail-header-bar">
                    <div class="faq-detail-header-title">THÔNG TIN ĐỀ NGHỊ</div>
                    <div class="faq-header-actions">
                        ${headerActionsHtml}
                    </div>
                </div>

                <!-- Two-column split layout matching screenshot -->
                <div class="faq-two-column-layout">
                    <!-- Left column: Readonly detail form matching creation layout -->
                    <div class="glass-card" style="padding: 20px;">
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
                            <div class="form-group" style="margin-bottom: 0;">
                                <label class="form-label">Tên đơn vị đề nghị</label>
                                <input type="text" class="form-control" value="${q.coQuanDeNghi}" readonly style="background: #f1f5f9; cursor: not-allowed;">
                            </div>
                            <div class="form-group" style="margin-bottom: 0;">
                                <label class="form-label">Ngày tạo</label>
                                <input type="text" class="form-control" value="${formatDate(q.date)}" readonly style="background: #f1f5f9; cursor: not-allowed;">
                            </div>
                        </div>

                        <div class="form-group" style="margin-bottom: 16px;">
                            <label class="form-label">Văn bản cần hướng dẫn</label>
                            <div class="multi-select-control" style="background: #f1f5f9; border: 1px solid var(--border-color); padding: 8px 12px; border-radius: 8px; cursor: not-allowed; display: flex; flex-wrap: wrap; gap: 6px;">
                                ${(q.vanBanList || []).map(vid => {
            let vb = mockData.vanBanQPPL.find(v => v.id === vid);
            let vbName = vb ? `${vb.soHieu} - ${vb.ten}` : vid;
            return `<span class="pill" style="background: #e0e7ff; color: #0f172a; padding: 4px 10px; border-radius: 999px; font-size: 0.85rem; font-weight: 500;">${vbName}</span>`;
        }).join('') || '<span style="color:var(--text-muted);">Không có</span>'}
                            </div>
                        </div>

                        <div class="form-group" style="margin-bottom: 16px;">
                            <label class="form-label">Cơ quan hướng dẫn</label>
                            <input type="text" class="form-control" value="${q.coQuanHuongDan}" readonly style="background: #f1f5f9; cursor: not-allowed;">
                        </div>

                        <div class="form-group" style="margin-bottom: 16px;">
                            <label class="form-label">Nội dung vướng mắc</label>
                            <textarea class="form-control" readonly style="background: #f1f5f9; cursor: not-allowed;" rows="5">${q.noiDung}</textarea>
                        </div>

                        <div class="form-group" style="margin-bottom: 0;">
                            <label class="form-label">Tài liệu đính kèm</label>
                            <div style="background: #f1f5f9; padding: 10px 14px; border: 1px solid var(--border-color); border-radius: 8px; font-size: 0.9rem;">
                                ${q.fileDinhKem ? `<a href="#" onclick="event.preventDefault(); window.openFileViewer('${q.fileDinhKem}')" class="faq-timeline-link"><i class="fa-solid fa-file-pdf" style="color:red;"></i> ${q.fileDinhKem}</a>` : '<span style="color:var(--text-muted);">Không đính kèm tài liệu</span>'}
                            </div>
                        </div>
                    </div>

                    <!-- Right column: Color-coded workflow log timeline matching screenshot -->
                    <div class="faq-timeline-log">
                        <div class="faq-timeline-current-status">${currentStateText}</div>
                        <div style="display: flex; flex-direction: column;">
                            ${timelineEventsHtml}
                        </div>
                    </div>
                </div>

                ${q.noiDungXuLy ? `
                    <div class="glass-card" style="margin-top: 16px;">
                        <h4 style="color: var(--status-success); margin-bottom: 12px;"><i class="fa-solid fa-comment-dots"></i> Nội dung hướng dẫn phản hồi</h4>
                        <div style="background: var(--status-success-bg); padding: 16px; border-radius: 8px; line-height: 1.5; color: var(--text-main); margin-bottom: 12px;">${q.noiDungXuLy}</div>
                        <div>
                            <strong>File hướng dẫn: </strong>
                            ${q.fileDinhKemXuLy ? `<a href="#" onclick="event.preventDefault(); window.openFileViewer('${q.fileDinhKemXuLy}')" class="faq-timeline-link"><i class="fa-solid fa-file-pdf" style="color:red;"></i> ${q.fileDinhKemXuLy}</a>` : '<span style="color:var(--text-muted);">Không đính kèm</span>'}
                        </div>
                    </div>
                ` : ''}

                ${processFormHtml}
                ${ratingBlockHtml}
            </div>
        `;
    };

    window.clearM3DetailIdHolder = function () {
        const holder = document.getElementById('m3-detail-id-holder');
        if (holder) holder.value = "";
    };

    // Tiếp nhận đề nghị -> popup chọn loại đề nghị
    window.acceptM3Request = function (id) {
        const overlay = document.createElement('div');
        overlay.className = 'faq-popup-overlay';
        overlay.id = 'm3-accept-overlay';

        overlay.innerHTML = `
            <div class="faq-popup-content">
                <div class="faq-popup-title"><i class="fa-solid fa-clipboard-check"></i> Tiếp nhận đề nghị hướng dẫn</div>
                <div class="form-group">
                    <label class="form-label">Chọn loại đề nghị phân loại:</label>
                    <div style="display: flex; flex-direction: column; gap: 10px; margin-top: 12px;">
                        <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                            <input type="radio" name="m3-request-type" value="Thông thường" checked style="width: 18px; height: 18px;">
                            <div>
                                <strong>Trường hợp thông thường</strong>
                                <div style="font-size: 0.8rem; color: var(--text-muted);">Thời hạn xử lý: 20 ngày từ ngày tiếp nhận</div>
                            </div>
                        </label>
                        <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; margin-top: 6px;">
                            <input type="radio" name="m3-request-type" value="Phức tạp" style="width: 18px; height: 18px;">
                            <div>
                                <strong>Trường hợp phức tạp</strong>
                                <div style="font-size: 0.8rem; color: var(--text-muted);">Thời hạn xử lý: 30 ngày từ ngày tiếp nhận</div>
                            </div>
                        </label>
                    </div>
                </div>
                <div style="display: flex; gap: 12px; justify-content: flex-end; margin-top: 24px;">
                    <button class="btn btn-secondary" onclick="document.getElementById('m3-accept-overlay').remove()">Hủy</button>
                    <button class="btn btn-primary" onclick="confirmAcceptM3Request('${id}')">Xác nhận tiếp nhận</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
    };

    window.confirmAcceptM3Request = function (id) {
        const q = mockData.faqData.find(x => x.id === id);
        if (!q) return;

        const radios = document.getElementsByName('m3-request-type');
        let type = 'Thông thường';
        for (let r of radios) {
            if (r.checked) type = r.value;
        }

        const today = new Date();
        q.ngayTiepNhan = today.toISOString().split('T')[0];

        let daysToAdd = type === 'Thông thường' ? 20 : 30;
        const deadline = new Date(today);
        deadline.setDate(deadline.getDate() + daysToAdd);
        q.thoiHanXuly = deadline.toISOString().split('T')[0];

        q.loaiDeNghi = `Trường hợp ${type.toLowerCase()}`;
        q.trangThai = `Đang xử lý (${type})`;

        if (!q.lichSuTrangThai) q.lichSuTrangThai = [];
        q.lichSuTrangThai.push({
            badge: 'TIẾP NHẬN HỒ SƠ',
            actor: `Vũ Thị Thùy Anh - ${q.coQuanHuongDan}`,
            desc: `Tiếp nhận hồ sơ. Phân loại: Nội dung ${type.toLowerCase()}`,
            time: `Ngày tiếp nhận: ${formatDate(q.ngayTiepNhan)} 17:52 - Hạn giải quyết: ${formatDate(q.thoiHanXuly)} 14:00`
        });

        document.getElementById('m3-accept-overlay').remove();
        alert(`Đã tiếp nhận đề nghị. Phân loại: ${q.loaiDeNghi}. Hạn xử lý đến ngày: ${formatDate(q.thoiHanXuly)}`);
        renderModule3DetailView(id);
    };

    // Chuyển trả đề nghị -> Hạn xử lý 2 ngày
    window.returnM3Request = function (id) {
        const q = mockData.faqData.find(x => x.id === id);
        if (!q) return;

        const today = new Date();
        const deadline = new Date(today);
        deadline.setDate(deadline.getDate() + 2);

        q.thoiHanXuly = deadline.toISOString().split('T')[0];
        q.trangThai = 'Chuyển trả';
        q.loaiDeNghi = '';

        if (!q.lichSuTrangThai) q.lichSuTrangThai = [];
        q.lichSuTrangThai.push({
            badge: 'CHUYỂN TRẢ',
            actor: `Vũ Thị Thùy Anh - ${q.coQuanHuongDan}`,
            desc: 'Chuyển trả đề nghị hướng dẫn nghiệp vụ để bổ sung tài liệu',
            time: `Ngày chuyển trả: ${formatDate(today)} 10:12 - Hạn giải quyết: ${formatDate(q.thoiHanXuly)} 14:00`
        });

        alert(`Đã chuyển trả đề nghị hướng dẫn. Cơ quan có thời hạn 2 ngày để xử lý, đến ngày: ${formatDate(q.thoiHanXuly)}`);
        renderModule3DetailView(id);
    };

    // Chuyển xử lý -> popup chọn cơ quan tiếp theo
    window.forwardM3RequestPopup = function (id) {
        const q = mockData.faqData.find(x => x.id === id);
        if (!q) return;

        const agencies = ["Bộ Tư pháp", "Bộ Tài nguyên và Môi trường", "Bộ Tài chính", "Bộ Xây dựng", "Bộ Y tế"].filter(x => x !== q.coQuanHuongDan);

        const overlay = document.createElement('div');
        overlay.className = 'faq-popup-overlay';
        overlay.id = 'm3-forward-overlay';

        overlay.innerHTML = `
            <div class="faq-popup-content">
                <div class="faq-popup-title"><i class="fa-solid fa-share"></i> Chuyển xử lý đề nghị hướng dẫn</div>
                <div class="form-group">
                    <label class="form-label">Chọn cơ quan hướng dẫn tiếp theo <span style="color:red">*</span></label>
                    <select class="form-control" id="m3-next-agency" style="margin-top: 8px;">
                        ${agencies.map(a => `<option value="${a}">${a}</option>`).join('')}
                    </select>
                </div>
                <div style="display: flex; gap: 12px; justify-content: flex-end; margin-top: 24px;">
                    <button class="btn btn-secondary" onclick="document.getElementById('m3-forward-overlay').remove()">Hủy</button>
                    <button class="btn btn-primary" onclick="confirmForwardM3Request('${id}')">Xác nhận chuyển</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);
    };

    window.confirmForwardM3Request = function (id) {
        const q = mockData.faqData.find(x => x.id === id);
        if (!q) return;

        const nextAgency = document.getElementById('m3-next-agency').value;
        if (!nextAgency) return;

        // Save current handler to transition history
        if (!q.lichSuChuyen) q.lichSuChuyen = [];
        q.lichSuChuyen.push(q.coQuanHuongDan);

        const oldAgency = q.coQuanHuongDan;
        q.coQuanHuongDan = nextAgency;
        q.trangThai = 'Chờ tiếp nhận';
        q.loaiDeNghi = '';
        q.thoiHanXuly = '';
        q.ngayTiepNhan = '';

        const today = new Date();
        if (!q.lichSuTrangThai) q.lichSuTrangThai = [];
        q.lichSuTrangThai.push({
            badge: 'CHUYỂN TIẾP',
            actor: `Vũ Thị Thùy Anh - ${oldAgency}`,
            desc: `Chuyển xử lý đề nghị hướng dẫn nghiệp vụ từ ${oldAgency} sang ${nextAgency}`,
            time: `Ngày chuyển: ${formatDate(today)} 18:01`
        });

        document.getElementById('m3-forward-overlay').remove();
        alert(`Đã chuyển xử lý đề nghị hướng dẫn thành công đến: ${nextAgency}`);
        renderView('module3');
    };

    // Lưu nháp kết quả xử lý
    window.saveM3ResponseDraft = function (id) {
        const q = mockData.faqData.find(x => x.id === id);
        if (!q) return;

        const responseContent = document.getElementById('m3-response-content').value.trim();
        if (!responseContent) {
            alert('Vui lòng nhập nội dung xử lý/hướng dẫn!');
            return;
        }

        const fileInput = document.getElementById('m3-response-file');
        if (fileInput && fileInput.files.length > 0) {
            q.fileDinhKemXuLy = fileInput.files[0].name;
        }

        q.noiDungXuLy = responseContent;
        q.trangThai = 'Nháp';

        alert('Đã lưu nháp kết quả xử lý hướng dẫn nghiệp vụ!');
        renderModule3DetailView(id);
    };

    // Lưu và ban hành kết quả xử lý
    window.publishM3Response = function (id) {
        const q = mockData.faqData.find(x => x.id === id);
        if (!q) return;

        const responseContent = document.getElementById('m3-response-content').value.trim();
        if (!responseContent) {
            alert('Vui lòng nhập nội dung xử lý/hướng dẫn để ban hành!');
            return;
        }

        const fileInput = document.getElementById('m3-response-file');
        if (fileInput && fileInput.files.length > 0) {
            q.fileDinhKemXuLy = fileInput.files[0].name;
        } else if (!q.fileDinhKemXuLy) {
            q.fileDinhKemXuLy = 'van_ban_huong_dan_ban_hanh.pdf'; // default demo fallback
        }

        q.noiDungXuLy = responseContent;
        q.trangThai = 'Đã ban hành hướng dẫn';

        const today = new Date();
        if (!q.lichSuTrangThai) q.lichSuTrangThai = [];
        q.lichSuTrangThai.push({
            badge: 'BAN HÀNH',
            actor: 'Vũ Thị Thùy Anh (Chuyên viên)',
            desc: `Lưu và Ban hành văn bản hướng dẫn nghiệp vụ`,
            time: `Ngày ban hành: ${formatDate(today)} 10:15`,
            file: q.fileDinhKemXuLy
        });

        alert('Đã lưu và Ban hành văn bản hướng dẫn nghiệp vụ thành công!');
        renderModule3DetailView(id);
    };

    // Đánh giá hài lòng
    window.rateM3Request = function (id, ratingValue) {
        const q = mockData.faqData.find(x => x.id === id);
        if (!q) return;

        q.danhGia = ratingValue;
        alert(`Đã ghi nhận đánh giá của bạn: "${ratingValue}". Xin cảm ơn!`);
        renderModule3DetailView(id);
    };

    function renderModule4View() {
        contentWrapper.innerHTML = `
            <div class="glass-card">
                <div class="card-header">
                    <div class="card-title">Văn bản Hướng dẫn Áp dụng</div>
                </div>
                <div style="display: flex; gap: 24px;">
                    <div style="flex: 1;">
                        <h3 style="margin-bottom: 16px; font-size: 1rem; color: var(--text-muted);">Tải lên tài liệu mới</h3>
                        <div class="form-group">
                            <label class="form-label">Số hiệu văn bản</label>
                            <input type="text" class="form-control" placeholder="Ví dụ: 123/HD-BTP">
                        </div>
                        <div class="form-group">
                            <label class="form-label">File đính kèm (PDF, tối đa 50MB)</label>
                            <div style="border: 2px dashed var(--border-color); padding: 40px; text-align: center; border-radius: 8px; cursor: pointer; transition: all 0.3s;" onmouseover="this.style.borderColor='var(--primary)'" onmouseout="this.style.borderColor='var(--border-color)'">
                                <i class="fa-solid fa-cloud-arrow-up" style="font-size: 2rem; color: var(--text-muted); margin-bottom: 12px;"></i>
                                <p>Kéo thả file vào đây hoặc <span style="color: var(--primary);">chọn file</span></p>
                                <p style="font-size: 0.8rem; color: var(--text-muted); margin-top: 8px;">Hệ thống sẽ tự động nén file (Compression) và index nội dung (Elasticsearch).</p>
                            </div>
                        </div>
                        <button class="btn btn-primary" onclick="alert('Đã upload và index thành công!')">Lưu</button>
                    </div>
                    <div style="flex: 1;">
                         <h3 style="margin-bottom: 16px; font-size: 1rem; color: var(--text-muted);">Tìm kiếm Full-text (Elasticsearch Demo)</h3>
                         <div class="search-bar" style="width: 100%; margin-bottom: 20px;">
                            <i class="fa-solid fa-magnifying-glass"></i>
                            <input type="text" placeholder="Gõ từ khóa trong nội dung file..." style="width: 100%;">
                        </div>
                        <div style="background: rgba(0,0,0,0.02); padding: 16px; border-radius: 8px; border: 1px solid var(--border-color);">
                            <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 12px;">Kết quả (0.012s):</p>
                            <div style="margin-bottom: 16px; padding-bottom: 16px; border-bottom: 1px solid rgba(0,0,0,0.1);">
                                <h4 style="color: var(--primary); margin-bottom: 4px; cursor: pointer;">Hướng dẫn số 123/HD-BTP về luật đất đai</h4>
                                <p style="font-size: 0.85rem; color: #1e293b;">...căn cứ vào <strong>khoản 2 điều 5</strong> quy định về bồi thường, hỗ trợ tái định cư...</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    window.m5ActiveTab = window.m5ActiveTab || 'giaiDoan1';
    if (window.m5ActiveTab === 'giaiDoan3') window.m5ActiveTab = 'giaiDoan2';
    window.m5CurrentPage = window.m5CurrentPage || 1;
    window.changeM5Page = function (p) { window.m5CurrentPage = p; renderModule5View(); };

    window.switchModule5Tab = function (tabId) {
        window.m5ActiveTab = tabId === 'giaiDoan3' ? 'giaiDoan2' : tabId;
        window.m5CurrentPage = 1;
        renderModule5View();
    };

    window.deleteDoanKiemTra = function (id) {
        mockData.doanKiemTra = mockData.doanKiemTra.filter(x => x.id !== id);
        renderModule5View();
    };

    window.deleteDotKiemTra = function (id) {
        mockData.dotKiemTra = mockData.dotKiemTra.filter(x => x.id !== id);
        renderModule5View();
    };

    function getFilteredDoanKiemTra() {
        const user = mockData.currentUser;
        if (!user) return mockData.doanKiemTra;
        if (user.level === 0) {
            return mockData.doanKiemTra;
        }
        return mockData.doanKiemTra.filter(d => {
            const isHost = d.coQuanChuTri === user.agency;
            const isCoordinating = d.coQuanPhoiHop && d.coQuanPhoiHop.includes(user.agency);
            const isTarget = d.doiTuongKiemTra && (Array.isArray(d.doiTuongKiemTra) ? d.doiTuongKiemTra.includes(user.agency) : d.doiTuongKiemTra === user.agency);
            const isMember = d.danhSachThanhVien && d.danhSachThanhVien.some(m => m.donVi === user.agency);
            const isSubUnitTarget = user.agency === 'UBND Tỉnh Bắc Ninh' && d.doiTuongKiemTra && (Array.isArray(d.doiTuongKiemTra) ? d.doiTuongKiemTra.includes('UBND Phường Hàng Bài') : d.doiTuongKiemTra === 'UBND Phường Hàng Bài');
            return isHost || isCoordinating || isTarget || isMember || isSubUnitTarget;
        });
    }

    function getFilteredDotKiemTra() {
        const user = mockData.currentUser;
        if (!user) return mockData.dotKiemTra;
        if (user.level === 0) {
            return mockData.dotKiemTra;
        }
        return mockData.dotKiemTra.filter(d => {
            const isHost = d.coQuanChuTri === user.agency;
            const parentDoan = mockData.doanKiemTra.find(p => p.id === d.doanKiemTraId);
            const isCoordinating = parentDoan && parentDoan.coQuanPhoiHop && parentDoan.coQuanPhoiHop.includes(user.agency);

            // So khớp linh hoạt Đối tượng kiểm tra dạng mảng, chuỗi phân tách dấu phẩy hoặc chuỗi đơn
            let isTarget = false;
            if (d.doiTuongKiemTra) {
                if (Array.isArray(d.doiTuongKiemTra)) {
                    isTarget = d.doiTuongKiemTra.some(t => t === user.agency || t.includes(user.agency) || user.agency.includes(t));
                } else {
                    isTarget = d.doiTuongKiemTra === user.agency || d.doiTuongKiemTra.includes(user.agency) || user.agency.includes(d.doiTuongKiemTra);
                }
            }

            const isMember = d.danhSachThanhVien && d.danhSachThanhVien.some(m => m.donVi === user.agency);
            const isSubUnitTarget = user.agency === 'UBND Tỉnh Bắc Ninh' && d.doiTuongKiemTra && (Array.isArray(d.doiTuongKiemTra) ? d.doiTuongKiemTra.includes('UBND Phường Hàng Bài') : d.doiTuongKiemTra === 'UBND Phường Hàng Bài');
            return isHost || isCoordinating || isTarget || isMember || isSubUnitTarget;
        });
    }

    function getWorkspaceSlabadge(d) {
        const today = new Date();
        if (d.trangThai === 2) {
            if (!d.fileDuThaoKetLuan) {
                if (!d.ngayKetThucDot) return '<span class="badge-status badge-secondary">Chưa kết thúc thực địa</span>';
                const endDate = new Date(d.ngayKetThucDot);
                const diffTime = endDate.getTime() + (15 * 24 * 60 * 60 * 1000) - today.getTime();
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                if (diffDays < 0) {
                    return `<span class="badge-status badge-danger"><i class="fa-solid fa-triangle-exclamation"></i> Quá hạn dự thảo ${Math.abs(diffDays)} ngày</span>`;
                } else if (diffDays <= 3) {
                    return `<span class="badge-status badge-warning"><i class="fa-solid fa-clock"></i> Sắp quá hạn dự thảo (${diffDays} ngày)</span>`;
                } else {
                    return `<span class="badge-status badge-primary"><i class="fa-regular fa-clock"></i> Soạn dự thảo (${diffDays} ngày)</span>`;
                }
            } else if (!d.fileYkien && d.gialapKichBan !== 'B') {
                if (!d.ngayGuiDuThao) return '<span class="badge-status badge-secondary">Chưa gửi dự thảo</span>';
                const sentDate = new Date(d.ngayGuiDuThao);
                const diffTime = sentDate.getTime() + (5 * 24 * 60 * 60 * 1000) - today.getTime();
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                if (diffDays < 0) {
                    return `<span class="badge-status badge-danger"><i class="fa-solid fa-circle-exclamation"></i> Quá hạn phản hồi ${Math.abs(diffDays)} ngày</span>`;
                } else {
                    return `<span class="badge-status badge-warning"><i class="fa-regular fa-clock"></i> Đợi phản hồi (${diffDays} ngày)</span>`;
                }
            } else {
                return '<span class="badge-status badge-success"><i class="fa-solid fa-check"></i> Đã xong dự thảo & ý kiến</span>';
            }
        } else if (d.trangThai === 3) {
            if (!d.fileKetLuan) {
                if (d.gialapKichBan === 'B') {
                    return `<span class="badge-status badge-danger"><i class="fa-solid fa-triangle-exclamation"></i> Đối tượng không phản hồi - Hạn KL: 2 ngày</span>`;
                }
                const refDate = d.ngayDoiTuongPhanHoi ? new Date(d.ngayDoiTuongPhanHoi) : (d.ngayGuiDuThao ? new Date(d.ngayGuiDuThao) : null);
                if (!refDate) return '<span class="badge-status badge-secondary">Chưa rõ mốc hạn</span>';
                const limitDays = d.fileYkien ? 5 : 2;
                const diffTime = refDate.getTime() + (limitDays * 24 * 60 * 60 * 1000) - today.getTime();
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                if (diffDays < 0) {
                    return `<span class="badge-status badge-danger"><i class="fa-solid fa-triangle-exclamation"></i> Quá hạn ban hành KL ${Math.abs(diffDays)} ngày</span>`;
                } else {
                    return `<span class="badge-status badge-warning"><i class="fa-regular fa-clock"></i> Hạn ban hành KL (${diffDays} ngày)</span>`;
                }
            } else {
                const tasks = d.danhSachCongViecKetLuan || [];
                if (tasks.length === 0) return '<span class="badge-status badge-success">Không có việc giao</span>';
                const completed = tasks.filter(t => t.trangThai === 'Hoàn thành').length;
                if (completed === tasks.length) {
                    return `<span class="badge-status badge-success"><i class="fa-solid fa-check-double"></i> Khắc phục xong (${completed}/${tasks.length})</span>`;
                } else {
                    return `<span class="badge-status badge-warning"><i class="fa-solid fa-list-check"></i> Đang khắc phục (${completed}/${tasks.length})</span>`;
                }
            }
        } else if (d.trangThai === 4) {
            return '<span class="badge-status badge-success"><i class="fa-solid fa-box-archive"></i> Đã hoàn thành đợt</span>';
        }
        return '<span class="badge-status badge-secondary">N/A</span>';
    }

    // --- RENDER MAIN MODULE 5 VIEW ---
    window.renderModule5View = function () {
        let contentHtml = '';
        let headerActions = '';

        const user = mockData.currentUser;
        const isLeadOrAdmin = user.level === 0 || user.level === 1;

        if (window.m5ActiveTab === 'giaiDoan1') {
            // STAGE 1: TRƯỚC KIỂM TRA (SOẠN THÔNG BÁO, CỬ NGƯỜI, THÀNH LẬP ĐOÀN)
            const pageSize = 10;
            const filteredData = getFilteredDoanKiemTra();
            const totalItems = filteredData.length;
            const totalPages = Math.ceil(totalItems / pageSize) || 1;
            if (window.m5CurrentPage > totalPages) window.m5CurrentPage = totalPages;
            const startIndex = (window.m5CurrentPage - 1) * pageSize;
            const paginatedData = filteredData.slice(startIndex, startIndex + pageSize);

            let listHtml = paginatedData.map((d, index) => {
                const stt = startIndex + index + 1;
                const coQuanPhoiHopText = (d.coQuanPhoiHop || []).join(', ') || 'N/A';

                const listTargets = Array.isArray(d.doiTuongKiemTra) ? d.doiTuongKiemTra : (d.doiTuongKiemTra ? [d.doiTuongKiemTra] : []);
                const firstTarget = listTargets[0] || 'N/A';
                const countTargets = listTargets.length;
                let targetText = firstTarget;
                if (countTargets > 1) {
                    targetText = `${firstTarget} (+${countTargets - 1})`;
                }
                const fullTargetsString = listTargets.join('\n');

                const countMembers = d.danhSachThanhVien ? d.danhSachThanhVien.length : 0;

                let campaignStatus = '';
                let statusBadge = '';
                if (d.fileQuyetDinh) {
                    campaignStatus = 'Đã lập đoàn chính thức';
                    statusBadge = 'badge-success';
                } else if (d.fileThongBao) {
                    campaignStatus = 'Đã soạn thông báo & đề cương';
                    statusBadge = 'badge-info';
                } else if (d.fileCongVanPhoiHop) {
                    campaignStatus = 'Đang chờ phối hợp cử người';
                    statusBadge = 'badge-warning';
                } else {
                    campaignStatus = 'Mới khởi tạo';
                    statusBadge = 'badge-secondary';
                }

                return `
                    <tr>
                        <td>${stt}</td>
                        <td><strong>${d.id}</strong></td>
                        <td style="font-weight: 500;">${d.tenDoan || '<span style="color:var(--text-muted); font-style:italic;">Chưa cập nhật tên</span>'}</td>
                        <td><span style="font-size:0.9rem; font-weight:600; color:var(--primary);">${d.coQuanChuTri}</span></td>
                        <td>${coQuanPhoiHopText}</td>
                        <td title="${fullTargetsString.replace(/"/g, '&quot;')}">${targetText}</td>
                        <td><span class="badge-status ${statusBadge}">${campaignStatus}</span></td>
                        <td>
                            <div style="display: flex; gap: 12px; align-items: center;">
                                <button class="icon-btn" style="color: var(--primary); font-size: 1.15rem;" onclick="openM5DoanKiemTraForm('${d.id}')" title="Xem">
                                    <i class="fa-regular fa-eye"></i>
                                </button>
                                <button class="icon-btn" style="color: #f59e0b;" onclick="openM5DoanKiemTraForm('${d.id}')" title="Cập nhật">
                                    <i class="fa-regular fa-pen-to-square"></i>
                                </button>
                                ${isLeadOrAdmin && d.coQuanChuTri === user.agency ? `
                                <button class="icon-btn" style="color: var(--status-danger);" onclick="if(confirm('Xác nhận xóa đoàn kiểm tra: ${d.tenDoan}?')) { deleteDoanKiemTra('${d.id}') }" title="Xóa"><i class="fa-regular fa-trash-can"></i></button>
                                ` : `
                                <button class="icon-btn" style="color: #cbd5e1; cursor: not-allowed;" disabled title="Không có quyền xóa"><i class="fa-regular fa-trash-can"></i></button>
                                `}
                            </div>
                        </td>
                    </tr>
                `;
            }).join('');

            headerActions = `<button class="btn btn-primary" onclick="openM5DoanKiemTraForm()"><i class="fa-solid fa-plus"></i> Thành lập Đoàn kiểm tra tổng mới</button>`;

            contentHtml = `
                <div class="table-container" style="margin-top: 16px;">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th style="width: 50px;">STT</th>
                                <th>Mã Đoàn</th>
                                <th>Chiến dịch / Đoàn kiểm tra</th>
                                <th>Cơ quan chủ trì</th>
                                <th>Đơn vị phối hợp</th>
                                <th>Đối tượng kiểm tra</th>
                                <th>Tiến trình chuẩn bị</th>
                                <th>Thao tác</th>
                            </tr>
                        </thead>
                        <tbody>${listHtml || '<tr><td colspan="8" style="text-align:center">Chưa có dữ liệu Đoàn kiểm tra</td></tr>'}</tbody>
                    </table>
                </div>
                ${window.renderPaginationUI(totalItems, window.m5CurrentPage, pageSize, 'window.changeM5Page')}
            `;
        } else if (window.m5ActiveTab === 'giaiDoan2') {
            // STAGE 2 & 3 MERGED: TRONG & SAU KIỂM TRA (DANH SÁCH ĐỢT & HẬU KIỂM)
            const filteredData = getFilteredDotKiemTra();
            const pageSize = 10;
            const totalItems = filteredData.length;
            const totalPages = Math.ceil(totalItems / pageSize) || 1;
            if (window.m5CurrentPage > totalPages) window.m5CurrentPage = totalPages;
            const startIndex = (window.m5CurrentPage - 1) * pageSize;
            const paginatedData = filteredData.slice(startIndex, startIndex + pageSize);

            let listHtml = paginatedData.map((d, index) => {
                const stt = startIndex + index + 1;
                let trangThaiText = '';
                let badgeClass = '';
                switch (d.trangThai) {
                    case 1: trangThaiText = '1. Kiểm tra thực địa'; badgeClass = 'badge-primary'; break;
                    case 2: trangThaiText = '2. Dự thảo Kết luận'; badgeClass = 'badge-warning'; break;
                    case 3: trangThaiText = '3. Ban hành KL & Khắc phục'; badgeClass = 'badge-danger'; break;
                    case 4: trangThaiText = '4. Đã hoàn thành'; badgeClass = 'badge-success'; break;
                    default: trangThaiText = 'Khởi tạo'; badgeClass = 'badge-secondary';
                }

                let progressOrSla = '';
                if (d.trangThai === 1) {
                    progressOrSla = `<span class="badge-status badge-info" style="font-weight:700;"><i class="fa-solid fa-book-open"></i> ${d.cacDotNho ? d.cacDotNho.length : 0} phiên làm việc</span>`;
                } else {
                    progressOrSla = getWorkspaceSlabadge(d);
                }

                return `
                    <tr>
                        <td>${stt}</td>
                        <td><strong>${d.id}</strong></td>
                        <td style="font-weight: 500;">${d.tenDot}</td>
                        <td><span style="font-size:0.9rem; font-weight:600; color:var(--primary);">${d.coQuanChuTri}</span></td>
                        <td><span style="font-size:0.9rem; color:#475569;">${d.doiTuongKiemTra}</span></td>
                        <td><span class="badge-status ${badgeClass}">${trangThaiText}</span></td>
                        <td>${progressOrSla}</td>
                        <td>
                            <div style="display: flex; gap: 8px;">
                                <button class="btn btn-secondary" style="padding: 4px 8px; font-size: 0.8rem;" onclick="openM5Form('${d.id}')">
                                    <i class="fa-solid fa-map-location-dot"></i> Nhật ký & Hậu kiểm
                                </button>
                                ${isLeadOrAdmin && d.coQuanChuTri === user.agency ? `
                                <button class="icon-btn" style="color: var(--status-danger);" onclick="if(confirm('Xác nhận xóa đợt kiểm tra này?')) { deleteDotKiemTra('${d.id}') }" title="Xóa"><i class="fa-solid fa-trash"></i></button>
                                ` : ''}
                            </div>
                        </td>
                    </tr>
                `;
            }).join('');

            headerActions = `<button class="btn btn-primary" onclick="openM5CreateModal()"><i class="fa-solid fa-folder-plus"></i> Khởi tạo đợt kiểm tra</button>`;

            contentHtml = `
                <div class="table-container" style="margin-top: 16px;">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th style="width: 50px;">STT</th>
                                <th>Mã Đợt</th>
                                <th>Tên Đợt kiểm tra</th>
                                <th>Đơn vị chủ trì</th>
                                <th>Đối tượng kiểm tra</th>
                                <th>Trạng thái xử lý</th>
                                <th>Theo dõi SLA / Tiến độ</th>
                                <th>Thao tác</th>
                            </tr>
                        </thead>
                        <tbody>${listHtml || '<tr><td colspan="8" style="text-align:center">Không có đợt kiểm tra nào</td></tr>'}</tbody>
                    </table>
                </div>
                ${window.renderPaginationUI(totalItems, window.m5CurrentPage, pageSize, 'window.changeM5Page')}
            `;
        }

        const totalTeams = mockData.doanKiemTra.length;
        const totalRounds = mockData.dotKiemTra.length;

        let totalCorrectiveTasks = 0;
        let completedCorrectiveTasks = 0;
        mockData.dotKiemTra.forEach(d => {
            const tasks = d.danhSachCongViecKetLuan || [];
            totalCorrectiveTasks += tasks.length;
            completedCorrectiveTasks += tasks.filter(t => t.trangThai === 'Hoàn thành').length;
        });
        const completionRate = totalCorrectiveTasks > 0 ? Math.round((completedCorrectiveTasks / totalCorrectiveTasks) * 100) : 100;

        contentWrapper.innerHTML = /* html */`
            <div id="m5-list-view" class="glass-card" style="margin-bottom: 24px;">
                <div class="card-header" style="border-bottom: none; padding-bottom: 0; display:flex; justify-content:space-between; align-items:center;">
                    <div class="card-title">Theo dõi & Kiểm tra thi hành pháp luật</div>
                    <div>${headerActions}</div>
                </div>



                <div style="padding: 0 24px 24px 24px;">
                    ${contentHtml}
                </div>
            </div>
            <div id="m5-form-view" style="display: none;"></div>
        `;
    };

    // --- 3-SECTION STACKED WORKSPACE FOR GIAI ĐOẠN 1: TRƯỚC KIỂM TRA ---
    window.openM5DoanKiemTraForm = function (id = null) {
        if (window.m5ActiveTeamIdForWorkspace !== id) {
            window.m5Stage1SubTab = 1;
        }
        let d = null;
        if (id) {
            d = mockData.doanKiemTra.find(x => x.id === id);
        } else {
            // Generate a temporary new team
            const newId = 'ĐKT' + String(mockData.doanKiemTra.length + 1).padStart(2, '0');
            d = {
                id: newId,
                tenDoan: '',
                coQuanChuTri: mockData.currentUser.agency,
                coQuanPhoiHop: [],
                doiTuongKiemTra: [],
                fileQuyetDinh: '',
                ngayKiemTraTu: '',
                ngayKiemTraDen: '',
                fileCongVanPhoiHop: '',
                fileThongBao: '',
                fileDeCuong: '',
                dauMucCongViec: [],
                thoiGianChotTu: '',
                thoiGianChotDen: '',
                hanNopBaoCao: '',
                baoCaoKiemTra: null,
                danhSachThanhVien: []
            };
            mockData.doanKiemTra.push(d);
            id = newId;
        }

        document.getElementById('m5-list-view').style.display = 'none';
        const formView = document.getElementById('m5-form-view');
        formView.style.display = 'block';

        const user = mockData.currentUser;
        const isCQCT = d.coQuanChuTri === user.agency || user.level === 0;
        const isDTKT = (d.doiTuongKiemTra && d.doiTuongKiemTra.includes(user.agency)) ||
            (d.dauMucCongViec && d.dauMucCongViec.some(dm => dm.coQuanThucHien && dm.coQuanThucHien.includes(user.agency)));
        const isĐVPH = d.coQuanPhoiHop && d.coQuanPhoiHop.includes(user.agency);

        window.m5FormDauMucsList = d.dauMucCongViec ? [...d.dauMucCongViec] : [];
        window.m5FormMembersList = d.danhSachThanhVien ? [...d.danhSachThanhVien] : [];
        window.m5ActiveTeamIdForWorkspace = id;

        // Temporary nominations in the inline grid for ĐVPH
        window.m5FormNominationsList = mockData.cuNguoiLienNganh.filter(x => x.doanKiemTraId === id && x.donViCu === user.agency);
        if (window.m5FormNominationsList.length === 0 && isĐVPH) {
            // Add a default blank row if empty
            window.m5FormNominationsList.push({ id: 'TEMP_0', hoTen: '', chucVu: '', soDienThoai: '', email: '', fileCu: '' });
        }

        renderStackedWorkspaceHTML(d, user, isCQCT, isDTKT, isĐVPH);
    };

    window.switchM5Stage1SubTab = function (tabIndex) {
        const id = window.m5ActiveTeamIdForWorkspace;
        if (!id) return;
        const d = mockData.doanKiemTra.find(x => x.id === id);
        if (d) {
            // 1. Sync Section 1
            const fileThongBaoEl = document.getElementById('m5-ws-fileThongBao');
            if (fileThongBaoEl) {
                d.fileThongBao = fileThongBaoEl.value;
                const fileTaiLieuEl = document.getElementById('m5-ws-fileTaiLieuLienQuan');
                if (fileTaiLieuEl) {
                    d.fileTaiLieuLienQuan = fileTaiLieuEl.value;
                }
                const checkboxesLienQuan = document.querySelectorAll('.col-ws-lienquan-checkbox:checked');
                d.donViLienQuan = Array.from(checkboxesLienQuan).map(cb => cb.value);

                syncDauMucsListFromUI();
                d.dauMucCongViec = [...window.m5FormDauMucsList];
            }

            // 2. Sync Section 2
            const phoiHopMenu = document.getElementById('m5-dropdown-menu-phoiHop');
            const fileCongVanEl = document.getElementById('m5-ws-fileCongVan');
            if (phoiHopMenu && fileCongVanEl) {
                const checkboxes = phoiHopMenu.querySelectorAll('.col-coquanphoihop-checkbox:checked');
                const coQuanPhoiHop = Array.from(checkboxes).map(cb => cb.value);
                d.coQuanPhoiHop = coQuanPhoiHop;
                d.fileCongVanPhoiHop = fileCongVanEl.value;
            }

            // 3. Sync Section 3
            const tenDoanEl = document.getElementById('m5-ws-tenDoan');
            if (tenDoanEl) {
                d.tenDoan = tenDoanEl.value.trim();
                d.ngayKiemTraTu = document.getElementById('m5-ws-ngayTu').value;
                d.ngayKiemTraDen = document.getElementById('m5-ws-ngayDen').value;
                d.coQuanChuTri = document.getElementById('m5-ws-coQuanChuTri').value;
                d.fileQuyetDinh = document.getElementById('m5-ws-fileQuyetDinh').value;
                d.danhSachThanhVien = [...window.m5FormMembersList];
            }
        }

        window.m5Stage1SubTab = tabIndex;
        const user = mockData.currentUser;
        const isCQCT = d.coQuanChuTri === user.agency || user.level === 0;
        const isDTKT = d.doiTuongKiemTra && d.doiTuongKiemTra.includes(user.agency);
        const isĐVPH = d.coQuanPhoiHop && d.coQuanPhoiHop.includes(user.agency);
        renderStackedWorkspaceHTML(d, user, isCQCT, isDTKT, isĐVPH);
    };

    function renderStackedWorkspaceHTML(d, user, isCQCT, isDTKT, isĐVPH) {
        const formView = document.getElementById('m5-form-view');
        const id = d.id;

        let coQuanList = [
            'Bộ Tư pháp',
            'Bộ Tài nguyên và Môi trường',
            'Bộ Xây dựng',
            'Bộ Nội vụ',
            'Bộ Y tế',
            'UBND TP Hà Nội',
            'UBND Tỉnh Bắc Ninh',
            'UBND TP Hải Phòng'
        ];

        if (user.level === 2) {
            coQuanList = [
                'Sở Tư pháp - Tỉnh Bắc Ninh',
                'Sở Y tế - Tỉnh Bắc Ninh',
                'Sở Tài nguyên và Môi trường - Tỉnh Bắc Ninh',
                'Sở Xây dựng - Tỉnh Bắc Ninh',
                'Phường Kinh Bắc',
                'Phường Võ Cường',
                'Phường Nam Sơn'
            ];
        }

        // RENDER SECTION 1 HTML
        let s1Content = '';
        if (isCQCT) {
            s1Content = `
                <div style="display: flex; flex-direction: column; gap: 8px;">
                    <div style="display: flex; gap: 24px; align-items: flex-end; flex-wrap: wrap;">
                        <div class="form-group" style="max-width:480px; margin-bottom:8px; flex: 1; min-width: 380px;">
                            <label class="form-label" style="white-space: nowrap;">Công văn thông báo hoạt động kiểm tra (.pdf) <span style="color:red">*</span></label>
                            <div style="display:flex; gap:8px;">
                                <input type="text" id="m5-ws-fileThongBao" class="form-control" value="${d.fileThongBao || ''}" readonly placeholder="Tải lên file thông báo...">
                                <button class="btn btn-secondary" style="flex-shrink:0; white-space:nowrap; display:flex; align-items:center; gap:6px; justify-content:center; min-width:105px;" onclick="document.getElementById('m5-ws-fileThongBao').value = 'tb_hoat_dong_kiem_tra_' + '${id}'.toLowerCase() + '.pdf'"><i class="fa-solid fa-upload"></i> Tải lên</button>
                            </div>
                        </div>

                        <div class="form-group" style="max-width:480px; margin-bottom:8px; flex: 1; min-width: 380px;">
                            <label class="form-label" style="white-space: nowrap;">Tài liệu liên quan (.pdf, .docx, .xlsx)</label>
                            <div style="display:flex; gap:8px;">
                                <input type="text" id="m5-ws-fileTaiLieuLienQuan" class="form-control" value="${d.fileTaiLieuLienQuan || ''}" readonly placeholder="Tải lên tài liệu liên quan...">
                                <button class="btn btn-secondary" style="flex-shrink:0; white-space:nowrap; display:flex; align-items:center; gap:6px; justify-content:center; min-width:105px;" onclick="document.getElementById('m5-ws-fileTaiLieuLienQuan').value = 'tai_lieu_lien_quan_' + '${id}'.toLowerCase() + '.pdf'"><i class="fa-solid fa-upload"></i> Tải lên</button>
                            </div>
                        </div>
                    </div>

                    <div class="form-group" style="max-width: 350px; margin-bottom:8px;">
                        <label class="form-label">Đối tượng kiểm tra <span style="color:red">*</span></label>
                        <div class="custom-dropdown" style="position:relative; width:100%;">
                            <button type="button" class="form-control" style="text-align:left; display:flex; justify-content:space-between; align-items:center; font-size:0.85rem; background:white; cursor:pointer; width:100%; border:1px solid #cbd5e1; border-radius:6px; padding:8px 12px; height:38px;" onclick="toggleDropdownM5(event, 'ws_lienQuan')">
                                <span class="dropdown-selected-text" style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:280px; font-weight:500;">
                                    ${d.donViLienQuan && d.donViLienQuan.length > 0 ? (d.donViLienQuan.length === coQuanList.length ? 'Tất cả đơn vị' : d.donViLienQuan.join(', ')) : 'Chọn đơn vị...'}
                                </span>
                                <i class="fa-solid fa-chevron-down" style="font-size:0.75rem; color:#64748b;"></i>
                            </button>
                            <div id="m5-dropdown-menu-ws_lienQuan" class="dropdown-menu-panel" style="display:none; position:absolute; top:100%; left:0; right:0; background:white; border:1px solid #cbd5e1; border-radius:6px; box-shadow:0 4px 12px rgba(0,0,0,0.1); z-index:999; max-height:185px; overflow-y:auto; padding:12px;" onclick="event.stopPropagation();">
                                <label style="display:flex; align-items:center; gap:8px; font-size:0.85rem; font-weight:700; cursor:pointer; padding:6px 0; color:var(--text-main); margin:0; border-bottom:1px dashed var(--border-color); margin-bottom:4px;">
                                    <input type="checkbox" id="col-ws-lienquan-select-all" ${d.donViLienQuan && d.donViLienQuan.length === coQuanList.length ? 'checked' : ''} onchange="toggleSelectAllLienQuan(this)">
                                    <span>Tất cả đơn vị</span>
                                </label>
                                ${coQuanList.map(cq => {
                const checked = d.donViLienQuan && d.donViLienQuan.includes(cq) ? 'checked' : '';
                return `
                                        <label style="display:flex; align-items:center; gap:8px; font-size:0.85rem; font-weight:500; cursor:pointer; padding:6px 0; color:var(--text-main); margin:0;">
                                            <input type="checkbox" class="col-ws-lienquan-checkbox" value="${cq}" ${checked} onchange="updateDropdownTextM5('ws_lienQuan')">
                                            <span>${cq}</span>
                                        </label>
                                    `;
            }).join('')}
                            </div>
                        </div>
                    </div>

                    <div style="border-top: 1px solid var(--border-color); padding-top:16px;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                            <h5 style="margin:0; font-size:1rem; font-weight:700; color:var(--primary);"><i class="fa-solid fa-list-check"></i> Danh sách các đầu mục báo cáo cần nộp</h5>
                            <button class="btn btn-primary" style="padding:4px 12px; font-size:0.8rem;" onclick="addWorkspaceDauMucRow()"><i class="fa-solid fa-plus"></i> Thêm đầu mục</button>
                        </div>
                        <div class="table-container" style="overflow-x:auto;">
                            <table class="data-table" id="tbl-m5-ws-daumuc" style="min-width: 950px; font-size: 0.8rem;">
                                <thead style="font-size: 0.75rem;">
                                    <tr>
                                        <th style="width: 50px; text-align:center;">STT</th>
                                        <th>Nội dung</th>
                                        <th style="width: 160px; text-align:left;">Chốt số liệu từ</th>
                                        <th style="width: 160px; text-align:left;">Chốt số liệu đến</th>
                                        <th style="width: 150px; text-align:left;">Thời hạn</th>
                                        <th style="width: 220px; text-align:left;">Đơn vị thực hiện</th>
                                        <th style="width: 180px; text-align:left;">Biểu mẫu</th>
                                        <th style="width: 90px; text-align:center;">Thao tác</th>
                                    </tr>
                                </thead>
                                <tbody id="m5-ws-daumuc-tbody">
                                    <!-- Rendered dynamically -->
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div style="margin-top:12px; display:flex; justify-content:flex-end;">
                        <button class="btn btn-primary" onclick="saveWorkspaceSection1()"><i class="fa-solid fa-paper-plane"></i> Gửi thông báo</button>
                    </div>
                </div>
            `;
        } else if (isDTKT) {
            const myAgency = user.agency;
            const myDauMucs = (d.dauMucCongViec || []).filter(dm =>
                !dm.coQuanThucHien || dm.coQuanThucHien.length === 0 || dm.coQuanThucHien.includes(myAgency)
            );

            let reportRows = myDauMucs.map((dm, idx) => {
                const doc = d.baoCaoKiemTra && d.baoCaoKiemTra.taiLieuKemTheo ? d.baoCaoKiemTra.taiLieuKemTheo.find(x => x.dauMucId === dm.id) : null;
                const fileVal = doc ? doc.file : '';
                const chotText = dm.chotTu ? `${formatDate(dm.chotTu)} đến ${formatDate(dm.chotDen)}` : 'N/A';
                const hanText = dm.hanNop ? formatDate(dm.hanNop.replace('T', ' ')) : 'N/A';
                const bieuMauLink = dm.fileBieuMau ? `<a href="#" onclick="event.preventDefault(); window.openFileViewer('${dm.fileBieuMau}')" style="color:var(--primary); font-weight:600;"><i class="fa-solid fa-file-invoice"></i> ${dm.fileBieuMau}</a>` : '<span style="color:var(--text-muted); font-style:italic;">Không có</span>';

                return `
                    <tr>
                        <td>${idx + 1}</td>
                        <td>
                            <strong style="color:var(--primary); font-size:0.9rem;">${dm.tenCongViec}</strong>
                            <div style="font-size:0.78rem; color:var(--text-muted); margin-top:4px; display:flex; flex-direction:column; gap:2px;">
                                <span>Chốt số liệu: ${chotText}</span>
                                <span>Hạn nộp: <strong style="color:#b45309;">${hanText}</strong></span>
                            </div>
                        </td>
                        <td>${bieuMauLink}</td>
                        <td>
                            <div style="display:flex; gap:8px; align-items:center;">
                                <input type="text" id="m5-ws-dt-dm-${dm.id}" class="form-control" style="font-size:0.85rem;" readonly placeholder="Đính kèm tài liệu..." value="${fileVal}">
                                <button class="btn btn-secondary" style="padding: 2px 8px; font-size:0.8rem;" onclick="document.getElementById('m5-ws-dt-dm-${dm.id}').value = 'phu_luc_' + '${dm.id}'.toLowerCase() + '_' + '${id}'.toLowerCase() + '.xlsx'"><i class="fa-solid fa-upload"></i> Đính file</button>
                            </div>
                        </td>
                    </tr>
                `;
            }).join('');

            s1Content = `
                <div style="display:flex; flex-direction:column; gap:16px;">
                    <div style="background:#f8fafc; border:1px solid var(--border-color); padding:16px; border-radius:8px;">
                        <h5 style="margin:0 0 8px 0; font-size:0.95rem; font-weight:700; color:var(--primary);"><i class="fa-solid fa-circle-info"></i> Thông báo từ Cơ quan chủ trì</h5>
                        <div style="display:flex; gap:16px; margin-top:8px;">
                            ${d.fileThongBao ? `<a href="#" onclick="event.preventDefault(); window.openFileViewer('${d.fileThongBao}')" style="color:var(--primary); font-weight:600;"><i class="fa-solid fa-file-pdf" style="color:#dc2626;"></i> Tải Công văn thông báo hoạt động</a>` : ''}
                        </div>
                    </div>

                    <div>
                        <h5 style="margin:0 0 12px 0; font-weight:700; color:var(--text-main);"><i class="fa-solid fa-file-arrow-up"></i> Nộp báo cáo & Đính kèm theo đầu mục công việc được phân công</h5>
                        <div class="form-group" style="margin-bottom: 16px; max-width: 400px;">
                            <label class="form-label">Số hiệu văn bản báo cáo tổng hợp <span style="color:red">*</span></label>
                            <input type="text" id="m5-ws-dt-sobc" class="form-control" placeholder="Ví dụ: 150/BC-UBND" value="${d.baoCaoKiemTra ? d.baoCaoKiemTra.soBaoCao : ''}">
                        </div>
                        <div class="form-group" style="margin-bottom: 16px; max-width: 400px;">
                            <label class="form-label">File Báo cáo tổng hợp (.pdf) <span style="color:red">*</span></label>
                            <div style="display:flex; gap:8px;">
                                <input type="text" id="m5-ws-dt-filebc" class="form-control" readonly placeholder="Chọn file báo cáo..." value="${d.baoCaoKiemTra ? d.baoCaoKiemTra.fileBaoCao : ''}">
                                <button class="btn btn-secondary" onclick="document.getElementById('m5-ws-dt-filebc').value = 'bao_cao_chinh_thuc_' + '${id}'.toLowerCase() + '.pdf'"><i class="fa-solid fa-upload"></i> Upload</button>
                            </div>
                        </div>

                        <div class="table-container" style="margin-top:12px;">
                            <table class="data-table">
                                <thead>
                                    <tr>
                                        <th style="width: 50px;">STT</th>
                                        <th>Nội dung</th>
                                        <th style="width: 180px;">Biểu mẫu</th>
                                        <th>Đính kèm Báo cáo/Tài liệu</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${reportRows || '<tr><td colspan="4" style="text-align:center; color:var(--text-muted);">Không có đầu mục công việc báo cáo nào được phân công cho đơn vị của bạn.</td></tr>'}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div style="display:flex; gap:12px; justify-content:flex-end; margin-top:12px;">
                        <button class="btn btn-secondary" onclick="saveWorkspaceReportDraft()"><i class="fa-solid fa-floppy-disk"></i> Lưu tạm</button>
                        <button class="btn btn-success" onclick="saveWorkspaceReportOfficial()"><i class="fa-solid fa-circle-check"></i> Nộp chính thức</button>
                    </div>
                </div>
            `;
        } else {
            // General Read-only view
            let reportRowsReadOnly = (d.dauMucCongViec || []).map((dm, idx) => {
                const chotText = dm.chotTu ? `${formatDate(dm.chotTu)} đến ${formatDate(dm.chotDen)}` : 'N/A';
                const hanText = dm.hanNop ? formatDate(dm.hanNop.replace('T', ' ')) : 'N/A';
                const agencies = (dm.coQuanThucHien || []).join(', ') || 'N/A';
                const donViChuTri = dm.donViChuTri || 'N/A';
                const donViLienQuan = (dm.donViLienQuan || []).join(', ') || 'N/A';
                return `
                    <tr>
                        <td>${idx + 1}</td>
                        <td style="font-weight:600; color:var(--primary);">${dm.tenCongViec}</td>
                        <td><span style="font-size:0.85rem;">${chotText}</span></td>
                        <td><span style="font-size:0.85rem; font-weight:600; color:#b45309;">${hanText}</span></td>
                        <td><span style="font-size:0.85rem; color:#475569;">${agencies}</span></td>
                        <td><span style="font-size:0.85rem; color:#475569;">${donViChuTri}</span></td>
                        <td><span style="font-size:0.85rem; color:#475569;">${donViLienQuan}</span></td>
                        <td>${dm.fileBieuMau ? `<a href="#" onclick="event.preventDefault(); window.openFileViewer('${dm.fileBieuMau}')" style="color:var(--primary);"><i class="fa-solid fa-file-invoice"></i> ${dm.fileBieuMau}</a>` : 'N/A'}</td>
                    </tr>
                `;
            }).join('');

            s1Content = `
                <div style="display:flex; flex-direction:column; gap:16px;">
                    <div style="background:#f8fafc; border:1px solid var(--border-color); padding:16px; border-radius:8px;">
                        <h5 style="margin:0 0 8px 0; font-size:0.95rem; font-weight:700; color:var(--primary);"><i class="fa-solid fa-circle-info"></i> Thông báo từ Cơ quan chủ trì</h5>
                        <div style="display:flex; gap:16px; margin-top:8px;">
                            ${d.fileThongBao ? `<a href="#" onclick="event.preventDefault(); window.openFileViewer('${d.fileThongBao}')" style="color:var(--primary); font-weight:600;"><i class="fa-solid fa-file-pdf"></i> Tải Công văn thông báo</a>` : ''}
                        </div>
                    </div>
                    <div>
                        <h5 style="margin:0 0 12px 0; font-weight:700; color:var(--text-main);"><i class="fa-solid fa-list-check"></i> Danh mục đầu mục báo cáo & Thời hạn riêng</h5>
                        <div class="table-container">
                            <table class="data-table">
                                <thead>
                                    <tr>
                                        <th style="width: 50px;">STT</th>
                                        <th>Nội dung</th>
                                        <th>Thời gian chốt số liệu</th>
                                        <th>Thời hạn</th>
                                        <th>Đơn vị thực hiện</th>
                                        <th>Đơn vị chủ trì</th>
                                        <th>Đơn vị liên quan</th>
                                        <th>Biểu mẫu</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${reportRowsReadOnly || '<tr><td colspan="8" style="text-align:center;">Chưa cấu hình đầu mục.</td></tr>'}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            `;
        }

        // RENDER SECTION 2 HTML
        let s2Content = '';
        if (isCQCT) {
            s2Content = `
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
                    <div style="display: flex; flex-direction: column; gap: 16px;">
                        <div class="form-group">
                            <label class="form-label">Chọn các Bộ/Ngành phối hợp <span style="color:red">*</span></label>
                            <div class="custom-dropdown" style="position:relative; width:100%;">
                                <button type="button" class="form-control" style="text-align:left; display:flex; justify-content:space-between; align-items:center; font-size:0.85rem; background:white; cursor:pointer; width:100%; border:1px solid #cbd5e1; border-radius:6px; padding:8px 12px; height:38px;" onclick="toggleDropdownM5(event, 'phoiHop')">
                                    <span class="dropdown-selected-text" style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:280px; font-weight:500;">
                                        ${d.coQuanPhoiHop && d.coQuanPhoiHop.length > 0 ? d.coQuanPhoiHop.join(', ') : 'Chọn đơn vị...'}
                                    </span>
                                    <i class="fa-solid fa-chevron-down" style="font-size:0.75rem; color:#64748b;"></i>
                                </button>
                                <div id="m5-dropdown-menu-phoiHop" class="dropdown-menu-panel" style="display:none; position:absolute; top:100%; left:0; right:0; background:white; border:1px solid #cbd5e1; border-radius:6px; box-shadow:0 4px 12px rgba(0,0,0,0.1); z-index:999; max-height:185px; overflow-y:auto; padding:12px;" onclick="event.stopPropagation();">
                                    ${coQuanList.map(cq => {
                const checked = d.coQuanPhoiHop && d.coQuanPhoiHop.includes(cq) ? 'checked' : '';
                return `
                                            <label style="display:flex; align-items:center; gap:8px; font-size:0.85rem; font-weight:500; cursor:pointer; padding:6px 0; color:var(--text-main); margin:0;">
                                                <input type="checkbox" class="col-coquanphoihop-checkbox" value="${cq}" ${checked} onchange="updateDropdownTextM5('phoiHop')">
                                                <span>${cq}</span>
                                            </label>
                                        `;
            }).join('')}
                                </div>
                            </div>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Đính kèm Công văn phối hợp gửi đi (.pdf) <span style="color:red">*</span></label>
                            <div style="display:flex; gap:8px;">
                                <input type="text" id="m5-ws-fileCongVan" class="form-control" value="${d.fileCongVanPhoiHop || ''}" readonly placeholder="Tải lên công văn phối hợp...">
                                <button class="btn btn-secondary" onclick="document.getElementById('m5-ws-fileCongVan').value = 'cv_yeu_cau_phoi_hop_cu_nguoi_' + '${id}'.toLowerCase() + '.pdf'"><i class="fa-solid fa-upload"></i> Upload</button>
                            </div>
                        </div>
                        <div>
                            <button class="btn btn-primary" onclick="saveWorkspaceSection2()"><i class="fa-solid fa-paper-plane"></i> Gửi yêu cầu cử người phối hợp</button>
                        </div>
                        
                        <!-- Tree view of selected coordinating departments -->
                        <div style="margin-top: 16px;">
                            <label class="form-label" style="font-weight: 700; color: var(--primary);"><i class="fa-solid fa-network-wired"></i> Tiến trình phối hợp của các đơn vị</label>
                            <div id="m5-ws-coordination-tree" style="background: #f8fafc; border: 1px solid var(--border-color); border-radius: 8px; padding: 12px; min-height: 150px; max-height: 300px; overflow-y: auto; display: flex; flex-direction: column; gap: 8px;">
                                <!-- Rendered dynamically -->
                            </div>
                        </div>
                    </div>
                    <div style="border-left: 1px solid var(--border-color); padding-left: 24px;">
                        <h5 style="margin:0 0 12px 0; font-weight:700; color:var(--primary);" id="m5-ws-nomination-title"><i class="fa-solid fa-users-viewfinder"></i> Cán bộ phối hợp các đơn vị đã cử</h5>
                        <div class="table-container">
                            <table class="data-table" style="font-size:0.85rem;">
                                <thead>
                                    <tr>
                                        <th>Đơn vị cử</th>
                                        <th>Họ & Tên</th>
                                        <th>Chức vụ</th>
                                        <th>Liên hệ</th>
                                    </tr>
                                </thead>
                                <tbody id="m5-ws-nominations-table-body">
                                    <!-- Rendered dynamically -->
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            `;
        } else if (isĐVPH) {
            let inlineGridRows = window.m5FormNominationsList.map((cn, idx) => `
                <tr id="m5-ws-nomination-row-${idx}">
                    <td>
                        <input type="text" class="form-control" style="font-size:0.85rem; height:32px;" value="${cn.hoTen || ''}" placeholder="Họ và tên..." onchange="updateWorkspaceNominationField(${idx}, 'hoTen', this.value)">
                    </td>
                    <td>
                        <input type="text" class="form-control" style="font-size:0.85rem; height:32px;" value="${cn.chucVu || ''}" placeholder="Chức vụ..." onchange="updateWorkspaceNominationField(${idx}, 'chucVu', this.value)">
                    </td>
                    <td>
                        <input type="text" class="form-control" style="font-size:0.85rem; height:32px;" value="${cn.soDienThoai || ''}" placeholder="Số điện thoại..." onchange="updateWorkspaceNominationField(${idx}, 'soDienThoai', this.value)">
                    </td>
                    <td>
                        <input type="email" class="form-control" style="font-size:0.85rem; height:32px;" value="${cn.email || ''}" placeholder="Email..." onchange="updateWorkspaceNominationField(${idx}, 'email', this.value)">
                    </td>
                    <td>
                        <button class="icon-btn" style="color:var(--status-danger);" onclick="deleteWorkspaceNominationRow(${idx})"><i class="fa-solid fa-user-minus"></i></button>
                    </td>
                </tr>
            `).join('');

            s2Content = `
                <div style="display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 24px;">
                    <div style="display:flex; flex-direction:column; gap:16px;">
                        <div style="background:#f8fafc; border:1px solid var(--border-color); padding:16px; border-radius:8px;">
                            <h5 style="margin:0 0 8px 0; font-size:0.95rem; font-weight:700; color:var(--primary);"><i class="fa-solid fa-envelope-open-text"></i> Nhận yêu cầu cử người từ Cơ quan chủ trì</h5>
                            ${d.fileCongVanPhoiHop ? `
                            <p style="margin:4px 0; font-size:0.9rem;">
                                Công văn yêu cầu: 
                                <a href="#" onclick="event.preventDefault(); window.openFileViewer('${d.fileCongVanPhoiHop}')" style="color:var(--primary); font-weight:600;"><i class="fa-solid fa-file-pdf" style="color:#dc2626;"></i> Tải Công văn phối hợp</a>
                            </p>
                            ` : ''}
                        </div>

                        <!-- Active Nomination form for current agency -->
                        <div style="background: rgba(4, 54, 192, 0.02); border: 1px solid rgba(4, 54, 192, 0.15); border-radius: 8px; padding: 16px;">
                            <h5 style="margin:0 0 12px 0; font-weight:700; color:var(--primary);"><i class="fa-solid fa-pen-to-square"></i> Cử nhân sự & đính kèm công văn (Đơn vị của bạn: ${user.agency})</h5>
                            
                            <div class="form-group" style="margin-bottom: 12px;">
                                <label class="form-label">Đính kèm Công văn cử người của đơn vị mình (.pdf) <span style="color:red">*</span></label>
                                <div style="display:flex; gap:8px;">
                                    <input type="text" id="m5-ws-fileCuCuaMinh" class="form-control" readonly placeholder="Chọn file công văn cử người..." value="${window.m5FormNominationsList[0] ? window.m5FormNominationsList[0].fileCu : ''}">
                                    <button class="btn btn-secondary" onclick="document.getElementById('m5-ws-fileCuCuaMinh').value = 'cv_cu_nguoi_' + '${user.agency.toLowerCase().replace(/ /g, '_')}' + '.pdf'; updateWorkspaceNominationFiles('cv_cu_nguoi_' + '${user.agency.toLowerCase().replace(/ /g, '_')}' + '.pdf')"><i class="fa-solid fa-upload"></i> Upload</button>
                                </div>
                            </div>

                            <div>
                                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                                    <label class="form-label" style="font-weight:600; margin:0;">Danh sách Cán bộ đề cử của ${user.agency}</label>
                                    <button class="btn btn-primary" style="padding:4px 8px; font-size:0.75rem;" onclick="addWorkspaceNominationRow()"><i class="fa-solid fa-user-plus"></i> + Thêm người</button>
                                </div>
                                <div class="table-container">
                                    <table class="data-table compact">
                                        <thead>
                                            <tr>
                                                <th>Họ và tên</th>
                                                <th>Chức vụ</th>
                                                <th>Số điện thoại</th>
                                                <th>Email</th>
                                                <th style="width: 50px;">Xóa</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            ${inlineGridRows}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <div style="display:flex; justify-content:flex-end; margin-top:12px;">
                                <button class="btn btn-success" onclick="saveWorkspaceNominations()"><i class="fa-solid fa-circle-check"></i> Xác nhận cử người</button>
                            </div>
                        </div>

                        <!-- Tree view of selected coordinating departments -->
                        <div>
                            <label class="form-label" style="font-weight: 700; color: var(--primary);"><i class="fa-solid fa-network-wired"></i> Tiến trình phối hợp của các đơn vị</label>
                            <div id="m5-ws-coordination-tree" style="background: #f8fafc; border: 1px solid var(--border-color); border-radius: 8px; padding: 12px; min-height: 120px; max-height: 250px; overflow-y: auto; display: flex; flex-direction: column; gap: 8px;">
                                <!-- Rendered dynamically -->
                            </div>
                        </div>
                    </div>
                    
                    <div style="border-left: 1px solid var(--border-color); padding-left: 24px;">
                        <h5 style="margin:0 0 12px 0; font-weight:700; color:var(--primary);" id="m5-ws-nomination-title"><i class="fa-solid fa-users-viewfinder"></i> Cán bộ phối hợp các đơn vị đã cử</h5>
                        <div class="table-container">
                            <table class="data-table compact" style="font-size:0.85rem;">
                                <thead>
                                    <tr>
                                        <th>Đơn vị cử</th>
                                        <th>Họ & Tên</th>
                                        <th>Chức vụ</th>
                                        <th>Liên hệ</th>
                                    </tr>
                                </thead>
                                <tbody id="m5-ws-nominations-table-body">
                                    <!-- Rendered dynamically -->
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            `;
        } else {
            // General Read-only view
            s2Content = `
                <div class="table-container">
                    <table class="data-table" style="font-size:0.9rem;">
                        <thead>
                            <tr>
                                <th>Đơn vị cử</th>
                                <th>Họ & Tên</th>
                                <th>Chức vụ</th>
                                <th>Số điện thoại</th>
                                <th>Email</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${mockData.cuNguoiLienNganh.filter(x => x.doanKiemTraId === id).map(x => `
                                <tr>
                                    <td><strong>${x.donViCu}</strong></td>
                                    <td>${x.hoTen}</td>
                                    <td>${x.chucVu}</td>
                                    <td>${x.soDienThoai}</td>
                                    <td>${x.email}</td>
                                </tr>
                            `).join('') || '<tr><td colspan="5" style="text-align:center; color:var(--text-muted); font-style:italic;">Chưa có cán bộ nào được cử phối hợp.</td></tr>'}
                        </tbody>
                    </table>
                </div>
            `;
        }

        // RENDER SECTION 3 HTML
        let s3Content = '';
        if (isCQCT) {
            let membersHtml = window.m5FormMembersList.map((m, idx) => {
                const phone = m.soDienThoai || (mockData.cuNguoiLienNganh.find(x => x.hoTen === m.hoTen && x.doanKiemTraId === id) || {}).soDienThoai || (mockData.cuNguoiLienNganh.find(x => x.hoTen === m.hoTen) || {}).soDienThoai || '';
                const email = m.email || (mockData.cuNguoiLienNganh.find(x => x.hoTen === m.hoTen && x.doanKiemTraId === id) || {}).email || (mockData.cuNguoiLienNganh.find(x => x.hoTen === m.hoTen) || {}).email || '';

                let contactText = '';
                if (phone || email) {
                    contactText = `<div style="font-size:0.85rem; color:var(--text-main); display:flex; flex-direction:column; gap:2px; white-space:nowrap;">
                        ${phone ? `<span><i class="fa-solid fa-phone" style="width:14px; color:#64748b; margin-right:4px;"></i>${phone}</span>` : ''}
                        ${email ? `<span><i class="fa-regular fa-envelope" style="width:14px; color:#64748b; margin-right:4px;"></i>${email}</span>` : ''}
                    </div>`;
                } else if (m.lienHeText) {
                    contactText = `<span style="font-size:0.85rem; color:var(--text-main); white-space:nowrap;">${m.lienHeText}</span>`;
                } else {
                    contactText = '<span style="color:var(--text-muted); font-style:italic;">N/A</span>';
                }
                return `
                <tr id="m5-ws-member-row-${idx}">
                    <td>${idx + 1}</td>
                    <td><strong>${m.hoTen}</strong></td>
                    <td>${m.chucVu}</td>
                    <td><span style="font-size:0.85rem; font-weight:600; color:var(--primary);">${m.donVi}</span></td>
                    <td style="white-space:nowrap;">${contactText}</td>
                    <td>
                        <select class="form-control" style="font-size:0.85rem; height:32px; padding:2px 6px;" onchange="updateWorkspaceMemberRole(${idx}, this.value)">
                            <option value="Thành viên" ${m.vaiTro === 'Thành viên' ? 'selected' : ''}>Thành viên</option>
                            <option value="Trưởng đoàn" ${m.vaiTro === 'Trưởng đoàn' ? 'selected' : ''}>Trưởng đoàn</option>
                            <option value="Phó Trưởng đoàn" ${m.vaiTro === 'Phó Trưởng đoàn' ? 'selected' : ''}>Phó Trưởng đoàn</option>
                        </select>
                    </td>
                    <td>
                        <div style="display: flex; gap: 8px; justify-content: center; align-items: center;">
                            <button class="icon-btn" style="color:#f59e0b;" onclick="addMemberToWorkspaceForm(${idx})" title="Sửa"><i class="fa-regular fa-pen-to-square"></i></button>
                            <button class="icon-btn" style="color:var(--status-danger);" onclick="deleteWorkspaceMember(${idx})" title="Xóa"><i class="fa-regular fa-trash-can"></i></button>
                        </div>
                    </td>
                </tr>
                `;
            }).join('');

            s3Content = `
                <div style="display:flex; flex-direction:column; gap:16px;">
                    <div style="display: grid; grid-template-columns: 0.8fr 1.2fr; gap: 24px;">
                        <div style="display: flex; flex-direction: column; gap: 10px;">
                            <div class="form-group" style="margin-bottom: 10px;">
                                <label class="form-label" style="margin-bottom: 4px;">Tên Đoàn kiểm tra <span style="color:red">*</span></label>
                                <input type="text" id="m5-ws-tenDoan" class="form-control" value="${d.tenDoan || ''}" placeholder="Nhập tên đoàn kiểm tra...">
                            </div>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 10px;">
                                <div class="form-group" style="margin-bottom: 0;">
                                    <label class="form-label" style="margin-bottom: 4px;">Thời gian kiểm tra - Từ ngày <span style="color:red">*</span></label>
                                    <input type="date" id="m5-ws-ngayTu" class="form-control" value="${d.ngayKiemTraTu || ''}">
                                </div>
                                <div class="form-group" style="margin-bottom: 0;">
                                    <label class="form-label" style="margin-bottom: 4px;">Đến ngày <span style="color:red">*</span></label>
                                    <input type="date" id="m5-ws-ngayDen" class="form-control" value="${d.ngayKiemTraDen || ''}">
                                </div>
                            </div>
                            <div class="form-group" style="margin-bottom: 10px;">
                                <label class="form-label" style="margin-bottom: 4px;">Đơn vị chủ trì <span style="color:red">*</span></label>
                                <select id="m5-ws-coQuanChuTri" class="form-control">
                                    ${coQuanList.map(cq => `<option value="${cq}" ${d.coQuanChuTri === cq ? 'selected' : ''}>${cq}</option>`).join('')}
                                </select>
                            </div>
                            <div class="form-group" style="margin-bottom: 10px;">
                                <label class="form-label" style="margin-bottom: 4px;">Quyết định thành lập Đoàn kiểm tra (Đính kèm file PDF đã ký) <span style="color:red">*</span></label>
                                <div style="display:flex; gap:8px;">
                                    <input type="text" id="m5-ws-fileQuyetDinh" class="form-control" readonly placeholder="Chọn file quyết định thành lập..." value="${d.fileQuyetDinh || ''}">
                                    <button class="btn btn-secondary" onclick="document.getElementById('m5-ws-fileQuyetDinh').value = 'qd_thanh_lap_doan_' + Math.floor(Math.random()*1000) + '.pdf'"><i class="fa-solid fa-upload"></i> Upload</button>
                                </div>
                            </div>
                        </div>

                        <div style="border-left: 1px solid var(--border-color); padding-left: 24px;">
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                                <h5 style="margin:0; font-weight:700; color:var(--primary);"><i class="fa-solid fa-users"></i> Thành viên trong Đoàn (Tự động kế thừa)</h5>
                                <div style="display:flex; gap:6px;">
                                    <button class="btn btn-secondary" style="padding:4px 8px; font-size:0.75rem;" onclick="inheritNominationsToWorkspace()"><i class="fa-solid fa-cloud-download"></i> Lấy từ danh sách đề cử</button>
                                    <button class="btn btn-primary" style="padding:4px 8px; font-size:0.75rem;" onclick="addMemberToWorkspaceForm()"><i class="fa-solid fa-user-plus"></i> Thêm ngoài</button>
                                </div>
                            </div>
                            <div class="table-container" style="max-height: 280px; overflow-y:auto;">
                                <table class="data-table compact" style="font-size:0.85rem;">
                                    <thead>
                                        <tr>
                                            <th style="width: 40px;">STT</th>
                                            <th>Họ & tên</th>
                                            <th>Chức vụ</th>
                                            <th>Đơn vị công tác</th>
                                            <th style="width: 195px; min-width: 195px;">Liên hệ</th>
                                            <th style="width: 140px;">Vai trò</th>
                                            <th style="width: 75px; text-align:center;">Thao tác</th>
                                        </tr>
                                    </thead>
                                    <tbody id="m5-ws-members-tbody">
                                        ${membersHtml || '<tr><td colspan="7" style="text-align:center; color:var(--text-muted); font-style:italic;">Chưa có thành viên nào. Bấm "Lấy từ danh sách đề cử" hoặc "Thêm ngoài".</td></tr>'}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <div style="display: flex; justify-content: flex-end; gap: 12px; border-top: 1px solid var(--border-color); padding-top: 16px; margin-top: 24px;">
                        <button class="btn btn-secondary" onclick="renderModule5View()">Đóng</button>
                        <button class="btn btn-primary" onclick="saveWorkspaceSection3()"><i class="fa-solid fa-circle-check"></i> Khởi tạo đoàn</button>
                    </div>
                </div>
            `;
        } else {
            // General Read-only view
            s3Content = `
                <div style="display:flex; flex-direction:column; gap:16px;">
                    <p>Tên Đoàn kiểm tra: <strong>${d.tenDoan || 'Chưa thành lập'}</strong></p>
                    <p>Quyết định thành lập: ${d.fileQuyetDinh ? `<a href="#" onclick="event.preventDefault(); window.openFileViewer('${d.fileQuyetDinh}')" style="color:var(--primary); font-weight:600;"><i class="fa-solid fa-file-pdf"></i> ${d.fileQuyetDinh}</a>` : 'Chưa có'}</p>
                    <h5 style="margin:8px 0 4px 0; font-weight:700;">Thành viên đoàn kiểm tra chính thức:</h5>
                    <div class="table-container">
                        <table class="data-table" style="font-size:0.9rem;">
                            <thead>
                                <tr>
                                    <th style="width: 50px;">STT</th>
                                    <th>Họ & Tên</th>
                                    <th>Chức vụ</th>
                                    <th>Cơ quan công tác</th>
                                    <th>Liên hệ</th>
                                    <th>Vai trò</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${(d.danhSachThanhVien || []).map((x, idx) => {
                const phone = x.soDienThoai || (mockData.cuNguoiLienNganh.find(n => n.hoTen === x.hoTen && n.doanKiemTraId === d.id) || {}).soDienThoai || (mockData.cuNguoiLienNganh.find(n => n.hoTen === x.hoTen) || {}).soDienThoai || '';
                const email = x.email || (mockData.cuNguoiLienNganh.find(n => n.hoTen === x.hoTen && n.doanKiemTraId === d.id) || {}).email || (mockData.cuNguoiLienNganh.find(n => n.hoTen === x.hoTen) || {}).email || '';
                let contactText = '';
                if (phone || email) {
                    contactText = `<div style="font-size:0.85rem; color:var(--text-main); display:flex; flex-direction:column; gap:2px;">
                                            ${phone ? `<span><i class="fa-solid fa-phone" style="width:14px; color:#64748b; margin-right:4px;"></i>${phone}</span>` : ''}
                                            ${email ? `<span><i class="fa-regular fa-envelope" style="width:14px; color:#64748b; margin-right:4px;"></i>${email}</span>` : ''}
                                        </div>`;
                } else if (x.lienHeText) {
                    contactText = `<span style="font-size:0.85rem; color:var(--text-main);">${x.lienHeText}</span>`;
                } else {
                    contactText = '<span style="color:var(--text-muted); font-style:italic;">N/A</span>';
                }
                return `
                                    <tr>
                                        <td>${idx + 1}</td>
                                        <td><strong>${x.hoTen}</strong></td>
                                        <td>${x.chucVu}</td>
                                        <td>${x.donVi}</td>
                                        <td>${contactText}</td>
                                        <td><span class="badge-status badge-info">${x.vaiTro}</span></td>
                                    </tr>
                                    `;
            }).join('') || '<tr><td colspan="6" style="text-align:center; color:var(--text-muted); font-style:italic;">Chưa thành lập đoàn chính thức.</td></tr>'}
                            </tbody>
                        </table>
                    </div>
                </div>
            `;
        }

        formView.innerHTML = `
            <div class="glass-card" style="margin-bottom: 24px; padding:0; overflow:hidden;">
                <!-- Workspace Sticky Header -->
                <div style="background:var(--bg-surface); padding:16px 24px; border-bottom:1px solid var(--border-color); display:flex; justify-content:space-between; align-items:center;">
                    <div style="display:flex; align-items:center; gap:12px;">
                        <button class="icon-btn" onclick="renderModule5View()"><i class="fa-solid fa-arrow-left"></i></button>
                        <div>
                            <h3 style="margin:0; font-size:1.15rem; font-weight:700; color:var(--primary);">Giai đoạn 1: Chuẩn bị & Thành lập Đoàn</h3>
                            <span style="font-size:0.85rem; color:var(--text-muted);">Cơ quan chủ trì: <strong>${d.coQuanChuTri}</strong></span>
                        </div>
                    </div>
                    <div>
                        <span class="badge-status badge-info" style="font-size:0.85rem; font-weight:700;">GIAI ĐOẠN 1 (TRƯỚC KIỂM TRA)</span>
                    </div>
                </div>

                <!-- Sub-tabs Navigation -->
                <div style="background:#f8fafc; border-bottom:1px solid var(--border-color); padding:0 24px; display:flex; gap:24px; font-size:0.85rem; height:45px; align-items:center;">
                    <button onclick="switchM5Stage1SubTab(1)" style="background:none; border:none; outline:none; cursor:pointer; font-weight:600; height:100%; border-bottom:2px solid ${window.m5Stage1SubTab === 1 ? 'var(--primary)' : 'transparent'}; color:${window.m5Stage1SubTab === 1 ? 'var(--primary)' : 'var(--text-muted)'}; padding:0 4px; display:flex; align-items:center; gap:6px; font-size:0.85rem;">
                        <i class="fa-solid fa-bullhorn"></i> 1: Thông báo & Đề cương
                    </button>
                    <button onclick="switchM5Stage1SubTab(2)" style="background:none; border:none; outline:none; cursor:pointer; font-weight:600; height:100%; border-bottom:2px solid ${window.m5Stage1SubTab === 2 ? 'var(--primary)' : 'transparent'}; color:${window.m5Stage1SubTab === 2 ? 'var(--primary)' : 'var(--text-muted)'}; padding:0 4px; display:flex; align-items:center; gap:6px; font-size:0.85rem;">
                        <i class="fa-solid fa-envelope-open-text"></i> 2: Công văn phối hợp
                    </button>
                    <button onclick="switchM5Stage1SubTab(3)" style="background:none; border:none; outline:none; cursor:pointer; font-weight:600; height:100%; border-bottom:2px solid ${window.m5Stage1SubTab === 3 ? 'var(--primary)' : 'transparent'}; color:${window.m5Stage1SubTab === 3 ? 'var(--primary)' : 'var(--text-muted)'}; padding:0 4px; display:flex; align-items:center; gap:6px; font-size:0.85rem;">
                        <i class="fa-solid fa-users"></i> 3: Thành lập Đoàn
                    </button>
                </div>

                <!-- Sections Container -->
                <div style="padding: 24px;">
                    <!-- Section 1 -->
                    ${window.m5Stage1SubTab === 1 ? `
                    <div id="section-thong-bao">
                        <h4 style="font-size:1.05rem; font-weight:700; color:var(--primary); border-bottom:2px solid rgba(4,54,192,0.1); padding-bottom:8px; margin-bottom:16px;">
                            <i class="fa-solid fa-bullhorn"></i> 1: Thông báo hoạt động & Đề cương hướng dẫn báo cáo
                        </h4>
                        ${s1Content}
                    </div>
                    ` : ''}

                    <!-- Section 2 -->
                    ${window.m5Stage1SubTab === 2 ? `
                    <div id="section-cong-van">
                        <h4 style="font-size:1.05rem; font-weight:700; color:var(--primary); border-bottom:2px solid rgba(4,54,192,0.1); padding-bottom:8px; margin-bottom:16px;">
                            <i class="fa-solid fa-envelope-open-text"></i> 2: Công văn phối hợp cử nhân sự liên ngành
                        </h4>
                        ${s2Content}
                    </div>
                    ` : ''}

                    <!-- Section 3 -->
                    ${window.m5Stage1SubTab === 3 ? `
                    <div id="section-thanh-lap">
                        <h4 style="font-size:1.05rem; font-weight:700; color:var(--primary); border-bottom:2px solid rgba(4,54,192,0.1); padding-bottom:8px; margin-bottom:16px;">
                            <i class="fa-solid fa-users"></i> 3: Quyết định thành lập Đoàn kiểm tra chính thức
                        </h4>
                        ${s3Content}
                    </div>
                    ` : ''}
                </div>
            </div>
        `;
        if (isCQCT && window.m5Stage1SubTab === 1) {
            setTimeout(renderDauMucTbody, 0);
        }
        if ((isCQCT || isĐVPH) && window.m5Stage1SubTab === 2) {
            setTimeout(() => { renderCoordinationTreeAndStaff(d); }, 0);
        }
    }

    // --- WORKSPACE HANDLERS & HELPERS ---
    window.addWorkspaceDauMucRow = function () {
        syncDauMucsListFromUI();
        window.m5FormDauMucsList.push({
            id: 'DM' + String(window.m5FormDauMucsList.length + 1).padStart(2, '0'),
            tenCongViec: '',
            chotTu: '',
            chotDen: '',
            hanNop: '',
            coQuanThucHien: [],
            fileBieuMau: ''
        });
        renderDauMucTbody();
    };

    window.deleteWorkspaceDauMucRow = function (idx) {
        syncDauMucsListFromUI();
        window.m5FormDauMucsList.splice(idx, 1);
        renderDauMucTbody();
    };

    window.uploadDauMucBieuMauInline = function (idx) {
        let file = prompt('Nhập tên file biểu mẫu (hoặc nhấn OK để giả lập):', 'bieu_mau_daumuc_' + (idx + 1) + '.docx');
        if (file && file.trim()) {
            const input = document.getElementById(`m5-ws-dm-bieumau-${idx}`);
            if (input) input.value = file.trim();
        }
    };

    window.toggleDropdownM5 = function (event, idx) {
        event.stopPropagation();
        const menu = document.getElementById(`m5-dropdown-menu-${idx}`);
        if (!menu) return;
        const allMenus = document.querySelectorAll('.dropdown-menu-panel');
        allMenus.forEach(m => {
            if (m.id !== menu.id) m.style.display = 'none';
        });
        menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
    };

    // Global listener to close dropdowns when clicking outside
    if (!window.m5DropdownListenerAdded) {
        document.addEventListener('click', function () {
            const allMenus = document.querySelectorAll('.dropdown-menu-panel');
            allMenus.forEach(m => m.style.display = 'none');
        });
        window.m5DropdownListenerAdded = true;
    }

    window.updateDropdownTextM5 = function (idx) {
        const menu = document.getElementById(`m5-dropdown-menu-${idx}`);
        if (!menu) return;

        let checkboxes = menu.querySelectorAll('input[type="checkbox"]:checked');
        let selected = Array.from(checkboxes).map(cb => cb.value);

        if (idx === 'ws_lienQuan') {
            const allCheckboxes = menu.querySelectorAll('.col-ws-lienquan-checkbox');
            const checkedCheckboxes = menu.querySelectorAll('.col-ws-lienquan-checkbox:checked');
            const selectAllInput = menu.querySelector('#col-ws-lienquan-select-all');
            if (selectAllInput) {
                selectAllInput.checked = (checkedCheckboxes.length === allCheckboxes.length);
            }
            selected = Array.from(checkedCheckboxes).map(cb => cb.value);

            const triggerText = menu.previousElementSibling.querySelector('.dropdown-selected-text');
            if (triggerText) {
                if (selectAllInput && selectAllInput.checked) {
                    triggerText.innerText = 'Tất cả đơn vị';
                } else {
                    triggerText.innerText = selected.length > 0 ? selected.join(', ') : 'Chọn đơn vị...';
                }
            }
        } else {
            const triggerText = menu.previousElementSibling.querySelector('.dropdown-selected-text');
            if (triggerText) {
                triggerText.innerText = selected.length > 0 ? selected.join(', ') : 'Chọn đơn vị...';
            }
        }

        if (idx === 'phoiHop') {
            const id = window.m5ActiveTeamIdForWorkspace;
            const d = mockData.doanKiemTra.find(x => x.id === id);
            if (d) {
                d.coQuanPhoiHop = selected;
                if (window.renderCoordinationTreeAndStaff) {
                    window.renderCoordinationTreeAndStaff(d);
                }
            }
        }
    };

    window.toggleSelectAllLienQuan = function (selectAllCb) {
        const menu = document.getElementById('m5-dropdown-menu-ws_lienQuan');
        if (!menu) return;
        const checkboxes = menu.querySelectorAll('.col-ws-lienquan-checkbox');
        checkboxes.forEach(cb => {
            cb.checked = selectAllCb.checked;
        });
        updateDropdownTextM5('ws_lienQuan');
    };

    window.toggleM5TreeNode = function (event, agency) {
        event.stopPropagation();
        window.m5ExpandedTreeNodes = window.m5ExpandedTreeNodes || {};
        window.m5ExpandedTreeNodes[agency] = !window.m5ExpandedTreeNodes[agency];
        const id = window.m5ActiveTeamIdForWorkspace;
        const d = mockData.doanKiemTra.find(x => x.id === id);
        if (d) {
            renderCoordinationTreeAndStaff(d);
        }
    };

    window.selectM5TreeAgency = function (agency) {
        window.m5SelectedTreeAgency = agency;
        const id = window.m5ActiveTeamIdForWorkspace;
        const d = mockData.doanKiemTra.find(x => x.id === id);
        if (d) {
            renderCoordinationTreeAndStaff(d);
        }
    };

    window.renderCoordinationTreeAndStaff = function (d) {
        const treeContainer = document.getElementById('m5-ws-coordination-tree');
        const tableBody = document.getElementById('m5-ws-nominations-table-body');
        const nominationTitle = document.getElementById('m5-ws-nomination-title');
        if (!treeContainer || !tableBody) return;

        window.m5ExpandedTreeNodes = window.m5ExpandedTreeNodes || {};
        const selectedAgencies = d.coQuanPhoiHop || [];

        if (window.m5SelectedTreeAgency && window.m5SelectedTreeAgency !== 'all' && !selectedAgencies.includes(window.m5SelectedTreeAgency)) {
            window.m5SelectedTreeAgency = 'all';
        }
        if (!window.m5SelectedTreeAgency) {
            window.m5SelectedTreeAgency = 'all';
        }

        let treeHtml = '';

        const allActive = window.m5SelectedTreeAgency === 'all' ? 'background: rgba(4,54,192,0.1); border-left: 4px solid var(--primary); font-weight:600;' : '';
        treeHtml += `
            <div style="padding: 8px 12px; border-radius: 4px; display: flex; align-items: center; justify-content: space-between; cursor: pointer; transition: all 0.2s; ${allActive}" onclick="selectM5TreeAgency('all')">
                <div style="display:flex; align-items:center; gap:8px;">
                    <i class="fa-solid fa-folder-open" style="color: var(--primary);"></i>
                    <span>Tất cả các đơn vị phối hợp</span>
                </div>
                <span class="badge-status badge-info" style="font-size:0.75rem;">${selectedAgencies.length} đơn vị</span>
            </div>
        `;

        if (selectedAgencies.length === 0) {
            treeHtml += `<div style="text-align:center; color:var(--text-muted); padding:20px; font-style:italic;">Chưa chọn đơn vị phối hợp nào</div>`;
        } else {
            selectedAgencies.forEach(agency => {
                const hasNominated = mockData.cuNguoiLienNganh.some(x => x.doanKiemTraId === d.id && x.donViCu === agency);
                const statusText = hasNominated ? 'Đã xử lý' : 'Chưa xử lý';
                const statusClass = hasNominated ? 'badge-success' : 'badge-secondary';

                const files = [...new Set(mockData.cuNguoiLienNganh
                    .filter(x => x.doanKiemTraId === d.id && x.donViCu === agency && x.fileCu)
                    .map(x => x.fileCu)
                )];

                const isExpanded = !!window.m5ExpandedTreeNodes[agency];
                const caretIcon = isExpanded ? 'fa-chevron-down' : 'fa-chevron-right';
                const agencyActive = window.m5SelectedTreeAgency === agency ? 'background: rgba(4,54,192,0.1); border-left: 4px solid var(--primary); font-weight:600;' : '';

                treeHtml += `
                    <div style="display:flex; flex-direction:column; margin-left: 12px;">
                        <div style="padding: 8px 12px; border-radius: 4px; display: flex; align-items: center; justify-content: space-between; cursor: pointer; transition: all 0.2s; ${agencyActive}" onclick="selectM5TreeAgency('${agency}')">
                            <div style="display:flex; align-items:center; gap:8px;">
                                <i class="fa-solid ${caretIcon}" style="color: var(--text-muted); width:12px; font-size:0.8rem; cursor:pointer;" onclick="toggleM5TreeNode(event, '${agency}')"></i>
                                <i class="fa-solid fa-building" style="color: #64748b;"></i>
                                <span>${agency}</span>
                            </div>
                            <span class="badge-status ${statusClass}" style="font-size:0.75rem; padding: 2px 8px;">${statusText}</span>
                        </div>
                        ${isExpanded ? `
                            <div style="margin-left: 28px; padding-left: 8px; border-left: 1px dashed var(--border-color); display:flex; flex-direction:column; gap:4px; margin-top: 4px; margin-bottom: 4px;">
                                ${files.length > 0 ? files.map(file => `
                                    <div style="display:flex; align-items:center; gap:6px; font-size:0.8rem; padding: 4px 0;">
                                        <i class="fa-solid fa-file-pdf" style="color:#dc2626;"></i>
                                        <a href="#" onclick="event.preventDefault(); window.openFileViewer('${file}')" style="color:var(--primary); font-weight:600; word-break:break-all;">${file}</a>
                                    </div>
                                `).join('') : `
                                    <span style="font-size:0.78rem; color:var(--text-muted); font-style:italic;">(Chưa có file gửi về)</span>
                                `}
                            </div>
                        ` : ''}
                    </div>
                `;
            });
        }

        treeContainer.innerHTML = treeHtml;

        let filteredStaff = [];
        if (window.m5SelectedTreeAgency === 'all') {
            filteredStaff = mockData.cuNguoiLienNganh.filter(x => x.doanKiemTraId === d.id && selectedAgencies.includes(x.donViCu));
            nominationTitle.innerHTML = `<i class="fa-solid fa-users-viewfinder"></i> Cán bộ phối hợp các đơn vị đã cử (Tất cả)`;
        } else {
            filteredStaff = mockData.cuNguoiLienNganh.filter(x => x.doanKiemTraId === d.id && x.donViCu === window.m5SelectedTreeAgency);
            nominationTitle.innerHTML = `<i class="fa-solid fa-users-viewfinder"></i> Cán bộ phối hợp đã cử - ${window.m5SelectedTreeAgency}`;
        }

        tableBody.innerHTML = filteredStaff.map(x => `
            <tr style="transition: background-color 0.2s;">
                <td><strong>${x.donViCu}</strong></td>
                <td><span style="font-weight:600; color:var(--text-main);">${x.hoTen}</span></td>
                <td>${x.chucVu}</td>
                <td>
                    <div style="font-size:0.8rem; color:var(--text-muted); display:flex; flex-direction:column; gap:2px;">
                        <span><i class="fa-solid fa-phone" style="width:14px;"></i> ${x.soDienThoai}</span>
                        <span><i class="fa-regular fa-envelope" style="width:14px;"></i> ${x.email}</span>
                    </div>
                </td>
            </tr>
        `).join('') || `<tr><td colspan="4" style="text-align:center; color:var(--text-muted); font-style:italic; padding: 16px;">Chưa có cán bộ nào được cử cho phạm vi đã chọn.</td></tr>`;
    };

    function syncDauMucsListFromUI() {
        const rows = document.querySelectorAll('#m5-ws-daumuc-tbody tr');
        if (rows.length === 0) return;

        window.m5FormDauMucsList = Array.from(rows).map((row, idx) => {
            const ten = row.querySelector('.col-ten').value;
            const chotTu = row.querySelector('.col-chotTu').value;
            const chotDen = row.querySelector('.col-chotDen').value;
            const hanNop = row.querySelector('.col-hanNop').value;
            const bieuMau = row.querySelector('.col-bieumau').value;

            const checkboxes = row.querySelectorAll('.col-coquan-checkbox:checked');
            const selectedAgencies = Array.from(checkboxes).map(cb => cb.value);

            return {
                id: 'DM' + String(idx + 1).padStart(2, '0'),
                tenCongViec: ten,
                chotTu: chotTu,
                chotDen: chotDen,
                hanNop: hanNop,
                coQuanThucHien: selectedAgencies,
                fileBieuMau: bieuMau
            };
        });
    }

    function renderDauMucTbody() {
        const tbody = document.getElementById('m5-ws-daumuc-tbody');
        if (!tbody) return;

        const coQuanList = [
            'Bộ Tư pháp',
            'Bộ Tài nguyên và Môi trường',
            'Bộ Xây dựng',
            'Bộ Nội vụ',
            'Bộ Y tế',
            'UBND TP Hà Nội',
            'UBND Tỉnh Bắc Ninh',
            'UBND TP Hải Phòng'
        ];

        tbody.innerHTML = window.m5FormDauMucsList.map((dm, idx) => {
            const chotTuVal = dm.chotTu || '';
            const chotDenVal = dm.chotDen || '';
            const hanNopVal = dm.hanNop ? dm.hanNop.substring(0, 10) : '';
            const bieuMauVal = dm.fileBieuMau || '';

            const checkboxListHtml = coQuanList.map(cq => {
                const checked = dm.coQuanThucHien && dm.coQuanThucHien.includes(cq) ? 'checked' : '';
                return `
                    <label style="display:flex; align-items:center; gap:8px; font-size:0.78rem; font-weight:500; cursor:pointer; padding:4px 0; color:var(--text-main); margin:0;">
                        <input type="checkbox" class="col-coquan-checkbox" value="${cq}" ${checked} onchange="updateDropdownTextM5(${idx})">
                        <span>${cq}</span>
                    </label>
                `;
            }).join('');

            const selectedText = dm.coQuanThucHien && dm.coQuanThucHien.length > 0 ? dm.coQuanThucHien.join(', ') : 'Chọn đơn vị...';

            return `
                <tr>
                    <td style="text-align:center; font-weight:bold; vertical-align:middle; font-size:0.8rem;">${idx + 1}</td>
                    <td>
                        <input type="text" class="form-control col-ten" style="font-size:0.78rem; height: 32px;" placeholder="Nhập nội dung..." value="${dm.tenCongViec || ''}">
                    </td>
                    <td>
                        <input type="date" class="form-control col-chotTu" style="font-size:0.78rem; height: 32px;" value="${chotTuVal}">
                    </td>
                    <td>
                        <input type="date" class="form-control col-chotDen" style="font-size:0.78rem; height: 32px;" value="${chotDenVal}">
                    </td>
                    <td>
                        <input type="date" class="form-control col-hanNop" style="font-size:0.78rem; height: 32px;" value="${hanNopVal}">
                    </td>
                    <td style="position:relative; vertical-align:middle;">
                        <div class="custom-dropdown" style="width:100%;">
                            <button class="form-control" style="text-align:left; display:flex; justify-content:space-between; align-items:center; font-size:0.78rem; background:white; cursor:pointer; width:100%; border:1px solid #cbd5e1; border-radius:6px; padding:4px 8px; height: 32px;" onclick="toggleDropdownM5(event, ${idx})">
                                <span class="dropdown-selected-text" style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:130px; font-weight:500;">${selectedText}</span>
                                <i class="fa-solid fa-chevron-down" style="font-size:0.7rem; color:#64748b;"></i>
                            </button>
                            <div id="m5-dropdown-menu-${idx}" class="dropdown-menu-panel" style="display:none; position:absolute; top:100%; left:0; right:0; background:white; border:1px solid #cbd5e1; border-radius:6px; box-shadow:0 4px 12px rgba(0,0,0,0.1); z-index:999; max-height:185px; overflow-y:auto; padding:8px;" onclick="event.stopPropagation();">
                                ${checkboxListHtml}
                            </div>
                        </div>
                    </td>
                    <td>
                        <div style="display:flex; gap:4px; align-items:center;">
                            <input type="text" id="m5-ws-dm-bieumau-${idx}" class="form-control col-bieumau" style="font-size:0.78rem; height: 32px;" value="${bieuMauVal}" placeholder="File mẫu...">
                            <button class="btn btn-secondary" style="padding:4px 8px; font-size:0.75rem; height: 32px;" onclick="uploadDauMucBieuMauInline(${idx})"><i class="fa-solid fa-upload"></i></button>
                        </div>
                    </td>
                    <td style="text-align:center; vertical-align:middle;">
                        <button class="icon-btn" style="color:var(--status-danger);" onclick="deleteWorkspaceDauMucRow(${idx})"><i class="fa-solid fa-trash"></i></button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    window.saveWorkspaceSection1 = function () {
        const id = window.m5ActiveTeamIdForWorkspace;
        let t = mockData.doanKiemTra.find(x => x.id === id);

        const fileThongBao = document.getElementById('m5-ws-fileThongBao').value;
        const fileTaiLieuLienQuan = document.getElementById('m5-ws-fileTaiLieuLienQuan').value;
        const checkboxesLienQuan = document.querySelectorAll('.col-ws-lienquan-checkbox:checked');
        const selectedLienQuan = Array.from(checkboxesLienQuan).map(cb => cb.value);

        if (!fileThongBao) {
            alert('Vui lòng đính kèm công văn thông báo hoạt động kiểm tra!');
            return;
        }

        if (selectedLienQuan.length === 0) {
            alert('Vui lòng chọn ít nhất một Đối tượng kiểm tra!');
            return;
        }

        const rows = document.querySelectorAll('#m5-ws-daumuc-tbody tr');
        if (rows.length === 0) {
            alert('Vui lòng thêm ít nhất một đầu mục công việc báo cáo!');
            return;
        }

        const dauMucs = [];
        let valid = true;

        rows.forEach((row, idx) => {
            const ten = row.querySelector('.col-ten').value.trim();
            const chotTu = row.querySelector('.col-chotTu').value;
            const chotDen = row.querySelector('.col-chotDen').value;
            const hanNop = row.querySelector('.col-hanNop').value;
            const bieuMau = row.querySelector('.col-bieumau').value.trim();

            const checkboxes = row.querySelectorAll('.col-coquan-checkbox:checked');
            const selectedAgencies = Array.from(checkboxes).map(cb => cb.value);

            if (!ten || !chotTu || !chotDen || !hanNop || selectedAgencies.length === 0) {
                valid = false;
            }

            dauMucs.push({
                id: 'DM' + String(idx + 1).padStart(2, '0'),
                tenCongViec: ten,
                chotTu: chotTu,
                chotDen: chotDen,
                hanNop: hanNop.replace('T', ' '),
                coQuanThucHien: selectedAgencies,
                fileBieuMau: bieuMau
            });
        });

        if (!valid) {
            alert('Vui lòng điền đầy đủ các trường thông tin bắt buộc (*) và chọn ít nhất một Đơn vị thực hiện cho toàn bộ đầu mục!');
            return;
        }

        t.fileThongBao = fileThongBao;
        t.fileTaiLieuLienQuan = fileTaiLieuLienQuan;
        t.donViLienQuan = selectedLienQuan;
        t.dauMucCongViec = dauMucs;

        alert('Đã ban hành thông báo hoạt động kiểm tra! Hệ thống đã tự động kích hoạt tài khoản đối tượng (DTKT).');
        openM5DoanKiemTraForm(id);
    };

    // DTKT: Lưu tạm báo cáo
    window.saveWorkspaceReportDraft = function () {
        const id = window.m5ActiveTeamIdForWorkspace;
        let t = mockData.doanKiemTra.find(x => x.id === id);
        const sobc = document.getElementById('m5-ws-dt-sobc').value.trim();
        const filebc = document.getElementById('m5-ws-dt-filebc').value;

        let taiLieuKemTheo = [];
        for (let dm of t.dauMucCongViec) {
            let fileVal = document.getElementById(`m5-ws-dt-dm-${dm.id}`).value;
            if (fileVal) {
                taiLieuKemTheo.push({
                    dauMucId: dm.id,
                    tenTaiLieu: fileVal,
                    file: fileVal
                });
            }
        }

        t.baoCaoKiemTra = {
            soBaoCao: sobc,
            ngayNop: new Date().toISOString().split('T')[0],
            fileBaoCao: filebc,
            taiLieuKemTheo: taiLieuKemTheo,
            trangThaiNop: 'Nháp'
        };

        alert('Đã lưu nháp văn bản báo cáo và các phụ lục đính kèm thành công!');
    };

    // DTKT: Nộp báo cáo chính thức
    window.saveWorkspaceReportOfficial = function () {
        const id = window.m5ActiveTeamIdForWorkspace;
        let t = mockData.doanKiemTra.find(x => x.id === id);
        const sobc = document.getElementById('m5-ws-dt-sobc').value.trim();
        const filebc = document.getElementById('m5-ws-dt-filebc').value;

        if (!sobc || !filebc) {
            alert('Vui lòng điền số hiệu báo cáo tổng hợp và đính kèm file báo cáo chính!');
            return;
        }

        let taiLieuKemTheo = [];
        for (let dm of t.dauMucCongViec) {
            let fileVal = document.getElementById(`m5-ws-dt-dm-${dm.id}`).value;
            if (!fileVal) {
                alert(`Vui lòng đính kèm file số liệu/phụ lục cho đầu mục: ${dm.tenCongViec}`);
                return;
            }
            taiLieuKemTheo.push({
                dauMucId: dm.id,
                tenTaiLieu: fileVal,
                file: fileVal
            });
        }

        t.baoCaoKiemTra = {
            soBaoCao: sobc,
            ngayNop: new Date().toISOString().split('T')[0],
            fileBaoCao: filebc,
            taiLieuKemTheo: taiLieuKemTheo,
            trangThaiNop: 'Chính thức'
        };

        alert('Nộp báo cáo và đầy đủ tài liệu đầu mục chính thức thành công!');
        openM5DoanKiemTraForm(id);
    };

    // Section 2 CQCT: Gửi yêu cầu phối hợp cử người
    window.saveWorkspaceSection2 = function () {
        const id = window.m5ActiveTeamIdForWorkspace;
        let t = mockData.doanKiemTra.find(x => x.id === id);

        const phoiHopMenu = document.getElementById('m5-dropdown-menu-phoiHop');
        const coQuanPhoiHop = phoiHopMenu ? Array.from(phoiHopMenu.querySelectorAll('.col-coquanphoihop-checkbox:checked')).map(cb => cb.value) : [];
        const fileCongVan = document.getElementById('m5-ws-fileCongVan').value;

        if (coQuanPhoiHop.length === 0 || !fileCongVan) {
            alert('Vui lòng chọn ít nhất một đơn vị phối hợp và tải lên công văn phối hợp!');
            return;
        }

        t.coQuanPhoiHop = coQuanPhoiHop;
        t.fileCongVanPhoiHop = fileCongVan;

        if (window.sendCoordinationNotifications) {
            window.sendCoordinationNotifications(t);
        }

        alert('Đã phát hành công văn phối hợp cử cán bộ liên ngành đến các đơn vị phối hợp thành công!');
        openM5DoanKiemTraForm(id);
    };

    // Section 2 ĐVPH: Cập nhật field grid nhân sự
    window.updateWorkspaceNominationField = function (idx, field, value) {
        if (!window.m5FormNominationsList[idx]) return;
        window.m5FormNominationsList[idx][field] = value.trim();
    };

    window.updateWorkspaceNominationFiles = function (fileName) {
        window.m5FormNominationsList.forEach(n => {
            n.fileCu = fileName;
        });
    };

    window.addWorkspaceNominationRow = function () {
        window.m5FormNominationsList.push({
            id: 'TEMP_' + Math.floor(Math.random() * 1000),
            hoTen: '',
            chucVu: '',
            soDienThoai: '',
            email: '',
            fileCu: document.getElementById('m5-ws-fileCuCuaMinh').value || ''
        });
        refreshWorkspaceNominationsGrid();
    };

    window.deleteWorkspaceNominationRow = function (idx) {
        window.m5FormNominationsList.splice(idx, 1);
        if (window.m5FormNominationsList.length === 0) {
            window.m5FormNominationsList.push({ id: 'TEMP_0', hoTen: '', chucVu: '', soDienThoai: '', email: '', fileCu: '' });
        }
        refreshWorkspaceNominationsGrid();
    };

    function refreshWorkspaceNominationsGrid() {
        const tbody = document.querySelector('#section-cong-van tbody');
        if (!tbody) return;

        let rowsHtml = window.m5FormNominationsList.map((cn, idx) => `
            <tr id="m5-ws-nomination-row-${idx}">
                <td>
                    <input type="text" class="form-control" style="font-size:0.85rem; height:32px;" value="${cn.hoTen}" placeholder="Họ và tên..." onchange="updateWorkspaceNominationField(${idx}, 'hoTen', this.value)">
                </td>
                <td>
                    <input type="text" class="form-control" style="font-size:0.85rem; height:32px;" value="${cn.chucVu}" placeholder="Chức vụ..." onchange="updateWorkspaceNominationField(${idx}, 'chucVu', this.value)">
                </td>
                <td>
                    <input type="text" class="form-control" style="font-size:0.85rem; height:32px;" value="${cn.soDienThoai}" placeholder="Số điện thoại..." onchange="updateWorkspaceNominationField(${idx}, 'soDienThoai', this.value)">
                </td>
                <td>
                    <input type="email" class="form-control" style="font-size:0.85rem; height:32px;" value="${cn.email}" placeholder="Email..." onchange="updateWorkspaceNominationField(${idx}, 'email', this.value)">
                </td>
                <td>
                    <button class="icon-btn" style="color:var(--status-danger);" onclick="deleteWorkspaceNominationRow(${idx})"><i class="fa-solid fa-user-minus"></i></button>
                </td>
            </tr>
        `).join('');
        tbody.innerHTML = rowsHtml;
    }

    window.saveWorkspaceNominations = function () {
        const id = window.m5ActiveTeamIdForWorkspace;
        const fileCu = document.getElementById('m5-ws-fileCuCuaMinh').value;

        if (!fileCu) {
            alert('Vui lòng đính kèm công văn cử người của cơ quan bạn!');
            return;
        }

        // Validate inline grid
        for (let n of window.m5FormNominationsList) {
            if (!n.hoTen || !n.chucVu || !n.soDienThoai || !n.email) {
                alert('Vui lòng điền đầy đủ thông tin Họ tên, Chức vụ, SĐT và Email của toàn bộ nhân sự cử!');
                return;
            }
        }

        // Clear old nominations from this agency for this team
        mockData.cuNguoiLienNganh = mockData.cuNguoiLienNganh.filter(x => !(x.doanKiemTraId === id && x.donViCu === mockData.currentUser.agency));

        // Save new nominations
        window.m5FormNominationsList.forEach(n => {
            const newNomination = {
                id: 'CN' + String(mockData.cuNguoiLienNganh.length + 1).padStart(2, '0'),
                doanKiemTraId: id,
                donViCu: mockData.currentUser.agency,
                hoTen: n.hoTen,
                chucVu: n.chucVu,
                soDienThoai: n.soDienThoai,
                email: n.email,
                fileCu: fileCu
            };
            mockData.cuNguoiLienNganh.push(newNomination);
        });

        alert('Xác nhận cử người và đính kèm công văn thành công! Dữ liệu đã chuyển sang Section 3 của Cơ quan chủ trì.');
        openM5DoanKiemTraForm(id);
    };

    // Section 3: Kế thừa danh sách cử liên ngành
    // Section 3: Kế thừa danh sách cử liên ngành bằng Modal chọn
    window.inheritNominationsToWorkspace = function () {
        const id = window.m5ActiveTeamIdForWorkspace;
        const nominations = mockData.cuNguoiLienNganh.filter(x => x.doanKiemTraId === id);

        if (nominations.length === 0) {
            alert('Chưa có đơn vị phối hợp nào gửi nhân sự cử trên hệ thống.');
            return;
        }

        // Render selection list with checkboxes
        let listRowsHtml = nominations.map((n, idx) => {
            const alreadyInList = window.m5FormMembersList.some(x => x.hoTen === n.hoTen);
            const checked = alreadyInList ? '' : 'checked';
            const disabled = alreadyInList ? 'disabled' : '';
            const statusLabel = alreadyInList ? '<span class="badge-status badge-secondary" style="font-size:0.75rem;">Đã có trong đoàn</span>' : '';
            return `
            <tr>
                <td style="text-align:center; width:45px;">
                    <input type="checkbox" name="m5-inherit-cb" value="${idx}" ${checked} ${disabled} style="cursor:pointer; width:16px; height:16px;">
                </td>
                <td><strong style="color:var(--text-main); font-size:0.9rem;">${n.hoTen}</strong> ${statusLabel}</td>
                <td>${n.chucVu}</td>
                <td><span style="font-weight:600; color:var(--primary); font-size:0.85rem;">${n.donViCu}</span></td>
                <td>
                    <div style="font-size:0.82rem; color:var(--text-main); display:flex; flex-direction:column; gap:2px; white-space:nowrap;">
                        <span><i class="fa-solid fa-phone" style="width:14px; color:#64748b;"></i> ${n.soDienThoai}</span>
                        <span><i class="fa-regular fa-envelope" style="width:14px; color:#64748b;"></i> ${n.email}</span>
                    </div>
                </td>
            </tr>
            `;
        }).join('');

        const modalHTML = `
        <div id="m5-inherit-members-modal" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); z-index: 10000; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(4px);">
            <div class="glass-card" style="width: 780px; background: white; padding: 24px; box-shadow: 0 10px 25px rgba(0,0,0,0.2); border-radius: 8px; max-height: 85vh; overflow-y:auto;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">
                    <h3 style="font-size: 1.15rem; font-weight: 700; color: var(--primary); margin:0;"><i class="fa-solid fa-cloud-download"></i> Chọn nhân sự kế thừa từ danh sách các đơn vị đã cử</h3>
                    <button class="icon-btn" onclick="document.getElementById('m5-inherit-members-modal').remove()" style="font-size: 1.5rem;">&times;</button>
                </div>
                <div class="table-container" style="max-height: 400px; overflow-y:auto;">
                    <table class="data-table" style="font-size: 0.85rem;">
                        <thead>
                            <tr>
                                <th style="width: 45px; text-align:center;">
                                    <input type="checkbox" id="m5-inherit-select-all" checked onchange="toggleSelectAllInheritCb(this)" style="cursor:pointer; width:16px; height:16px;">
                                </th>
                                <th>Họ & tên</th>
                                <th>Chức vụ</th>
                                <th>Đơn vị cử</th>
                                <th>Liên hệ</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${listRowsHtml}
                        </tbody>
                    </table>
                </div>
                <div style="display: flex; justify-content: flex-end; gap: 12px; margin-top: 24px; border-top: 1px solid var(--border-color); padding-top: 16px;">
                    <button class="btn btn-secondary" onclick="document.getElementById('m5-inherit-members-modal').remove()">Hủy</button>
                    <button class="btn btn-primary" onclick="submitInheritMembersFromModal()">Xác nhận nạp nhân sự</button>
                </div>
            </div>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);

        // Save nominations temporarily for reading during confirm
        window.m5FormTempNominations = nominations;
    };

    window.toggleSelectAllInheritCb = function (selectAllEl) {
        const checkboxes = document.querySelectorAll('input[name="m5-inherit-cb"]:not([disabled])');
        checkboxes.forEach(cb => {
            cb.checked = selectAllEl.checked;
        });
    };

    window.submitInheritMembersFromModal = function () {
        const checkedBoxes = document.querySelectorAll('input[name="m5-inherit-cb"]:checked');
        if (checkedBoxes.length === 0) {
            alert('Vui lòng chọn ít nhất một nhân sự để nạp vào đoàn!');
            return;
        }

        let count = 0;
        checkedBoxes.forEach(cb => {
            const idx = parseInt(cb.value);
            const n = window.m5FormTempNominations[idx];
            if (n && !window.m5FormMembersList.some(x => x.hoTen === n.hoTen)) {
                window.m5FormMembersList.push({
                    hoTen: n.hoTen,
                    chucVu: n.chucVu,
                    donVi: n.donViCu,
                    vaiTro: 'Thành viên',
                    soDienThoai: n.soDienThoai || '',
                    email: n.email || ''
                });
                count++;
            }
        });

        alert(`Đã nạp thành công ${count} nhân sự vào danh sách đoàn.`);
        document.getElementById('m5-inherit-members-modal').remove();
        refreshWorkspaceMembersTable();
    };

    // Thêm ngoài bằng Form Modal nhập liệu
    window.addMemberToWorkspaceForm = function () {
        const modalHTML = `
        <div id="m5-add-member-modal" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); z-index: 10000; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(4px);">
            <div class="glass-card" style="width: 500px; background: white; padding: 24px; box-shadow: 0 10px 25px rgba(0,0,0,0.2); border-radius: 8px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">
                    <h3 style="font-size: 1.15rem; font-weight: 700; color: var(--primary); margin:0;"><i class="fa-solid fa-user-plus"></i> Thêm thành viên mới (Ngoài danh sách)</h3>
                    <button class="icon-btn" onclick="document.getElementById('m5-add-member-modal').remove()" style="font-size: 1.5rem;">&times;</button>
                </div>
                <div style="display: flex; flex-direction: column; gap: 16px;">
                    <div class="form-group">
                        <label class="form-label">Họ và Tên <span style="color:red">*</span></label>
                        <input type="text" id="m5-add-mem-name" class="form-control" placeholder="Nhập họ tên...">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Chức vụ <span style="color:red">*</span></label>
                        <input type="text" id="m5-add-mem-chucVu" class="form-control" placeholder="Nhập chức vụ...">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Đơn vị công tác <span style="color:red">*</span></label>
                        <input type="text" id="m5-add-mem-donVi" class="form-control" placeholder="Nhập đơn vị...">
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                        <div class="form-group">
                            <label class="form-label">Số điện thoại</label>
                            <input type="text" id="m5-add-mem-phone" class="form-control" placeholder="Nhập SĐT...">
                        </div>
                        <div class="form-group">
                            <label class="form-label">E-mail</label>
                            <input type="email" id="m5-add-mem-email" class="form-control" placeholder="Nhập email...">
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Vai trò trong Đoàn <span style="color:red">*</span></label>
                        <select id="m5-add-mem-vaiTro" class="form-control">
                            <option value="Thành viên">Thành viên</option>
                            <option value="Trưởng đoàn">Trưởng đoàn</option>
                            <option value="Phó Trưởng đoàn">Phó Trưởng đoàn</option>
                        </select>
                    </div>
                </div>
                <div style="display: flex; justify-content: flex-end; gap: 12px; margin-top: 24px; border-top: 1px solid var(--border-color); padding-top: 16px;">
                    <button class="btn btn-secondary" onclick="document.getElementById('m5-add-member-modal').remove()">Hủy</button>
                    <button class="btn btn-primary" onclick="submitAddMemberFromModal()">Xác nhận thêm</button>
                </div>
            </div>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    };

    window.submitAddMemberFromModal = function () {
        const name = document.getElementById('m5-add-mem-name').value.trim();
        const chucVu = document.getElementById('m5-add-mem-chucVu').value.trim();
        const donVi = document.getElementById('m5-add-mem-donVi').value.trim();
        const phone = document.getElementById('m5-add-mem-phone').value.trim();
        const email = document.getElementById('m5-add-mem-email').value.trim();
        const vaiTro = document.getElementById('m5-add-mem-vaiTro').value;

        if (!name || !chucVu || !donVi || !vaiTro) {
            alert('Vui lòng nhập đầy đủ các thông tin bắt buộc (*)!');
            return;
        }

        window.m5FormMembersList.push({
            hoTen: name,
            chucVu: chucVu,
            donVi: donVi,
            soDienThoai: phone,
            email: email,
            vaiTro: vaiTro
        });

        document.getElementById('m5-add-member-modal').remove();
        refreshWorkspaceMembersTable();
    };

    window.deleteWorkspaceMember = function (idx) {
        window.m5FormMembersList.splice(idx, 1);
        refreshWorkspaceMembersTable();
    };

    window.updateWorkspaceMemberRole = function (idx, role) {
        if (window.m5FormMembersList[idx]) {
            window.m5FormMembersList[idx].vaiTro = role;
        }
    };

    function refreshWorkspaceMembersTable() {
        const tbody = document.getElementById('m5-ws-members-tbody');
        if (!tbody) return;
        const id = window.m5ActiveTeamIdForWorkspace;

        let rowsHtml = window.m5FormMembersList.map((m, idx) => {
            const phone = m.soDienThoai || (mockData.cuNguoiLienNganh.find(x => x.hoTen === m.hoTen && x.doanKiemTraId === id) || {}).soDienThoai || (mockData.cuNguoiLienNganh.find(x => x.hoTen === m.hoTen) || {}).soDienThoai || '';
            const email = m.email || (mockData.cuNguoiLienNganh.find(x => x.hoTen === m.hoTen && x.doanKiemTraId === id) || {}).email || (mockData.cuNguoiLienNganh.find(x => x.hoTen === m.hoTen) || {}).email || '';

            let contactText = '';
            if (phone || email) {
                contactText = `<div style="font-size:0.85rem; color:var(--text-main); display:flex; flex-direction:column; gap:2px;">
                    ${phone ? `<span><i class="fa-solid fa-phone" style="width:14px; color:#64748b; margin-right:4px;"></i>${phone}</span>` : ''}
                    ${email ? `<span><i class="fa-regular fa-envelope" style="width:14px; color:#64748b; margin-right:4px;"></i>${email}</span>` : ''}
                </div>`;
            } else if (m.lienHeText) {
                contactText = `<span style="font-size:0.85rem; color:var(--text-main);">${m.lienHeText}</span>`;
            } else {
                contactText = '<span style="color:var(--text-muted); font-style:italic;">N/A</span>';
            }
            return `
            <tr id="m5-ws-member-row-${idx}">
                <td>${idx + 1}</td>
                <td><strong>${m.hoTen}</strong></td>
                <td>${m.chucVu}</td>
                <td><span style="font-size:0.85rem; font-weight:600; color:var(--primary);">${m.donVi}</span></td>
                <td style="white-space:nowrap;">${contactText}</td>
                <td>
                    <select class="form-control" style="font-size:0.85rem; height:32px; padding:2px 6px;" onchange="updateWorkspaceMemberRole(${idx}, this.value)">
                        <option value="Thành viên" ${m.vaiTro === 'Thành viên' ? 'selected' : ''}>Thành viên</option>
                        <option value="Trưởng đoàn" ${m.vaiTro === 'Trưởng đoàn' ? 'selected' : ''}>Trưởng đoàn</option>
                        <option value="Phó Trưởng đoàn" ${m.vaiTro === 'Phó Trưởng đoàn' ? 'selected' : ''}>Phó Trưởng đoàn</option>
                    </select>
                </td>
                <td>
                    <div style="display: flex; gap: 8px; justify-content: center; align-items: center;">
                        <button class="icon-btn" style="color:#f59e0b;" onclick="addMemberToWorkspaceForm(${idx})" title="Sửa"><i class="fa-regular fa-pen-to-square"></i></button>
                        <button class="icon-btn" style="color:var(--status-danger);" onclick="deleteWorkspaceMember(${idx})" title="Xóa"><i class="fa-regular fa-trash-can"></i></button>
                    </div>
                </td>
            </tr>
            `;
        }).join('');

        tbody.innerHTML = rowsHtml || '<tr><td colspan="7" style="text-align:center; color:var(--text-muted); font-style:italic;">Chưa có thành viên nào. Bấm "Lấy từ danh sách đề cử" hoặc "Thêm ngoài".</td></tr>';
    }

    // Lưu và kích hoạt Đoàn tổng, chuyển giai đoạn
    window.saveWorkspaceSection3 = function () {
        const id = window.m5ActiveTeamIdForWorkspace;
        let t = mockData.doanKiemTra.find(x => x.id === id);

        const tenDoan = document.getElementById('m5-ws-tenDoan').value.trim();
        const ngayTu = document.getElementById('m5-ws-ngayTu').value;
        const ngayDen = document.getElementById('m5-ws-ngayDen').value;
        const coQuanChuTri = document.getElementById('m5-ws-coQuanChuTri').value;
        const fileQuyetDinh = document.getElementById('m5-ws-fileQuyetDinh').value;

        if (!tenDoan || !ngayTu || !ngayDen || !coQuanChuTri || !fileQuyetDinh) {
            alert('Vui lòng điền tên đoàn, ngày kiểm tra, cơ quan chủ trì và tải lên Quyết định thành lập đoàn để hoàn thành!');
            return;
        }

        if (window.m5FormMembersList.length === 0) {
            alert('Đoàn kiểm tra phải có ít nhất một thành viên chính thức!');
            return;
        }

        t.tenDoan = tenDoan;
        t.ngayKiemTraTu = ngayTu;
        t.ngayKiemTraDen = ngayDen;
        t.coQuanChuTri = coQuanChuTri;
        t.fileQuyetDinh = fileQuyetDinh;
        t.danhSachThanhVien = [...window.m5FormMembersList];

        alert('Quyết định Thành lập Đoàn kiểm tra chính thức đã được ban hành và cập nhật thành công!');
        window.switchModule5Tab('doanKiemTra');
    };

    // --- MODAL TO INITIATE NEW INSPECTION ROUND (ĐỢT KIỂM TRA) ---
    // User can select an existing Đoàn kiểm tra and select a subset of members!
    window.openM5CreateModal = function () {
        const newId = 'DKT' + String(mockData.dotKiemTra.length + 1).padStart(2, '0');
        const newRound = {
            id: newId,
            tenDot: '', // Empty initially
            trangThai: 1, // 1: Tiến hành kiểm tra thực tế
            coQuanChuTri: mockData.currentUser.agency,
            doiTuongKiemTra: '',
            doanKiemTraId: '',
            tenDoan: '',
            danhSachThanhVien: [],
            cacDotNho: [],
            ngayKetThucDot: '',
            ngayGuiDuThao: '',
            fileDuThaoKetLuan: '',
            ngayDoiTuongPhanHoi: '',
            noiDungPhanHoi: '',
            fileYkien: '',
            ngayBanHanhKetLuanChinhThuc: '',
            fileKetLuan: '',
            danhSachCongViecKetLuan: [],
            ngayGuiThongBaoKetQua: '',
            fileThongBaoKetQua: '',
            currentStepUI: 0 // force open Step 0
        };

        mockData.dotKiemTra.push(newRound);
        openM5Form(newId);
    };

    window.closeM5Form = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (d && !d.ngayKiemTraTu) {
            mockData.dotKiemTra = mockData.dotKiemTra.filter(x => x.id !== id);
        }
        renderModule5View();
    };

    window.onM5SelectDoanKiemTra = function (id, teamId) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (!d) return;

        let team = mockData.doanKiemTra.find(x => x.id === teamId);
        d.doanKiemTraId = teamId;
        d.tenDoan = team ? team.tenDoan : '';
        d.doiTuongKiemTra = team ? (Array.isArray(team.doiTuongKiemTra) ? team.doiTuongKiemTra.join(', ') : team.doiTuongKiemTra) : '';
        d.danhSachThanhVien = team ? (team.danhSachThanhVien ? [...team.danhSachThanhVien] : []) : [];

        openM5Form(id);
    };

    // --- PRE-ROUND: COORDINATION DISPATCH SENDING ---
    window.openSendCongVanPhoiHop = function (teamId) {
        let file = prompt('Nhập số hiệu / tên file Công văn phối hợp cử người (.pdf):', 'cv_phoi_hop_cu_nguoi_' + teamId.toLowerCase() + '.pdf');
        if (file && file.trim()) {
            let t = mockData.doanKiemTra.find(x => x.id === teamId);
            t.fileCongVanPhoiHop = file.trim();
            alert('Đã gửi công văn phối hợp cử người thành công!');
            renderModule5View();
        }
    };

    // --- PRE-ROUND: MEMBER NOMINATION MODAL ---
    window.openM5CuNhanSuModal = function (teamId) {
        let modalHTML = /* html */`
        <div id="m5-cunhansu-modal" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); z-index: 9999; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(4px);">
            <div class="glass-card" style="width: 600px; background: white; padding: 24px; box-shadow: 0 10px 25px rgba(0,0,0,0.2);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">
                    <h3 style="font-size: 1.2rem; font-weight: 700; color: var(--primary);"><i class="fa-solid fa-user-plus"></i> Cử nhân sự tham gia Đoàn kiểm tra</h3>
                    <button class="icon-btn" onclick="document.getElementById('m5-cunhansu-modal').remove()" style="font-size: 1.5rem;">&times;</button>
                </div>
                <input type="hidden" id="m5-cu-teamId" value="${teamId}">
                <div style="display: flex; flex-direction: column; gap: 16px;">
                    <div class="form-group">
                        <label class="form-label">Họ và Tên cán bộ được cử <span style="color:red">*</span></label>
                        <input type="text" id="m5-cu-hoTen" class="form-control" placeholder="Nhập họ và tên...">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Chức vụ <span style="color:red">*</span></label>
                        <input type="text" id="m5-cu-chucVu" class="form-control" placeholder="Nhập chức vụ...">
                    </div>
                    <div class="form-group" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                        <div>
                            <label class="form-label">Số điện thoại di động <span style="color:red">*</span></label>
                            <input type="text" id="m5-cu-phone" class="form-control" placeholder="Nhập số điện thoại...">
                        </div>
                        <div>
                            <label class="form-label">E-mail <span style="color:red">*</span></label>
                            <input type="email" id="m5-cu-email" class="form-control" placeholder="Nhập email...">
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Đính kèm công văn cử người (.pdf) <span style="color:red">*</span></label>
                        <div style="display: flex; gap: 8px;">
                            <input type="text" id="m5-cu-file" class="form-control" readonly placeholder="Tải lên công văn cử người...">
                            <button class="btn btn-secondary" onclick="document.getElementById('m5-cu-file').value = 'cv_cu_can_bo_' + Math.floor(Math.random()*1000) + '.pdf'"><i class="fa-solid fa-upload"></i> Upload</button>
                        </div>
                    </div>
                </div>
                <div style="display: flex; justify-content: flex-end; gap: 12px; margin-top: 24px; border-top: 1px solid var(--border-color); padding-top: 16px;">
                    <button class="btn btn-secondary" onclick="document.getElementById('m5-cunhansu-modal').remove()">Hủy</button>
                    <button class="btn btn-primary" onclick="saveCuNhanSu()">Gửi nhân sự cử</button>
                </div>
            </div>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    };

    window.saveCuNhanSu = function () {
        const teamId = document.getElementById('m5-cu-teamId').value;
        const hoTen = document.getElementById('m5-cu-hoTen').value.trim();
        const chucVu = document.getElementById('m5-cu-chucVu').value.trim();
        const phone = document.getElementById('m5-cu-phone').value.trim();
        const email = document.getElementById('m5-cu-email').value.trim();
        const fileCu = document.getElementById('m5-cu-file').value;

        if (!hoTen || !chucVu || !phone || !email || !fileCu) {
            alert('Vui lòng điền đầy đủ các thông tin cử nhân sự!');
            return;
        }

        const newNomination = {
            id: 'CN' + String(mockData.cuNguoiLienNganh.length + 1).padStart(2, '0'),
            doanKiemTraId: teamId,
            donViCu: mockData.currentUser.agency,
            hoTen: hoTen,
            chucVu: chucVu,
            soDienThoai: phone,
            email: email,
            fileCu: fileCu
        };

        mockData.cuNguoiLienNganh.push(newNomination);
        document.getElementById('m5-cunhansu-modal').remove();
        alert('Cử nhân sự phối hợp thành công! Cán bộ đã được nạp vào nguồn nhân sự của Đoàn.');
        renderModule5View();
    };

    // --- PRE-ROUND: DRAFT NOTICE & OUTLINE FORM ---
    window.openDraftNoticeForm = function (teamId) {
        document.getElementById('m5-list-view').style.display = 'none';
        const formView = document.getElementById('m5-form-view');
        formView.style.display = 'block';

        let t = mockData.doanKiemTra.find(x => x.id === teamId);
        window.m5ActiveTeamIdForNotice = teamId;
        window.m5FormDauMucsList = t.dauMucCongViec ? [...t.dauMucCongViec] : [];

        refreshNoticeFormUI();
    };

    function refreshNoticeFormUI() {
        const teamId = window.m5ActiveTeamIdForNotice;
        let t = mockData.doanKiemTra.find(x => x.id === teamId);
        const formView = document.getElementById('m5-form-view');

        let dauMucsHtml = window.m5FormDauMucsList.map((dm, index) => `
            <div style="display:flex; justify-content:space-between; align-items:center; background:#f8fafc; padding:8px 12px; border:1px solid var(--border-color); border-radius:6px; margin-bottom:8px;">
                <span style="font-size:0.9rem; font-weight:500;">${index + 1}. ${dm.tenCongViec}</span>
                <button class="icon-btn" style="color:var(--status-danger);" onclick="deleteNoticeFormDauMuc('${index}')"><i class="fa-solid fa-trash"></i></button>
            </div>
        `).join('');

        formView.innerHTML = /* html */`
            <div class="glass-card" style="margin-bottom: 24px;">
                <div class="card-header" style="justify-content: flex-start; gap: 16px;">
                    <button class="icon-btn" onclick="renderModule5View()"><i class="fa-solid fa-arrow-left"></i></button>
                    <div class="card-title">Soạn Thông báo & Đề cương hoạt động kiểm tra</div>
                </div>
                <div style="padding: 24px;">
                    <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 24px;">
                        <!-- Cột trái: File & Thời gian -->
                        <div style="display: flex; flex-direction: column; gap: 16px;">
                            <div class="form-group">
                                <label class="form-label">Công văn thông báo hoạt động kiểm tra (.pdf) <span style="color:red">*</span></label>
                                <div style="display:flex; gap:8px;">
                                    <input type="text" id="m5-tb-fileThongBao" class="form-control" placeholder="Tải lên file thông báo..." value="${t.fileThongBao || ''}" readonly>
                                    <button class="btn btn-secondary" onclick="document.getElementById('m5-tb-fileThongBao').value = 'tb_hoat_dong_kiem_tra_' + '${teamId}'.toLowerCase() + '.pdf'"><i class="fa-solid fa-upload"></i> Upload</button>
                                </div>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Đề cương hướng dẫn báo cáo (eform/pdf) <span style="color:red">*</span></label>
                                <div style="display:flex; gap:8px;">
                                    <input type="text" id="m5-tb-fileDeCuong" class="form-control" placeholder="Tải lên đề cương hướng dẫn..." value="${t.fileDeCuong || ''}" readonly>
                                    <button class="btn btn-secondary" onclick="document.getElementById('m5-tb-fileDeCuong').value = 'de_cuong_bao_cao_' + '${teamId}'.toLowerCase() + '.docx'"><i class="fa-solid fa-upload"></i> Upload</button>
                                </div>
                            </div>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                                <div class="form-group">
                                    <label class="form-label">Thời gian chốt số liệu - Từ ngày <span style="color:red">*</span></label>
                                    <input type="date" id="m5-tb-chotTu" class="form-control" value="${t.thoiGianChotTu || ''}">
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Đến ngày <span style="color:red">*</span></label>
                                    <input type="date" id="m5-tb-chotDen" class="form-control" value="${t.thoiGianChotDen || ''}">
                                </div>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Thời hạn nộp báo cáo của đối tượng kiểm tra <span style="color:red">*</span></label>
                                <input type="date" id="m5-tb-hanNop" class="form-control" value="${t.hanNopBaoCao || ''}">
                            </div>
                        </div>

                        <!-- Cột phải: Các đầu mục công việc -->
                        <div style="border-left: 1px solid var(--border-color); padding-left: 24px;">
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                                <h5 style="margin:0; font-size:1rem; font-weight:700; color:var(--primary);"><i class="fa-solid fa-list-check"></i> Đầu mục công việc cần báo cáo</h5>
                                <button class="btn btn-primary" style="padding:4px 8px; font-size:0.75rem;" onclick="addNoticeFormDauMuc()"><i class="fa-solid fa-plus"></i> Thêm đầu mục</button>
                            </div>
                            <div style="max-height: 300px; overflow-y:auto; padding-right:4px; margin-bottom:16px;">
                                ${dauMucsHtml || '<div style="color:var(--text-muted); font-style:italic; font-size:0.9rem; text-align:center; padding:20px;">Chưa có đầu mục nào. Vui lòng bấm Thêm đầu mục.</div>'}
                            </div>
                        </div>
                    </div>

                    <div style="display: flex; justify-content: flex-end; gap: 12px; margin-top: 32px; border-top: 1px solid var(--border-color); padding-top: 16px;">
                        <button class="btn btn-secondary" onclick="renderModule5View()">Hủy</button>
                        <button class="btn btn-primary" onclick="saveNoticeForm('${teamId}')"><i class="fa-solid fa-circle-check"></i> Gửi thông báo đến Đối tượng kiểm tra</button>
                    </div>
                </div>
            </div>
        `;
    }

    window.addNoticeFormDauMuc = function () {
        let name = prompt('Nhập nội dung đầu mục công việc cần báo cáo:');
        if (name && name.trim()) {
            const newId = 'DM' + String(window.m5FormDauMucsList.length + 1).padStart(2, '0');
            window.m5FormDauMucsList.push({ id: newId, tenCongViec: name.trim() });
            refreshNoticeFormUI();
        }
    };

    window.deleteNoticeFormDauMuc = function (idx) {
        window.m5FormDauMucsList.splice(idx, 1);
        refreshNoticeFormUI();
    };

    window.saveNoticeForm = function (teamId) {
        let t = mockData.doanKiemTra.find(x => x.id === teamId);
        const fileThongBao = document.getElementById('m5-tb-fileThongBao').value;
        const fileDeCuong = document.getElementById('m5-tb-fileDeCuong').value;
        const chotTu = document.getElementById('m5-tb-chotTu').value;
        const chotDen = document.getElementById('m5-tb-chotDen').value;
        const hanNop = document.getElementById('m5-tb-hanNop').value;

        if (!fileThongBao || !fileDeCuong || !chotTu || !chotDen || !hanNop || window.m5FormDauMucsList.length === 0) {
            alert('Vui lòng nhập đầy đủ thông tin thời gian, đính kèm file thông báo/đề cương và thêm ít nhất một đầu mục công việc!');
            return;
        }

        t.fileThongBao = fileThongBao;
        t.fileDeCuong = fileDeCuong;
        t.thoiGianChotTu = chotTu;
        t.thoiGianChotDen = chotDen;
        t.hanNopBaoCao = hanNop;
        t.dauMucCongViec = [...window.m5FormDauMucsList];

        alert('Đã ban hành thông báo và đề cương hoạt động kiểm tra thành công!');
        renderModule5View();
    };

    // --- PRE-ROUND: SUBMIT PREPARATION REPORT BY TARGET ENTITY ---
    window.openNopBaoCaoTeamModal = function (teamId) {
        let t = mockData.doanKiemTra.find(x => x.id === teamId);
        if (!t) return;

        let modalHTML = /* html */`
        <div id="m5-nopbcteam-modal" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); z-index: 9999; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(4px);">
            <div class="glass-card" style="width: 650px; background: white; padding: 24px; box-shadow: 0 10px 25px rgba(0,0,0,0.2); max-height:90vh; overflow-y:auto;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">
                    <h3 style="font-size: 1.15rem; font-weight: 700; color: var(--primary);"><i class="fa-solid fa-file-arrow-up"></i> Nộp Báo cáo & Tài liệu kèm theo</h3>
                    <button class="icon-btn" onclick="document.getElementById('m5-nopbcteam-modal').remove()" style="font-size: 1.5rem;">&times;</button>
                </div>
                <div style="display: flex; flex-direction: column; gap: 16px;">
                    <div class="form-group">
                        <label class="form-label">Số hiệu văn bản báo cáo <span style="color:red">*</span></label>
                        <input type="text" id="m5-nopteam-sobc" class="form-control" placeholder="VD: 150/BC-UBND">
                    </div>
                    <div class="form-group">
                        <label class="form-label">File Báo cáo tổng hợp (.pdf) <span style="color:red">*</span></label>
                        <div style="display:flex; gap:8px;">
                            <input type="text" id="m5-nopteam-filebc" class="form-control" readonly placeholder="Chọn file báo cáo...">
                            <button class="btn btn-secondary" onclick="document.getElementById('m5-nopteam-filebc').value = 'bao_cao_chinh_thuc_' + '${teamId}'.toLowerCase() + '.pdf'"><i class="fa-solid fa-upload"></i> Upload</button>
                        </div>
                    </div>

                    <div style="background:rgba(0,0,0,0.01); border:1px solid var(--border-color); padding:16px; border-radius:8px;">
                        <h5 style="margin:0 0 12px 0; font-size:0.9rem; font-weight:700; color:var(--text-main);">Tài liệu, số liệu đính kèm theo đầu mục công việc</h5>
                        ${(t.dauMucCongViec || []).map((dm, index) => `
                            <div class="form-group" style="margin-bottom:12px;">
                                <label class="form-label" style="font-size:0.8rem; font-weight:600; color:#475569;">${index + 1}. ${dm.tenCongViec} <span style="color:red">*</span></label>
                                <div style="display:flex; gap:8px;">
                                    <input type="text" id="m5-nopteam-dm-${dm.id}" class="form-control" style="font-size:0.85rem;" readonly placeholder="Đính kèm tài liệu cho đầu mục...">
                                    <button class="btn btn-secondary" style="padding: 2px 8px; font-size:0.8rem;" onclick="document.getElementById('m5-nopteam-dm-${dm.id}').value = 'phu_luc_' + '${dm.id}'.toLowerCase() + '_' + '${teamId}'.toLowerCase() + '.xlsx'"><i class="fa-solid fa-upload"></i> Đính file</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div style="display: flex; justify-content: flex-end; gap: 12px; margin-top: 24px; border-top: 1px solid var(--border-color); padding-top: 16px;">
                    <button class="btn btn-secondary" onclick="document.getElementById('m5-nopbcteam-modal').remove()">Hủy</button>
                    <button class="btn btn-primary" onclick="saveNopBaoCaoTeam('${teamId}')">Gửi báo cáo cho Đoàn kiểm tra</button>
                </div>
            </div>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    };

    window.saveNopBaoCaoTeam = function (teamId) {
        let t = mockData.doanKiemTra.find(x => x.id === teamId);
        const sobc = document.getElementById('m5-nopteam-sobc').value.trim();
        const filebc = document.getElementById('m5-nopteam-filebc').value;

        if (!sobc || !filebc) {
            alert('Vui lòng nhập số báo cáo và đính kèm file báo cáo chính!');
            return;
        }

        let taiLieuKemTheo = [];
        for (let dm of t.dauMucCongViec) {
            let fileVal = document.getElementById(`m5-nopteam-dm-${dm.id}`).value;
            if (!fileVal) {
                alert(`Vui lòng đính kèm file minh chứng cho đầu mục: ${dm.tenCongViec}`);
                return;
            }
            taiLieuKemTheo.push({
                dauMucId: dm.id,
                tenTaiLieu: fileVal,
                file: fileVal
            });
        }

        t.baoCaoKiemTra = {
            soBaoCao: sobc,
            ngayNop: new Date().toISOString().split('T')[0],
            fileBaoCao: filebc,
            taiLieuKemTheo: taiLieuKemTheo
        };

        document.getElementById('m5-nopbcteam-modal').remove();
        alert('Nộp báo cáo và phụ lục đính kèm theo đầu mục thành công!');
        renderModule5View();
    };

    // --- DETAILED VIEW / STAGE STEPPER FORM (ROUND EXECUTION) ---
    // --- DETAILED VIEW / STAGE STEPPER FORM (ROUND EXECUTION) ---
    window.openM5Form = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (!d) return;

        document.getElementById('m5-list-view').style.display = 'none';
        const formView = document.getElementById('m5-form-view');
        formView.style.display = 'block';

        if (d.currentStepUI === undefined) {
            d.currentStepUI = d.ngayKiemTraTu ? d.trangThai : 0;
        }
        const activeStep = d.currentStepUI;

        formView.innerHTML = /* html */`
            <div class="glass-card" style="margin-bottom: 24px;">
                <div class="card-header" style="justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color); padding-bottom: 16px;">
                    <div style="display:flex; align-items:center; gap: 12px;">
                        <button class="icon-btn" onclick="closeM5Form('${d.id}')"><i class="fa-solid fa-arrow-left"></i></button>
                        <div>
                            <div style="font-size:0.8rem; color:var(--text-muted); font-weight:600; text-transform:uppercase;">Kiểm tra thực địa & Ban hành Kết luận</div>
                            <div class="card-title" style="margin: 0; font-size:1.15rem; font-weight:700; color:var(--primary);">${d.tenDot}</div>
                        </div>
                    </div>
                    <div>
                        <span style="font-size:0.85rem; font-weight:600; color:var(--text-muted); margin-right:8px;">Trạng thái đợt:</span>
                        <span class="badge-status ${d.trangThai === 4 ? 'badge-success' : 'badge-warning'}" style="font-size:0.85rem; padding: 6px 12px;">
                            ${!d.ngayKiemTraTu ? '0. Thông tin chung' : (['1. Kiểm tra thực địa', '2. Dự thảo Kết luận', '3. Ban hành KL & Khắc phục', '4. Đã hoàn thành'][d.trangThai - 1] || 'Khởi tạo')}
                        </span>
                    </div>
                </div>

                <!-- Stepper (4 Stages of Round Execution) -->
                <div style="padding: 20px 24px; background: rgba(0,0,0,0.01); border-bottom: 1px solid var(--border-color);">
                    <style>
                        .stepper { display: flex; justify-content: space-between; align-items: center; position: relative; max-width: 800px; margin: 0 auto; }
                        .stepper::before { content: ''; position: absolute; top: 15px; left: 0; right: 0; height: 2px; background: var(--border-color); z-index: 1; }
                        .step { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; gap: 6px; flex: 1; cursor: pointer; }
                        .step-circle { width: 30px; height: 30px; border-radius: 50%; background: #fff; border: 2px solid var(--border-color); display: flex; align-items: center; justify-content: center; font-weight: bold; color: var(--text-muted); font-size: 0.85rem; transition: all 0.3s; }
                        .step.active .step-circle { border-color: var(--primary); color: var(--primary); box-shadow: 0 0 0 4px rgba(4, 54, 192, 0.15); }
                        .step.completed .step-circle { background: var(--primary); border-color: var(--primary); color: #fff; }
                        .step-label { font-size: 0.8rem; color: var(--text-muted); font-weight: 600; text-align: center; }
                        .step.active .step-label { color: var(--primary); }
                        .step.completed .step-label { color: var(--text-main); }
                    </style>
                    <div class="stepper">
                        <div class="step ${activeStep === 0 ? 'active' : (d.ngayKiemTraTu ? 'completed' : '')}" onclick="changeM5Step(0, '${d.id}')">
                            <div class="step-circle">${d.ngayKiemTraTu ? '<i class="fa-solid fa-check"></i>' : '0'}</div>
                            <div class="step-label">0. Thông tin chung</div>
                        </div>
                        <div class="step ${activeStep === 1 ? 'active' : (d.trangThai > 1 ? 'completed' : '')}" onclick="changeM5Step(1, '${d.id}')">
                            <div class="step-circle">${d.trangThai > 1 ? '<i class="fa-solid fa-check"></i>' : '1'}</div>
                            <div class="step-label">1. Kiểm tra thực địa</div>
                        </div>
                        <div class="step ${activeStep === 2 ? 'active' : (d.trangThai > 2 ? 'completed' : '')}" onclick="changeM5Step(2, '${d.id}')">
                            <div class="step-circle">${d.trangThai > 2 ? '<i class="fa-solid fa-check"></i>' : '2'}</div>
                            <div class="step-label">2. Dự thảo Kết luận</div>
                        </div>
                        <div class="step ${activeStep === 3 ? 'active' : (d.trangThai > 3 ? 'completed' : '')}" onclick="changeM5Step(3, '${d.id}')">
                            <div class="step-circle">${d.trangThai > 3 ? '<i class="fa-solid fa-check"></i>' : '3'}</div>
                            <div class="step-label">3. Kết luận & Khắc phục</div>
                        </div>
                    </div>
                </div>

                <!-- Step Content Container -->
                <div id="m5-step-content" style="padding: 24px;"></div>
            </div>
        `;

        renderM5StepContent(activeStep, d);
    };

    window.changeM5Step = function (step, id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (!d) return;
        d.currentStepUI = step;
        openM5Form(id);
    };

    window.saveM5Step0 = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (!d) return;

        const tenDot = document.getElementById('m5-s0-tenDot').value.trim();
        if (!tenDot) {
            alert('Vui lòng nhập Tên đợt kiểm tra!');
            return;
        }

        const doanId = document.getElementById('m5-s0-doanKiemTra').value;
        if (!doanId) {
            alert('Vui lòng chọn Đoàn kiểm tra chịu trách nhiệm!');
            return;
        }

        const tuNgay = document.getElementById('m5-s0-tu').value;
        const denNgay = document.getElementById('m5-s0-den').value;
        if (!tuNgay || !denNgay) {
            alert('Vui lòng nhập Ngày kiểm tra (Từ ngày và Đến ngày)!');
            return;
        }

        const pts = [];
        if (document.getElementById('m5-s0-pt-tructiep').checked) pts.push('Trực tiếp');
        if (document.getElementById('m5-s0-pt-tructuyen').checked) pts.push('Trực tuyến');
        if (document.getElementById('m5-s0-pt-baocao').checked) pts.push('Báo cáo');

        if (pts.length === 0) {
            alert('Vui lòng chọn ít nhất một Phương thức kiểm tra!');
            return;
        }

        const noiDung = document.getElementById('m5-s0-noidung').value.trim();
        if (!noiDung) {
            alert('Vui lòng nhập Nội dung kiểm tra!');
            return;
        }

        const selectedMembers = [];
        const memberRows = document.querySelectorAll('.m5-s0-member-row');
        memberRows.forEach(row => {
            const roleSelect = row.querySelector('.m5-s0-member-role');
            selectedMembers.push({
                hoTen: row.dataset.name,
                chucVu: row.dataset.chucvu,
                donVi: row.dataset.donvi,
                vaiTro: roleSelect ? roleSelect.value : 'Thành viên'
            });
        });

        if (selectedMembers.length === 0) {
            alert('Vui lòng cử ít nhất một thành viên cho Đoàn kiểm tra liên ngành đợt này!');
            return;
        }

        const doiTuongVal = document.getElementById('m5-s0-doiTuong').value;
        if (!doiTuongVal) {
            alert('Vui lòng chọn Đối tượng kiểm tra!');
            return;
        }

        d.tenDot = tenDot;
        d.doanKiemTraId = doanId;
        d.doiTuongKiemTra = doiTuongVal;
        d.ngayKiemTraTu = tuNgay;
        d.ngayKiemTraDen = denNgay;
        d.phuongThuc = pts;
        d.noiDungKiemTra = noiDung;
        d.danhSachThanhVien = selectedMembers;
        d.currentStepUI = 1;

        alert('Lưu thông tin chung thành công!');
        openM5Form(id);
    };

    window.updateM5MemberRole = function (id, hoTen, role) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (!d) return;
        let mem = (d.danhSachThanhVien || []).find(m => m.hoTen === hoTen);
        if (mem) {
            mem.vaiTro = role;
        }
    };

    window.removeM5Member = function (id, hoTen) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (!d) return;
        d.danhSachThanhVien = (d.danhSachThanhVien || []).filter(m => m.hoTen !== hoTen);
        openM5Form(id);
    };

    window.openM5SelectMembersModal = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (!d) return;
        let team = mockData.doanKiemTra.find(x => x.id === d.doanKiemTraId);
        if (!team) return;

        const teamMembers = team.danhSachThanhVien || [];
        const dMembers = d.danhSachThanhVien || [];

        let rowsHtml = teamMembers.map((m, idx) => {
            const isChecked = dMembers.some(dm => dm.hoTen === m.hoTen) ? 'checked' : '';
            return `
                <tr>
                    <td style="text-align:center;">
                        <input type="checkbox" class="m5-modal-member-check" 
                               data-name="${m.hoTen}" data-chucvu="${m.chucVu}" data-donvi="${m.donVi}"
                               ${isChecked}>
                    </td>
                    <td><strong>${m.hoTen}</strong></td>
                    <td>${m.chucVu}</td>
                    <td>${m.donVi}</td>
                </tr>
            `;
        }).join('');

        let modalHTML = /* html */`
        <div id="m5-select-members-modal" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); z-index: 9999; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(4px);">
            <div class="glass-card" style="width: 650px; background: white; padding: 24px; box-shadow: 0 10px 25px rgba(0,0,0,0.2); max-height:90vh; overflow-y:auto;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">
                    <h3 style="font-size: 1.15rem; font-weight: 700; color: var(--primary);"><i class="fa-solid fa-users"></i> Chọn thành viên đợt kiểm tra</h3>
                    <button class="icon-btn" onclick="document.getElementById('m5-select-members-modal').remove()" style="font-size: 1.5rem;">&times;</button>
                </div>


                <div class="table-container" style="max-height: 350px; overflow-y:auto; margin-bottom: 20px;">
                    <table class="data-table compact">
                        <thead>
                            <tr>
                                <th style="width: 50px; text-align:center;">Chọn</th>
                                <th>Họ và tên</th>
                                <th>Chức vụ</th>
                                <th>Đơn vị</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${rowsHtml || '<tr><td colspan="4" style="text-align:center; color:var(--text-muted);">Đoàn chung chưa có thành viên nào</td></tr>'}
                        </tbody>
                    </table>
                </div>

                <div style="display: flex; justify-content: flex-end; gap: 12px; border-top: 1px solid var(--border-color); padding-top: 16px;">
                    <button class="btn btn-secondary" onclick="document.getElementById('m5-select-members-modal').remove()">Hủy</button>
                    <button class="btn btn-primary" onclick="saveM5SelectedMembers('${id}')">Xác nhận</button>
                </div>
            </div>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    };

    window.saveM5SelectedMembers = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (!d) return;

        const checkedBoxes = document.querySelectorAll('.m5-modal-member-check:checked');
        const newMembers = [];
        checkedBoxes.forEach(chk => {
            const name = chk.dataset.name;
            const existing = (d.danhSachThanhVien || []).find(m => m.hoTen === name);
            newMembers.push({
                hoTen: name,
                chucVu: chk.dataset.chucvu,
                donVi: chk.dataset.donvi,
                vaiTro: existing ? existing.vaiTro : 'Thành viên'
            });
        });

        d.danhSachThanhVien = newMembers;
        document.getElementById('m5-select-members-modal').remove();
        openM5Form(id);
    };

    // --- STEP CONTENT RENDERING ---
    window.renderM5StepContent = function (step, d) {
        const container = document.getElementById('m5-step-content');
        if (!container) return;

        const user = mockData.currentUser;
        const isLead = d.coQuanChuTri === user.agency || user.level === 0;
        const isSubject = d.doiTuongKiemTra === user.agency;

        const team = mockData.doanKiemTra.find(x => x.id === d.doanKiemTraId);

        let html = '';

        if (step === 0) {
            // STEP 0: THÔNG TIN CHUNG
            const dMembers = d.danhSachThanhVien || [];

            // Phương thức
            const phuongThuc = d.phuongThuc || ['Trực tiếp'];
            const ptDirect = phuongThuc.includes('Trực tiếp') ? 'checked' : '';
            const ptOnline = phuongThuc.includes('Trực tuyến') ? 'checked' : '';
            const ptReport = phuongThuc.includes('Báo cáo') ? 'checked' : '';

            // Member list table
            let membersTableRows = dMembers.map((m, idx) => {
                const stt = idx + 1;
                return `
                    <tr class="m5-s0-member-row" data-name="${m.hoTen}" data-chucvu="${m.chucVu}" data-donvi="${m.donVi}">
                        <td style="text-align:center;">${stt}</td>
                        <td><strong>${m.hoTen}</strong></td>
                        <td>${m.chucVu}</td>
                        <td>${m.donVi}</td>
                        <td>
                            <select class="form-control m5-s0-member-role" style="padding: 4px 8px; font-size: 0.85rem;" 
                                    onchange="updateM5MemberRole('${d.id}', '${m.hoTen}', this.value)"
                                    ${isLead ? '' : 'disabled'}>
                                <option value="Trưởng đoàn" ${m.vaiTro === 'Trưởng đoàn' ? 'selected' : ''}>Trưởng đoàn</option>
                                <option value="Phó trưởng đoàn" ${m.vaiTro === 'Phó trưởng đoàn' ? 'selected' : ''}>Phó trưởng đoàn</option>
                                <option value="Thành viên" ${m.vaiTro === 'Thành viên' ? 'selected' : ''}>Thành viên</option>
                            </select>
                        </td>
                        <td style="text-align:center;">
                            ${isLead ? `
                            <button class="icon-btn" style="color: var(--status-danger);" onclick="removeM5Member('${d.id}', '${m.hoTen}')" title="Loại bỏ"><i class="fa-regular fa-trash-can"></i></button>
                            ` : `
                            <button class="icon-btn" style="color: #cbd5e1; cursor: not-allowed;" disabled title="Không thể xóa"><i class="fa-regular fa-trash-can"></i></button>
                            `}
                        </td>
                    </tr>
                `;
            }).join('');

            html = /* html */`
                <div style="display: grid; grid-template-columns: 1fr 1.2fr; gap: 24px;">
                    <!-- Trái: Thông tin chung -->
                    <div style="display: flex; flex-direction: column; gap: 16px;">
                        <h4 style="font-size:1.05rem; color:var(--primary); font-weight:700; border-bottom: 2px solid rgba(4,54,192,0.1); padding-bottom: 6px; margin-bottom: 8px;">Thông tin chung Đợt kiểm tra</h4>
                        
                        <div class="form-group">
                            <label class="form-label">Tên đợt kiểm tra <span style="color:red">*</span></label>
                            <input type="text" id="m5-s0-tenDot" class="form-control" placeholder="Ví dụ: Đợt 1 kiểm tra việc thi hành pháp luật tại..." value="${d.tenDot || ''}" ${!isLead ? 'disabled' : ''}>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Tên đoàn kiểm tra <span style="color:red">*</span></label>
                            <select id="m5-s0-doanKiemTra" class="form-control" onchange="onM5SelectDoanKiemTra('${d.id}', this.value)" ${!isLead ? 'disabled' : ''}>
                                <option value="">-- Chọn Đoàn kiểm tra --</option>
                                ${(() => {
                    const availableTeams = user.level === 0 ? mockData.doanKiemTra : mockData.doanKiemTra.filter(t => t.coQuanChuTri === user.agency);
                    return availableTeams.map(t => `<option value="${t.id}" ${d.doanKiemTraId === t.id ? 'selected' : ''}>${t.tenDoan}</option>`).join('');
                })()}
                            </select>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Đối tượng kiểm tra <span style="color:red">*</span></label>
                            <select id="m5-s0-doiTuong" class="form-control" ${!isLead ? 'disabled' : ''}>
                                <option value="">-- Chọn Đối tượng kiểm tra --</option>
                                ${(() => {
                    if (user.level === 0) {
                        // Cấp 0: Chọn tất cả các cơ quan/đơn vị có trong hệ thống (lọc trùng tên agency)
                        const allAgencies = [...new Set(mockData.users.map(u => u.agency))].filter(a => a);
                        return allAgencies.map(tgt => `<option value="${tgt}" ${d.doiTuongKiemTra === tgt ? 'selected' : ''}>${tgt}</option>`).join('');
                    } else if (user.level === 2) {
                        // Cấp 2 (Tỉnh Bắc Ninh): được chọn các Sở/Ban/Ngành và các Phường/Xã thuộc quản lý
                        const bacNhiengAgencies = [
                            'Sở Tư pháp - Tỉnh Bắc Ninh',
                            'Sở Y tế - Tỉnh Bắc Ninh',
                            'Sở Tài nguyên và Môi trường - Tỉnh Bắc Ninh',
                            'Sở Xây dựng - Tỉnh Bắc Ninh',
                            'Phường Kinh Bắc',
                            'Phường Võ Cường',
                            'Phường Nam Sơn',
                            'UBND Phường Hàng Bài'
                        ];
                        return bacNhiengAgencies.map(tgt => `<option value="${tgt}" ${d.doiTuongKiemTra === tgt ? 'selected' : ''}>${tgt}</option>`).join('');
                    } else {
                        // Các cấp khác: Chỉ chọn trong Đối tượng kiểm tra của Đoàn chung
                        if (!team) return '';
                        const targets = Array.isArray(team.doiTuongKiemTra) ? team.doiTuongKiemTra : (team.doiTuongKiemTra ? [team.doiTuongKiemTra] : []);
                        return targets.map(tgt => `<option value="${tgt}" ${d.doiTuongKiemTra === tgt ? 'selected' : ''}>${tgt}</option>`).join('');
                    }
                })()}
                            </select>
                        </div>

                        <div class="form-group" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                            <div>
                                <label class="form-label">Ngày kiểm tra - Từ ngày <span style="color:red">*</span></label>
                                <input type="date" id="m5-s0-tu" class="form-control" value="${d.ngayKiemTraTu || ''}" ${!isLead ? 'disabled' : ''}>
                            </div>
                            <div>
                                <label class="form-label">Đến ngày <span style="color:red">*</span></label>
                                <input type="date" id="m5-s0-den" class="form-control" value="${d.ngayKiemTraDen || ''}" ${!isLead ? 'disabled' : ''}>
                            </div>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Phương thức kiểm tra <span style="color:red">*</span></label>
                            <div style="display: flex; gap: 20px; align-items: center; margin-top: 8px;">
                                <label style="display: flex; align-items: center; gap: 6px; cursor: pointer; font-size: 0.9rem;">
                                    <input type="checkbox" id="m5-s0-pt-tructiep" ${ptDirect} ${!isLead ? 'disabled' : ''}> Trực tiếp
                                </label>
                                <label style="display: flex; align-items: center; gap: 6px; cursor: pointer; font-size: 0.9rem;">
                                    <input type="checkbox" id="m5-s0-pt-tructuyen" ${ptOnline} ${!isLead ? 'disabled' : ''}> Trực tuyến
                                </label>
                                <label style="display: flex; align-items: center; gap: 6px; cursor: pointer; font-size: 0.9rem;">
                                    <input type="checkbox" id="m5-s0-pt-baocao" ${ptReport} ${!isLead ? 'disabled' : ''}> Báo cáo
                                </label>
                            </div>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Nội dung kiểm tra <span style="color:red">*</span></label>
                            <textarea id="m5-s0-noidung" class="form-control" style="height: 120px; font-size: 0.9rem;" placeholder="Nhập chi tiết nội dung kiểm tra..." ${!isLead ? 'disabled' : ''}>${d.noiDungKiemTra || ''}</textarea>
                        </div>
                    </div>

                    <!-- Phải: Thành phần Đoàn kiểm tra liên ngành -->
                    <div style="border-left: 1px solid var(--border-color); padding-left: 24px;">
                        <h4 style="font-size:1.05rem; color:var(--primary); font-weight:700; border-bottom: 2px solid rgba(4,54,192,0.1); padding-bottom: 6px; margin-bottom: 16px; display:flex; justify-content:space-between; align-items:center;">
                            <span>Thành phần Đoàn kiểm tra liên ngành đợt này</span>
                            ${isLead ? `<button class="btn btn-primary" style="padding: 4px 12px; font-size: 0.8rem;" onclick="openM5SelectMembersModal('${d.id}')"><i class="fa-solid fa-user-plus"></i> Cử thêm thành viên</button>` : ''}
                        </h4>
                        <div class="table-container" style="max-height: 380px; overflow-y: auto;">
                            <table class="data-table compact">
                                <thead>
                                    <tr>
                                        <th style="width: 50px; text-align:center;">STT</th>
                                        <th>Họ và tên</th>
                                        <th>Chức vụ</th>
                                        <th>Đơn vị</th>
                                        <th style="width: 140px;">Vai trò đợt</th>
                                        <th style="width: 70px; text-align:center;">Thao tác</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${membersTableRows || '<tr><td colspan="6" style="text-align:center; color:var(--text-muted); font-style:italic; padding: 24px;">Chưa cử thành viên nào. Hãy nhấn nút "Cử thêm thành viên".</td></tr>'}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div style="display:flex; justify-content:flex-end; gap:12px; margin-top:32px; border-top:1px solid var(--border-color); padding-top:16px;">
                    <button class="btn btn-secondary" onclick="renderModule5View()">Đóng</button>
                    ${isLead ? `
                    <button class="btn btn-primary" onclick="saveM5Step0('${d.id}')">Lưu & Tiếp tục <i class="fa-solid fa-chevron-right"></i></button>
                    ` : `
                    <button class="btn btn-primary" onclick="changeM5Step(1, '${d.id}')">Tiếp tục <i class="fa-solid fa-chevron-right"></i></button>
                    `}
                </div>
            `;
        } else if (step === 1) {
            // STEP 1: TIẾN HÀNH KIỂM TRA THỰC ĐỊA & XEM BÁO CÁO GỐC
            let reportsHtml = '';
            if (team && team.baoCaoKiemTra) {
                const bc = team.baoCaoKiemTra;
                reportsHtml = `
                    <div style="background:rgba(16, 185, 129, 0.05); border:1px solid rgba(16, 185, 129, 0.2); border-radius:8px; padding:16px; margin-bottom:20px;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                            <h5 style="margin:0; font-size:0.95rem; font-weight:700; color:var(--status-success);"><i class="fa-solid fa-file-invoice"></i> Báo cáo & Tài liệu chuẩn bị nộp trước đợt</h5>
                            <span style="font-size:0.8rem; color:var(--text-muted);">Ngày nộp: ${formatDate(bc.ngayNop)} | Số BC: ${bc.soBaoCao}</span>
                        </div>
                        <div style="font-size:0.9rem; margin-bottom:12px;">
                            <strong>Văn bản báo cáo tổng hợp: </strong>
                            <a href="#" onclick="event.preventDefault(); window.openFileViewer('${bc.fileBaoCao}')" style="color:var(--primary); font-weight:600;">
                                <i class="fa-solid fa-file-pdf" style="color:#dc2626;"></i> ${bc.fileBaoCao}
                            </a>
                        </div>
                        <div style="font-size:0.85rem;">
                            <strong>Tài liệu chi tiết đính kèm theo đầu mục:</strong>
                            <ul style="margin:8px 0 0 0; padding-left:20px; display:flex; flex-direction:column; gap:6px;">
                                ${bc.taiLieuKemTheo.map(t => {
                    const dm = team.dauMucCongViec.find(x => x.id === t.dauMucId);
                    return `<li><strong>${dm ? dm.tenCongViec : 'Đầu mục'}</strong>: 
                                        <a href="#" onclick="event.preventDefault(); window.openFileViewer('${t.file}')" style="color:var(--primary);">${t.tenTaiLieu}</a>
                                    </li>`;
                }).join('')}
                            </ul>
                        </div>
                    </div>
                `;
            } else {
                reportsHtml = `
                    <div style="background:rgba(239, 68, 68, 0.05); border:1px dashed rgba(239, 68, 68, 0.2); border-radius:8px; padding:20px; text-align:center; margin-bottom:20px;">
                        <i class="fa-solid fa-circle-exclamation" style="font-size:1.8rem; color:var(--status-danger); margin-bottom:8px;"></i>
                        <h5 style="margin:0 0 4px 0; font-size:0.95rem; font-weight:700; color:var(--text-main);">Chưa có Báo cáo từ đối tượng</h5>
                    </div>
                `;
            }

            let cacDotHtml = (d.cacDotNho || []).map((dot, index) => {
                let editDeleteHtml = '';
                if (isLead && d.trangThai === 1) {
                    editDeleteHtml = `
                        <div style="display:flex; gap:6px; align-items:center; margin-left:8px;">
                            <button class="icon-btn" onclick="window.editDotNhoModalM5('${d.id}', '${dot.id}')" style="color:var(--primary); font-size:0.8rem; border:none; background:none; cursor:pointer;" title="Sửa"><i class="fa-solid fa-pen"></i></button>
                            <button class="icon-btn" onclick="window.deleteDotNhoM5('${d.id}', '${dot.id}')" style="color:var(--status-danger); font-size:0.8rem; border:none; background:none; cursor:pointer;" title="Xóa"><i class="fa-solid fa-trash"></i></button>
                        </div>
                    `;
                }
                return `
                <div style="background:#fff; border:1px solid var(--border-color); border-radius:8px; padding:16px; margin-bottom:12px; box-shadow: 0 2px 4px rgba(0,0,0,0.02);">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                        <strong style="font-size:0.95rem; color:var(--primary);">${index + 1}. ${dot.tieuDe}</strong>
                        <div style="display:flex; align-items:center; gap:4px;">
                            <span style="font-size:0.8rem; background:rgba(0,0,0,0.05); padding:3px 8px; border-radius:12px; color:var(--text-muted); font-weight:500;">
                                <i class="fa-regular fa-calendar-days"></i> ${formatDate(dot.thoiGian)}
                            </span>
                            ${editDeleteHtml}
                        </div>
                    </div>
                    <p style="margin:0 0 8px 0; font-size:0.88rem; color:#475569; line-height:1.4;">${dot.noiDung}</p>
                    ${dot.fileDinhKem ? `
                    <div style="display:flex; justify-content:flex-end; font-size:0.8rem; border-top:1px dashed #e2e8f0; padding-top:6px; margin-top:6px;">
                        <a href="#" onclick="event.preventDefault(); window.openFileViewer('${dot.fileDinhKem}')" style="color:var(--primary); font-weight:600; text-decoration:none;">
                            <i class="fa-solid fa-file-pdf" style="color:#dc2626;"></i> ${dot.fileDinhKem}
                        </a>
                    </div>
                    ` : ''}
                </div>
                `;
            }).join('');

            html = /* html */`
                <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 24px;">
                    <!-- Trái: Báo cáo đã nộp từ trước -->
                    <div>
                        <h4 style="font-size:1.05rem; color:var(--primary); font-weight:700; border-bottom: 2px solid rgba(4,54,192,0.1); padding-bottom: 6px; margin-bottom:16px;">Hồ sơ báo cáo chuẩn bị (Pre-inspection)</h4>
                        ${reportsHtml}
                    </div>

                    <!-- Phải: Các đợt làm việc thực tế -->
                    <div style="border-left: 1px solid var(--border-color); padding-left: 24px;">
                        <h4 style="font-size:1.05rem; color:var(--primary); font-weight:700; border-bottom: 2px solid rgba(4,54,192,0.1); padding-bottom: 6px; margin-bottom:16px; display:flex; justify-content:space-between; align-items:center;">
                            <span>Nhật ký/Biên bản các đợt làm việc chi tiết</span>
                            ${isLead && d.trangThai === 1 ? `
                            <button class="btn btn-primary" style="padding: 2px 8px; font-size:0.75rem;" onclick="openAddDotNhoModalM5('${d.id}')"><i class="fa-solid fa-plus"></i> Thêm biên bản</button>
                            ` : ''}
                        </h4>
                        <div style="max-height: 380px; overflow-y:auto; padding-right:6px;">
                            ${cacDotHtml || '<div style="color:var(--text-muted); font-style:italic; font-size:0.9rem;">Chưa ghi nhận đợt làm việc/kiểm tra thực tế nhỏ nào.</div>'}
                        </div>
                    </div>
                </div>

                <div style="display:flex; justify-content:flex-end; gap:12px; margin-top:32px; border-top:1px solid var(--border-color); padding-top:16px;">
                    <button class="btn btn-secondary" onclick="renderModule5View()">Đóng</button>
                    ${isLead && d.trangThai === 1 ? `
                    <button class="btn btn-primary" onclick="saveM5Step3('${d.id}')">Kết thúc kiểm tra & Lập dự thảo KL <i class="fa-solid fa-circle-arrow-right"></i></button>
                    ` : `
                    <button class="btn btn-primary" onclick="changeM5Step(2, '${d.id}')">Tiếp tục <i class="fa-solid fa-chevron-right"></i></button>
                    `}
                </div>
            `;
        } else if (step === 2) {
            // STEP 2: DỰ THẢO KẾT LUẬN & XIN Ý KIẾN
            let endText = d.ngayKetThucDot ? formatDate(d.ngayKetThucDot) : 'N/A';
            let draftDeadline = d.ngayKetThucDot ? '25/06/2026' : '15 ngày kể từ ngày kết thúc';
            let feedbackDeadline = d.ngayGuiDuThao ? '19/06/2026' : '5 ngày làm việc kể từ ngày nhận dự thảo';

            let draftFileStatus = '';
            if (d.fileDuThaoKetLuan && !d.isEditingDraft) {
                draftFileStatus = `
                    <div style="background:rgba(4, 54, 192, 0.03); border:1px solid var(--border-color); border-radius:8px; padding:12px; display:flex; justify-content:space-between; align-items:center; margin-top:12px;">
                        <div style="display:flex; align-items:center; gap:8px;">
                            <i class="fa-solid fa-file-pdf" style="color:#dc2626; font-size:1.5rem;"></i>
                            <div>
                                <div style="font-weight:600; font-size:0.9rem;">${d.fileDuThaoKetLuan}</div>
                                <div style="font-size:0.75rem; color:var(--text-muted);">Gửi lúc: ${d.ngayGuiDuThao ? formatDate(d.ngayGuiDuThao) : 'N/A'} (Thời hạn dự thảo: 15 ngày - Đã gửi đúng hạn)</div>
                            </div>
                        </div>
                        <div style="display:flex; gap:8px;">
                            <button class="btn btn-secondary" style="padding:4px 8px; font-size:0.8rem;" onclick="window.openFileViewer('${d.fileDuThaoKetLuan}')"><i class="fa-solid fa-eye"></i> Xem file</button>
                            ${isLead ? `
                            <button class="btn btn-secondary" style="padding:4px 8px; font-size:0.8rem; border:1px solid var(--primary); color:var(--primary); background:white;" onclick="window.enableEditM5Draft('${d.id}')"><i class="fa-solid fa-pen-to-square"></i> Cập nhật dự thảo</button>
                            ` : ''}
                        </div>
                    </div>
                `;
            } else {
                if (isLead) {
                    draftFileStatus = `
                        <div style="background:rgba(4, 54, 192, 0.02); border:1px dashed var(--primary); border-radius:8px; padding:16px; margin-top:12px;">
                            <label style="display:block; font-size:0.85rem; font-weight:600; margin-bottom:8px; color:var(--text-main);">Đính kèm file dự thảo kết luận (.pdf) <span style="color:red">*</span></label>
                            <div style="display:flex; gap:8px; margin-bottom:12px;">
                                <input type="text" id="m5-ws-file-duthao" class="form-control" style="font-size:0.85rem;" readonly placeholder="Tải lên file dự thảo..." value="${d.fileDuThaoDraftTemp || d.fileDuThaoKetLuan || ''}">
                                <button class="btn btn-secondary" style="white-space:nowrap; display:flex; align-items:center; gap:6px;" onclick="document.getElementById('m5-ws-file-duthao').value = 'du_thao_ket_luan_dat_dai_bn.pdf'"><i class="fa-solid fa-upload"></i> Tải lên</button>
                            </div>
                            <div style="display:flex; gap:10px; justify-content:flex-end;">
                                ${d.isEditingDraft ? `<button class="btn btn-secondary" style="font-size:0.8rem; padding:6px 12px;" onclick="window.cancelEditM5Draft('${d.id}')">Hủy</button>` : ''}
                                <button class="btn btn-secondary" style="font-size:0.8rem; padding:6px 12px;" onclick="window.saveM5DraftReport('${d.id}', false)"><i class="fa-regular fa-floppy-disk"></i> Lưu nháp</button>
                                <button class="btn btn-primary" style="font-size:0.8rem; padding:6px 12px;" onclick="window.saveM5DraftReport('${d.id}', true)"><i class="fa-solid fa-paper-plane"></i> Gửi dự thảo</button>
                            </div>
                        </div>
                    `;
                } else {
                    draftFileStatus = `
                        <div style="background:rgba(239, 68, 68, 0.03); border:1px dashed rgba(239, 68, 68, 0.2); border-radius:8px; padding:16px; text-align:center; margin-top:12px;">
                            <span style="color:var(--status-danger); font-size:0.9rem; font-weight:600;"><i class="fa-solid fa-clock"></i> Chưa gửi dự thảo kết luận</span>
                            <p style="font-size:0.8rem; color:var(--text-muted); margin:4px 0 0 0;">Thời hạn soạn thảo: 15 ngày kể từ khi kết thúc đợt kiểm tra (${endText})</p>
                        </div>
                    `;
                }
            }

            // Initialize multiple feedbacks array if not exists
            if (!d.danhSachPhanHoi) {
                d.danhSachPhanHoi = [];
                if (d.fileYkien || d.noiDungPhanHoi) {
                    d.danhSachPhanHoi.push({
                        id: 'PH_init',
                        noiDungPhanHoi: d.noiDungPhanHoi || 'Ý kiến phản hồi mặc định',
                        fileYkien: d.fileYkien || 'van_ban_giai_trinh_y_kien_bn.pdf',
                        ngayDoiTuongPhanHoi: d.ngayDoiTuongPhanHoi || '2026-06-16'
                    });
                }
            }

            const today = new Date();
            let feedbackCountdownHtml = '';
            let feedbackStatusHtml = '';

            if (d.fileDuThaoKetLuan) {
                if (d.gialapKichBan === 'B') {
                    // Scenario B: Lock and show 2-day countdown
                    let sentDate = d.ngayGuiDuThao ? new Date(d.ngayGuiDuThao) : today;
                    let diffTime = sentDate.getTime() + (7 * 24 * 60 * 60 * 1000) - today.getTime();
                    let diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                    if (diffDays < 0) diffDays = 0;

                    feedbackCountdownHtml = `
                        <div style="background:rgba(239, 68, 68, 0.08); border:1px solid rgba(239, 68, 68, 0.2); border-radius:6px; padding:10px 16px; margin-bottom:12px; display:flex; align-items:center; gap:8px;">
                            <i class="fa-solid fa-lock" style="color:var(--status-danger);"></i>
                            <span style="font-size:0.85rem; font-weight:700; color:#b91c1c;">Hệ thống đã khóa quyền cho ý kiến (Đã quá thời hạn 5 ngày phản hồi)</span>
                        </div>
                    `;

                    feedbackStatusHtml = `
                        <div style="background:rgba(239, 68, 68, 0.05); border:1px solid rgba(239, 68, 68, 0.2); border-radius:8px; padding:20px; text-align:center;">
                            <i class="fa-solid fa-circle-xmark" style="font-size:1.8rem; color:var(--status-danger); margin-bottom:8px;"></i>
                            <h5 style="margin:0 0 4px 0; font-size:0.95rem; font-weight:700; color:#b91c1c;">Đối tượng không phản hồi</h5>
                            <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:12px;">Đã quá hạn 5 ngày làm việc và đối tượng không gửi ý kiến.</p>
                            <div style="background:rgba(239, 68, 68, 0.1); border:1px solid rgba(239, 68, 68, 0.25); border-radius:6px; padding:10px; display:flex; align-items:center; gap:8px; justify-content:center;">
                                <i class="fa-solid fa-triangle-exclamation" style="color:var(--status-danger);"></i>
                                <span style="font-size:0.85rem; font-weight:700; color:#b91c1c;">Hạn ban hành kết luận (Kịch bản B): Còn 2 ngày (Đối tượng không phản hồi)</span>
                            </div>
                        </div>
                    `;
                } else {
                    // Scenario A (or normal state with list of feedbacks)
                    let sentDate = d.ngayGuiDuThao ? new Date(d.ngayGuiDuThao) : today;
                    let diffTime = sentDate.getTime() + (5 * 24 * 60 * 60 * 1000) - today.getTime();
                    let diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                    if (diffDays < 0) diffDays = 0;

                    // Header countdown for feedbacks
                    feedbackCountdownHtml = `
                        <div style="background:rgba(217, 119, 6, 0.08); border:1px solid rgba(217, 119, 6, 0.2); border-radius:6px; padding:10px 16px; margin-bottom:12px; display:flex; align-items:center; gap:8px;">
                            <i class="fa-regular fa-bell fa-bounce" style="color:#d97706;"></i>
                            <span style="font-size:0.85rem; font-weight:700; color:#b45309;">Thời hạn cho ý kiến: Còn ${diffDays} ngày</span>
                        </div>
                    `;

                    // Generate HTML for each feedback in list (Chat Bubbles style)
                    let listItemsHtml = '';
                    if (d.danhSachPhanHoi.length > 0) {
                        listItemsHtml = d.danhSachPhanHoi.map((ph, idx) => `
                            <div style="display: flex; flex-direction: column; align-items: flex-end; width: 100%; margin-bottom:12px;">
                                <div style="background:#e0f2fe; color:#0369a1; padding:10px 14px; border-radius:16px; border-bottom-right-radius:4px; max-width:85%; text-align:left; box-shadow: 0 1px 2px rgba(0,0,0,0.05);">
                                    <div style="font-size: 0.72rem; color:#0284c7; margin-bottom: 4px; font-weight:700; display:flex; justify-content:space-between; gap:16px;">
                                        <span>Ý kiến phản hồi #${idx + 1}</span>
                                        <span>${formatDate(ph.ngayDoiTuongPhanHoi)}</span>
                                    </div>
                                    <div style="font-size:0.85rem; line-height:1.4; margin-bottom:6px; font-weight: 500;">${ph.noiDungPhanHoi}</div>
                                    ${ph.fileYkien ? `
                                    <div style="font-size:0.75rem; background:rgba(3, 105, 161, 0.08); border-radius:4px; padding:4px 8px; display:inline-flex; align-items:center; gap:4px; margin-top:2px;">
                                        <i class="fa-solid fa-file-pdf" style="color:#dc2626;"></i>
                                        <a href="#" onclick="event.preventDefault(); window.openFileViewer('${ph.fileYkien}')" style="color:#0369a1; font-weight:600; text-decoration:none;">${ph.fileYkien}</a>
                                    </div>
                                    ` : ''}
                                </div>
                            </div>
                        `).join('');
                    } else {
                        listItemsHtml = `
                            <div style="color:var(--text-muted); font-style:italic; font-size:0.85rem; text-align:center; margin:auto; padding:20px 0;">Chưa có ý kiến phản hồi nào. Hãy nhập ý kiến phía dưới để gửi.</div>
                        `;
                    }

                    // Form to add a new feedback (Chat Bar style with embedded paperclip)
                    let addFeedbackFormHtml = '';
                    if (isSubject && d.trangThai < 3) {
                        addFeedbackFormHtml = `
                            <div style="display:flex; flex-direction:column; gap:4px; margin-top:12px; border-top:1px solid var(--border-color); padding-top:12px;">
                                <!-- Selected file indicator badge -->
                                <div id="m5-feedback-file-indicator" style="display:none; align-items:center; gap:6px; color:#0369a1; background:#e0f2fe; padding:4px 10px; border-radius:12px; width:fit-content; margin-bottom:4px; font-size:0.75rem; font-weight:600;">
                                    <i class="fa-solid fa-file-pdf" style="color:#dc2626;"></i>
                                    <span id="m5-feedback-file-name"></span>
                                    <i class="fa-solid fa-xmark" style="cursor:pointer; margin-left:4px; color:#0284c7;" onclick="document.getElementById('file-m5-phan-hoi').value=''; document.getElementById('m5-feedback-file-indicator').style.display='none';"></i>
                                </div>
                                <!-- Chat input bar -->
                                <div style="display:flex; align-items:center; background:#fff; border:1px solid var(--border-color); border-radius:20px; padding:4px 6px 4px 12px; gap:10px; box-shadow: 0 1px 2px rgba(0,0,0,0.02);">
                                    <input type="hidden" id="file-m5-phan-hoi" value="">
                                    <!-- Embedded paperclip button -->
                                    <button class="icon-btn" style="color:#64748b; font-size:1rem; display:flex; align-items:center; justify-content:center; padding:0; border:none; background:none; cursor:pointer;" onclick="document.getElementById('file-m5-phan-hoi').value='van_ban_giai_trinh_y_kien_bn.pdf'; document.getElementById('m5-feedback-file-name').innerText='van_ban_giai_trinh_y_kien_bn.pdf'; document.getElementById('m5-feedback-file-indicator').style.display='inline-flex';" title="Đính kèm tài liệu (.pdf)"><i class="fa-solid fa-paperclip"></i></button>
                                    <!-- Borderless text area -->
                                    <textarea id="txt-m5-phan-hoi" style="font-size:0.85rem; flex:1; height:28px; min-height:28px; resize:none; padding:5px 0; border:none; background:none; outline:none; box-shadow:none; font-family:inherit;" placeholder="Nhập ý kiến giải trình đóng góp của đơn vị..."></textarea>
                                    <!-- Send button -->
                                    <button class="btn btn-primary" style="height:28px; width:28px; padding:0; border-radius:50%; display:flex; align-items:center; justify-content:center; background:var(--primary); border:none; color:white; transition:background 0.2s;" onclick="submitM5PhanHoiDirect('${d.id}')" title="Gửi phản hồi"><i class="fa-solid fa-paper-plane" style="font-size:0.75rem;"></i></button>
                                </div>
                            </div>
                        `;
                    }

                    // Display deadline countdown badge like in Scenario A
                    let refDate = d.ngayDoiTuongPhanHoi ? new Date(d.ngayDoiTuongPhanHoi) : today;
                    let refDiffTime = refDate.getTime() + (5 * 24 * 60 * 60 * 1000) - today.getTime();
                    let refDiffDays = Math.ceil(refDiffTime / (1000 * 60 * 60 * 24));
                    if (refDiffDays < 0) refDiffDays = 0;

                    feedbackStatusHtml = `
                        <div style="background:white; border:1px solid var(--border-color); border-radius:8px; padding:16px;">
                            <div style="background:#f8fafc; border:1px solid var(--border-color); border-radius:8px; padding:12px; max-height: 220px; overflow-y: auto; display:flex; flex-direction:column;">
                                ${listItemsHtml}
                            </div>
                            ${addFeedbackFormHtml}
                        </div>
                    `;
                }
            } else {
                feedbackStatusHtml = `
                    <div style="background:rgba(0,0,0,0.02); border:1px dashed var(--border-color); border-radius:8px; padding:20px; text-align:center; color:var(--text-muted);">
                        Chưa gửi dự thảo kết luận.
                    </div>
                `;
            }

            let simulationPanel = '';
            if (d.fileDuThaoKetLuan && d.trangThai === 2) {
                simulationPanel = `
                    <div style="background:#f1f5f9; border:1px solid #cbd5e1; border-radius:8px; padding:12px 16px; margin-bottom:20px; display:flex; justify-content:space-between; align-items:center;">
                        <span style="font-size:0.85rem; font-weight:700; color:#334155;"><i class="fa-solid fa-flask" style="color:var(--primary);"></i> Giả lập kịch bản ý kiến:</span>
                        <div style="display:flex; gap:10px;">
                            <button class="btn ${!d.fileYkien && d.gialapKichBan !== 'B' ? 'btn-primary' : 'btn-secondary'}" style="font-size:0.75rem; padding:4px 10px;" onclick="window.simM5Reset('${d.id}')">1. Reset về Đợi phản hồi</button>
                            <button class="btn ${d.fileYkien ? 'btn-primary' : 'btn-secondary'}" style="font-size:0.75rem; padding:4px 10px;" onclick="window.simM5ScenarioA('${d.id}')">Kịch bản A (Có phản hồi)</button>
                            <button class="btn ${d.gialapKichBan === 'B' ? 'btn-primary' : 'btn-secondary'}" style="font-size:0.75rem; padding:4px 10px;" onclick="window.simM5ScenarioB('${d.id}')">Kịch bản B (Quá hạn 5 ngày)</button>
                        </div>
                    </div>
                `;
            }

            html = /* html */`
                ${simulationPanel}
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
                    <!-- Dự thảo kết luận -->
                    <div style="border-right: 1px solid var(--border-color); padding-right: 24px;">
                        <h4 style="font-size:1.05rem; color:var(--primary); font-weight:700; border-bottom: 2px solid rgba(4,54,192,0.1); padding-bottom: 6px; margin-bottom:12px;">Dự thảo kết luận kiểm tra</h4>
                        <div style="font-size:0.9rem; display:flex; flex-direction:column; gap:6px; margin-bottom:12px;">
                            <span>Ngày kết thúc đợt KT thực tế: <strong>${endText}</strong></span>
                            <span>Hạn ban hành dự thảo (15 ngày): <strong>${draftDeadline}</strong></span>
                        </div>
                        ${draftFileStatus}
                    </div>

                    <!-- Lấy ý kiến đối tượng -->
                    <div>
                        <h4 style="font-size:1.05rem; color:var(--primary); font-weight:700; border-bottom: 2px solid rgba(4,54,192,0.1); padding-bottom: 6px; margin-bottom:12px;">Lấy ý kiến đơn vị được kiểm tra</h4>
                        ${feedbackCountdownHtml}
                        ${feedbackStatusHtml}
                    </div>
                </div>

                <div style="display:flex; justify-content:space-between; margin-top:32px; border-top:1px solid var(--border-color); padding-top:16px;">
                    <button class="btn btn-secondary" onclick="changeM5Step(1, '${d.id}')"><i class="fa-solid fa-chevron-left"></i> Quay lại Bước 1</button>
                    <div style="display:flex; gap:12px;">
                        <button class="btn btn-secondary" onclick="renderModule5View()">Đóng</button>
                        ${isLead && d.trangThai === 2 ? `
                        <button class="btn btn-primary" onclick="saveM5Step4('${d.id}')">Ban hành kết luận chính thức <i class="fa-solid fa-circle-arrow-right"></i></button>
                        ` : `
                        <button class="btn btn-primary" onclick="changeM5Step(3, '${d.id}')">Tiếp tục <i class="fa-solid fa-chevron-right"></i></button>
                        `}
                    </div>
                </div>
            `;
        } else if (step === 3) {
            // STEP 3: KẾT LUẬN CHÍNH THỨC & THEO DÕI ĐẦU VIỆC
            let deadlineText = d.fileYkien ? '5 ngày làm việc kể từ khi nhận ý kiến' : '2 ngày làm việc khi quá hạn phản hồi';

            let ketLuanStatusHtml = '';
            if (d.fileKetLuan) {
                ketLuanStatusHtml = `
                    <div style="background:rgba(16, 185, 129, 0.05); border:1px solid rgba(16, 185, 129, 0.2); border-radius:8px; padding:16px; margin-bottom:20px; display:flex; justify-content:space-between; align-items:center;">
                        <div style="display:flex; align-items:center; gap:12px;">
                            <i class="fa-solid fa-file-signature" style="color:#059669; font-size:2rem;"></i>
                            <div>
                                <div style="font-weight:700; font-size:0.95rem; color:#065f46;">Đã ban hành kết luận kiểm tra chính thức</div>
                                <div style="font-size:0.78rem; color:var(--text-muted);">Hạn xử lý: ${deadlineText} | Ban hành đúng hạn</div>
                            </div>
                        </div>
                        <button class="btn btn-secondary" style="padding:6px 12px; font-size:0.85rem;" onclick="window.openFileViewer('${d.fileKetLuan}')"><i class="fa-solid fa-file-pdf" style="color:#dc2626;"></i> ${d.fileKetLuan}</button>
                    </div>
                `;
            } else {
                ketLuanStatusHtml = `
                    <div style="background:rgba(239, 68, 68, 0.05); border:1px dashed rgba(239, 68, 68, 0.2); border-radius:8px; padding:20px; text-align:center; margin-bottom:20px;">
                        <i class="fa-solid fa-file-circle-xmark" style="font-size:2rem; color:var(--status-danger); margin-bottom:8px;"></i>
                        <h5 style="margin:0 0 4px 0; font-size:0.95rem; font-weight:700; color:var(--text-main);">Chưa ban hành Kết luận chính thức</h5>
                        <p style="font-size:0.85rem; color:var(--text-muted); margin:0;">Thời hạn xử lý ban hành kết luận: ${deadlineText}.</p>
                        ${isLead && d.trangThai === 3 ? `
                        <button class="btn btn-primary" style="margin-top:12px; font-size:0.8rem;" onclick="openUpKetLuanModalM5('${d.id}')"><i class="fa-solid fa-file-signature"></i> Tải lên & Ký kết luận chính thức</button>
                        ` : ''}
                    </div>
                `;
            }

            let taskRows = (d.danhSachCongViecKetLuan || []).map((t, idx) => {
                let badgeClass = t.trangThai === 'Hoàn thành' ? 'badge-success' : 'badge-warning';
                let actionHtml = '';
                if (isSubject && d.trangThai === 3 && t.trangThai !== 'Hoàn thành') {
                    actionHtml = `<button class="btn btn-secondary" style="padding:2px 8px; font-size:0.75rem;" onclick="window.uploadMinhChungM5('${d.id}', '${t.id}')"><i class="fa-solid fa-file-arrow-up"></i> Đính minh chứng</button>`;
                } else if (t.fileMinhChung) {
                    actionHtml = `
                        <div style="display:flex; flex-direction:column; gap:4px; align-items:flex-start;">
                            <span style="color:var(--status-success); font-size:0.8rem; font-weight:600;"><i class="fa-solid fa-circle-check"></i> Đã hoàn thành</span>
                            <a href="#" onclick="event.preventDefault(); window.openFileViewer('${t.fileMinhChung}')" style="color:var(--primary); font-weight:600; font-size:0.75rem; text-decoration:none;"><i class="fa-solid fa-file-pdf" style="color:#dc2626;"></i> ${t.fileMinhChung}</a>
                        </div>
                    `;
                } else {
                    actionHtml = `-`;
                }
                return `
                    <tr>
                        <td>${idx + 1}</td>
                        <td style="font-weight:500;">${t.tenCongViec}</td>
                        <td><span style="font-size:0.85rem; color:#475569;">${d.coQuanChuTri}</span></td>
                        <td><span style="font-size:0.85rem; color:#475569;">${d.doiTuongKiemTra}</span></td>
                        <td><span style="font-weight:600; color:#475569;">${formatDate(t.hanHoanThanh)}</span></td>
                        <td><span class="badge-status ${badgeClass}">${t.trangThai}</span></td>
                        <td>${actionHtml}</td>
                    </tr>
                `;
            }).join('');

            if (d.isAddingTaskM5) {
                taskRows += `
                    <tr>
                        <td>${(d.danhSachCongViecKetLuan || []).length + 1}</td>
                        <td>
                            <input type="text" id="inline-task-name" class="form-control" style="font-size:0.85rem;" placeholder="Nhập tên nhiệm vụ cần thực hiện...">
                        </td>
                        <td><span style="font-size:0.85rem; color:#64748b;">${d.coQuanChuTri}</span></td>
                        <td><span style="font-size:0.85rem; color:#64748b;">${d.doiTuongKiemTra}</span></td>
                        <td>
                            <input type="date" id="inline-task-deadline" class="form-control" style="font-size:0.85rem;" value="2026-08-30">
                        </td>
                        <td>
                            <span class="badge-status badge-warning">Đang thực hiện</span>
                        </td>
                        <td>
                            <div style="display:flex; gap:6px;">
                                <button class="btn btn-primary" style="padding:2px 8px; font-size:0.75rem;" onclick="window.saveInlineTaskM5('${d.id}')">Lưu</button>
                                <button class="btn btn-secondary" style="padding:2px 8px; font-size:0.75rem;" onclick="window.cancelInlineTaskM5('${d.id}')">Hủy</button>
                            </div>
                        </td>
                    </tr>
                `;
            }

            let thongBaoResultHtml = '';
            if (d.fileThongBaoKetQua) {
                thongBaoResultHtml = `
                    <div style="background:rgba(16, 185, 129, 0.05); border:1px solid rgba(16, 185, 129, 0.2); border-radius:8px; padding:12px; display:flex; justify-content:space-between; align-items:center; margin-top:20px;">
                        <span style="font-size:0.88rem; color:#065f46;"><i class="fa-solid fa-circle-check"></i> Đã gửi thông báo kết quả thi hành kết luận: <strong>${d.fileThongBaoKetQua}</strong></span>
                        <button class="btn btn-secondary" style="padding:4px 8px; font-size:0.8rem;" onclick="window.openFileViewer('${d.fileThongBaoKetQua}')"><i class="fa-solid fa-eye"></i> Xem</button>
                    </div>
                `;
            }

            const todayStr = new Date().toISOString().split('T')[0];
            const hasExpiredTasks = (d.danhSachCongViecKetLuan || []).length > 0 && (d.danhSachCongViecKetLuan || []).some(t => t.hanHoanThanh < todayStr);

            let expandedFormHtml = '';
            if (d.isShowingThongBaoFormM5) {
                const totalTasks = (d.danhSachCongViecKetLuan || []).length;
                const completedTasks = (d.danhSachCongViecKetLuan || []).filter(t => t.trangThai === 'Hoàn thành').length;
                const overdueTasks = (d.danhSachCongViecKetLuan || []).filter(t => t.trangThai !== 'Hoàn thành' && t.hanHoanThanh < todayStr).length;

                expandedFormHtml = `
                    <div style="background:#f8fafc; border:1px solid var(--border-color); border-radius:12px; padding:20px; margin-top:20px; box-shadow:0 4px 6px rgba(0,0,0,0.02); text-align:left;">
                        <h5 style="margin:0 0 16px 0; font-size:1rem; font-weight:700; color:var(--primary); display:flex; align-items:center; gap:8px;"><i class="fa-solid fa-calculator"></i> Kết luận kiểm tra sau kiểm tra</h5>
                        
                        <!-- Auto-Summary Cards -->
                        <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:12px; margin-bottom:20px;">
                            <div style="background:white; border:1px solid #e2e8f0; border-radius:8px; padding:12px; text-align:center;">
                                <div style="font-size:0.72rem; color:#64748b; font-weight:700; text-transform:uppercase;">Tổng nhiệm vụ giao</div>
                                <div style="font-size:1.4rem; font-weight:700; color:#1e293b; margin-top:4px;">${totalTasks}</div>
                            </div>
                            <div style="background:white; border:1px solid #bbf7d0; border-radius:8px; padding:12px; text-align:center;">
                                <div style="font-size:0.72rem; color:#166534; font-weight:700; text-transform:uppercase;">Đã hoàn thành</div>
                                <div style="font-size:1.4rem; font-weight:700; color:#15803d; margin-top:4px;">${completedTasks}</div>
                            </div>
                            <div style="background:white; border:1px solid #fecaca; border-radius:8px; padding:12px; text-align:center;">
                                <div style="font-size:0.72rem; color:#991b1b; font-weight:700; text-transform:uppercase;">Quá hạn chưa xong</div>
                                <div style="font-size:1.4rem; font-weight:700; color:#b91c1c; margin-top:4px;">${overdueTasks}</div>
                            </div>
                        </div>

                        <!-- Final inputs -->
                        <div style="display:flex; flex-direction:column; gap:16px;">
                            <div>
                                <label style="display:block; font-size:0.85rem; font-weight:600; color:#334155; margin-bottom:6px;">Đánh giá chung của Đoàn kiểm tra:</label>
                                <textarea id="final-summary-evaluation" class="form-control" style="font-size:0.85rem; height:80px; padding:8px 12px; font-family:inherit;" placeholder="Đoàn kiểm tra đánh giá chung về kết quả thực hiện khắc phục sau kiểm tra...">${d.danhGiaChungDraft || ''}</textarea>
                            </div>
                            <div>
                                <label style="display:block; font-size:0.85rem; font-weight:600; color:#334155; margin-bottom:6px;">Đính kèm văn bản Thông báo kết quả chính thức (.pdf):</label>
                                <div style="display:flex; gap:8px;">
                                    <input type="text" id="final-summary-file" class="form-control" style="font-size:0.85rem;" value="${d.fileThongBaoDraft || 'thong_bao_ket_qua_thi_hanh_kl_102.pdf'}">
                                    <button class="btn btn-secondary" style="font-size:0.8rem; padding:0 12px; background:#e2e8f0; border:1px solid #cbd5e1; color:#475569;" onclick="document.getElementById('final-summary-file').value = 'tb_ket_qua_thi_hanh_signed_' + Date.now().toString().slice(-4) + '.pdf'"><i class="fa-solid fa-paperclip"></i> Chọn file</button>
                                </div>
                            </div>
                        </div>

                        <!-- Form actions -->
                        <div style="display:flex; justify-content:flex-end; gap:12px; margin-top:20px; border-top:1px solid #e2e8f0; padding-top:16px;">
                            <button class="btn btn-secondary" onclick="window.cancelThongBaoFormM5('${d.id}')">Hủy</button>
                            <button class="btn btn-secondary" onclick="window.saveDraftThongBaoFormM5('${d.id}')" style="background:#f1f5f9; border-color:#cbd5e1; color:#334155;">Lưu nháp</button>
                            <button class="btn btn-primary" onclick="window.submitThongBaoFormM5('${d.id}')" style="background:var(--primary); font-weight:600; border-color:var(--primary);">Lưu & Gửi thông báo</button>
                        </div>
                    </div>
                `;
            }

            html = /* html */`
                <div style="display: flex; flex-direction: column; gap: 20px;">
                    <div>
                        <h4 style="font-size:1.05rem; color:var(--primary); font-weight:700; border-bottom: 2px solid rgba(4,54,192,0.1); padding-bottom: 6px; margin-bottom:16px;">Văn bản Kết luận & Nhiệm vụ khắc phục</h4>
                        ${ketLuanStatusHtml}

                        <div style="margin-top:20px;">
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                                <h5 style="margin:0; font-size:0.95rem; font-weight:700; color:var(--primary);"><i class="fa-solid fa-tasks"></i> Danh sách công việc giao thực hiện theo Kết luận</h5>
                                ${isLead && d.trangThai === 3 ? `
                                <button class="btn btn-primary" style="padding:2px 8px; font-size:0.75rem;" onclick="addCongViecKetLuanM5('${d.id}')"><i class="fa-solid fa-plus"></i> Thêm nhiệm vụ</button>
                                ` : ''}
                            </div>
                            <div class="table-container">
                                <table class="data-table">
                                    <thead>
                                        <tr>
                                            <th style="width: 50px;">STT</th>
                                            <th>Công việc cần thực hiện</th>
                                            <th>Đơn vị kiểm tra</th>
                                            <th>Đối tượng kiểm tra</th>
                                            <th>Thời hạn hoàn thành</th>
                                            <th>Trạng thái</th>
                                            <th style="width: 170px;">Minh chứng</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        ${taskRows || '<tr><td colspan="7" style="text-align:center; color:var(--text-muted); font-style:italic;">Chưa khai báo công việc nào theo kết luận.</td></tr>'}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        ${thongBaoResultHtml}
                    </div>
                </div>
                ${expandedFormHtml}

                <div style="display:flex; justify-content:space-between; margin-top:32px; border-top:1px solid var(--border-color); padding-top:16px; align-items:center;">
                    <button class="btn btn-secondary" onclick="changeM5Step(2, '${d.id}')"><i class="fa-solid fa-chevron-left"></i> Quay lại Bước 2</button>
                    <div style="display:flex; gap:12px; align-items:center;">
                        ${isLead && d.fileKetLuan && d.trangThai === 3 ? `
                            <button class="btn btn-primary" style="display:flex; align-items:center; gap:6px; ${hasExpiredTasks ? 'background:var(--primary); border-color:var(--primary);' : 'background:#cbd5e1; color:#94a3b8; cursor:not-allowed; border-color:#cbd5e1;'}" ${hasExpiredTasks ? '' : 'disabled'} onclick="window.showThongBaoFormM5('${d.id}')">
                                <i class="fa-solid fa-file-export"></i> Thông báo kết quả thực hiện kết luận kiểm tra
                            </button>
                        ` : ''}
                        <button class="btn btn-secondary" onclick="renderModule5View()">Đóng</button>
                        ${isLead && d.fileThongBaoKetQua && d.trangThai === 3 ? `
                        <button class="btn btn-success" onclick="completeInspectionM5('${d.id}')"><i class="fa-solid fa-check-double"></i> Đóng và kết thúc đợt kiểm tra</button>
                        ` : ''}
                    </div>
                </div>
            `;
        }

        container.innerHTML = html;
    };

    window.updateSubsetMembersM5 = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        const team = mockData.doanKiemTra.find(x => x.id === d.doanKiemTraId);

        const checkedBoxes = document.querySelectorAll('input[name="m5-edit-subset-cb"]:checked');
        if (checkedBoxes.length === 0) {
            alert('Vui lòng chọn ít nhất một thành viên tham gia đợt này!');
            return;
        }

        d.danhSachThanhVien = Array.from(checkedBoxes).map(cb => {
            const idx = parseInt(cb.value);
            return team.danhSachThanhVien[idx];
        });

        alert('Đã cập nhật danh sách thành viên tham gia đợt kiểm tra này!');
        changeM5Step(2, id);
    };

    // --- STEP 1 INTERACTION HELPERS ---
    window.addDauMucM5 = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        const name = prompt('Nhập nội dung đầu mục công việc cần báo cáo:');
        if (name && name.trim()) {
            const newId = 'DM' + String(d.dauMucCongViec.length + 1).padStart(2, '0');
            d.dauMucCongViec.push({ id: newId, tenCongViec: name.trim() });
            changeM5Step(1, id);
        }
    };

    window.deleteDauMucM5 = function (id, dmId) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        d.dauMucCongViec = d.dauMucCongViec.filter(x => x.id !== dmId);
        changeM5Step(1, id);
    };

    window.saveM5Step1 = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        d.thoiGianChotTu = document.getElementById('m5-chotTu').value;
        d.thoiGianChotDen = document.getElementById('m5-chotDen').value;
        d.hanNopBaoCao = document.getElementById('m5-hanNop').value;
        d.fileThongBao = document.getElementById('m5-fileThongBao').value;
        d.fileDeCuong = document.getElementById('m5-fileDeCuong').value;

        if (!d.hanNopBaoCao || !d.fileThongBao || !d.fileDeCuong) {
            alert('Vui lòng điền và đính kèm đầy đủ thông báo, đề cương và thời hạn!');
            return;
        }

        d.trangThai = 2; // Move to step 2
        alert('Đã gửi thông báo kiểm tra và hướng dẫn nộp báo cáo cho Đối tượng kiểm tra!');
        openM5Form(id);
        changeM5Step(2, id);
    };

    // --- STEP 2 INTERACTION HELPERS ---
    window.saveM5Step2 = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (!d.danhSachThanhVien || d.danhSachThanhVien.length === 0) {
            alert('Đợt kiểm tra phải có ít nhất một thành viên tham gia!');
            return;
        }
        d.trangThai = 3; // Trong kiểm tra (Tiến hành)
        alert('Đã xác nhận lực lượng tham gia. Chuyển đợt kiểm tra sang trạng thái Trong kiểm tra.');
        openM5Form(id);
        changeM5Step(3, id);
    };

    // --- STEP 3 INTERACTION HELPERS ---
    window.openNopBaoCaoModalM5 = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (!d) return;

        let modalHTML = /* html */`
        <div id="m5-nopbc-modal" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); z-index: 9999; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(4px);">
            <div class="glass-card" style="width: 650px; background: white; padding: 24px; box-shadow: 0 10px 25px rgba(0,0,0,0.2); max-height:90vh; overflow-y:auto;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">
                    <h3 style="font-size: 1.15rem; font-weight: 700; color: var(--primary);"><i class="fa-solid fa-file-arrow-up"></i> Nộp Báo cáo & Tài liệu kèm theo</h3>
                    <button class="icon-btn" onclick="document.getElementById('m5-nopbc-modal').remove()" style="font-size: 1.5rem;">&times;</button>
                </div>
                <div style="display: flex; flex-direction: column; gap: 16px;">
                    <div class="form-group">
                        <label class="form-label">Số hiệu văn bản báo cáo <span style="color:red">*</span></label>
                        <input type="text" id="m5-nop-sobc" class="form-control" placeholder="VD: 150/BC-UBND">
                    </div>
                    <div class="form-group">
                        <label class="form-label">File Báo cáo tổng hợp (.pdf) <span style="color:red">*</span></label>
                        <div style="display:flex; gap:8px;">
                            <input type="text" id="m5-nop-filebc" class="form-control" readonly placeholder="Chọn file báo cáo...">
                            <button class="btn btn-secondary" onclick="document.getElementById('m5-nop-filebc').value = 'bao_cao_chinh_thuc_' + d.id + '.pdf'"><i class="fa-solid fa-upload"></i> Upload</button>
                        </div>
                    </div>

                    <div style="background:rgba(0,0,0,0.01); border:1px solid var(--border-color); padding:16px; border-radius:8px;">
                        <h5 style="margin:0 0 12px 0; font-size:0.9rem; font-weight:700; color:var(--text-main);">Tài liệu, số liệu đính kèm theo đầu mục công việc</h5>
                        ${d.dauMucCongViec.map((dm, index) => `
                            <div class="form-group" style="margin-bottom:12px;">
                                <label class="form-label" style="font-size:0.8rem; font-weight:600; color:#475569;">${index + 1}. ${dm.tenCongViec} <span style="color:red">*</span></label>
                                <div style="display:flex; gap:8px;">
                                    <input type="text" id="m5-nop-dm-${dm.id}" class="form-control" style="font-size:0.85rem;" readonly placeholder="Đính kèm tài liệu cho đầu mục...">
                                    <button class="btn btn-secondary" style="padding: 2px 8px; font-size:0.8rem;" onclick="document.getElementById('m5-nop-dm-${dm.id}').value = 'phu_luc_' + '${dm.id}'.toLowerCase() + '_' + d.id + '.xlsx'"><i class="fa-solid fa-upload"></i> Đính file</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div style="display: flex; justify-content: flex-end; gap: 12px; margin-top: 24px; border-top: 1px solid var(--border-color); padding-top: 16px;">
                    <button class="btn btn-secondary" onclick="document.getElementById('m5-nopbc-modal').remove()">Hủy</button>
                    <button class="btn btn-primary" onclick="saveNopBaoCaoM5('${d.id}')">Gửi báo cáo cho Đoàn kiểm tra</button>
                </div>
            </div>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    };

    window.saveNopBaoCaoM5 = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        const sobc = document.getElementById('m5-nop-sobc').value.trim();
        const filebc = document.getElementById('m5-nop-filebc').value;

        if (!sobc || !filebc) {
            alert('Vui lòng nhập số báo cáo và đính kèm file báo cáo chính!');
            return;
        }

        let taiLieuKemTheo = [];
        for (let dm of d.dauMucCongViec) {
            let fileVal = document.getElementById(`m5-nop-dm-${dm.id}`).value;
            if (!fileVal) {
                alert(`Vui lòng đính kèm file minh chứng cho đầu mục: ${dm.tenCongViec}`);
                return;
            }
            taiLieuKemTheo.push({
                dauMucId: dm.id,
                tenTaiLieu: fileVal,
                file: fileVal
            });
        }

        d.baoCaoKiemTra = {
            soBaoCao: sobc,
            ngayNop: new Date().toISOString().split('T')[0],
            fileBaoCao: filebc,
            taiLieuKemTheo: taiLieuKemTheo
        };

        document.getElementById('m5-nopbc-modal').remove();
        alert('Nộp báo cáo và tài liệu đính kèm thành công!');
        changeM5Step(3, id);
    };

    window.openAddDotNhoModalM5 = function (id) {
        let modalHTML = /* html */`
        <div id="m5-add-dotnho-modal" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); z-index: 9999; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(4px);">
            <div style="background: white; border-radius: 12px; width: 450px; padding: 24px; box-shadow: 0 10px 25px rgba(0,0,0,0.15); border: 1px solid #e2e8f0; position: relative;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                    <h4 style="margin: 0; font-size: 1.15rem; font-weight: 700; color: var(--primary); display:flex; align-items:center; gap:8px;"><i class="fa-solid fa-file-signature"></i> Thêm biên bản làm việc</h4>
                    <button onclick="document.getElementById('m5-add-dotnho-modal').remove()" style="font-size: 1.5rem; border: none; background: none; cursor: pointer; color: #64748b; line-height:1;">&times;</button>
                </div>
                <div style="display: flex; flex-direction: column; gap: 16px; text-align: left;">
                    <div>
                        <label style="display: block; font-size: 0.88rem; font-weight: 600; margin-bottom: 6px; color: #334155;">Mô tả nội dung biên bản:</label>
                        <textarea id="dotnho-noidung" class="form-control" style="width: 100%; height: 90px; font-size: 0.85rem; padding: 8px 12px;" placeholder="Nhập mô tả tóm tắt nội dung làm việc thực tế..."></textarea>
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.88rem; font-weight: 600; margin-bottom: 6px; color: #334155;">Đính kèm file biên bản (.pdf):</label>
                        <div style="display: flex; gap: 8px;">
                            <input type="text" id="dotnho-file" class="form-control" style="font-size: 0.85rem; padding: 6px 12px; flex: 1;" value="bien_ban_lam_viec_thuc_dia.pdf">
                            <button class="btn btn-secondary" style="font-size: 0.8rem; padding: 0 12px; background: #f1f5f9; border: 1px solid #cbd5e1; color: #475569;" onclick="document.getElementById('dotnho-file').value = 'bien_ban_hop_thuc_dia_' + Date.now().toString().slice(-4) + '.pdf'"><i class="fa-solid fa-paperclip"></i> Chọn file</button>
                        </div>
                    </div>
                </div>
                <div style="display: flex; justify-content: flex-end; gap: 12px; margin-top: 24px; border-top: 1px solid #e2e8f0; padding-top: 16px;">
                    <button class="btn btn-secondary" onclick="document.getElementById('m5-add-dotnho-modal').remove()" style="font-size: 0.85rem; padding: 6px 16px;">Hủy</button>
                    <button class="btn btn-primary" onclick="window.saveDotNhoModalM5('${id}')" style="font-size: 0.85rem; padding: 6px 16px; font-weight: 600; background: var(--primary); border-color: var(--primary);">Lưu lại</button>
                </div>
            </div>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    };

    window.saveDotNhoModalM5 = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (!d) return;
        const noiDungEl = document.getElementById('dotnho-noidung');
        const fileEl = document.getElementById('dotnho-file');
        if (!noiDungEl || !noiDungEl.value.trim()) {
            alert('Vui lòng nhập mô tả nội dung biên bản!');
            return;
        }
        if (!d.cacDotNho) d.cacDotNho = [];
        const index = d.cacDotNho.length + 1;
        d.cacDotNho.push({
            id: 'N' + String(index).padStart(2, '0'),
            tieuDe: 'Biên bản làm việc thực tế #' + index,
            thoiGian: new Date().toISOString().split('T')[0],
            noiDung: noiDungEl.value.trim(),
            fileDinhKem: fileEl ? fileEl.value.trim() : ''
        });
        document.getElementById('m5-add-dotnho-modal').remove();
        alert('Thêm biên bản làm việc thực tế thành công!');
        changeM5Step(1, id);
    };

    window.editDotNhoModalM5 = function (id, dotId) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (!d) return;
        let dot = d.cacDotNho.find(x => x.id === dotId);
        if (!dot) return;

        let modalHTML = /* html */`
        <div id="m5-add-dotnho-modal" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); z-index: 9999; display: flex; align-items: center; justify-content: center; backdrop-filter: blur(4px);">
            <div style="background: white; border-radius: 12px; width: 450px; padding: 24px; box-shadow: 0 10px 25px rgba(0,0,0,0.15); border: 1px solid #e2e8f0; position: relative;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                    <h4 style="margin: 0; font-size: 1.15rem; font-weight: 700; color: var(--primary); display:flex; align-items:center; gap:8px;"><i class="fa-solid fa-file-signature"></i> Cập nhật biên bản làm việc</h4>
                    <button onclick="document.getElementById('m5-add-dotnho-modal').remove()" style="font-size: 1.5rem; border: none; background: none; cursor: pointer; color: #64748b; line-height:1;">&times;</button>
                </div>
                <div style="display: flex; flex-direction: column; gap: 16px; text-align: left;">
                    <div>
                        <label style="display: block; font-size: 0.88rem; font-weight: 600; margin-bottom: 6px; color: #334155;">Mô tả nội dung biên bản:</label>
                        <textarea id="dotnho-noidung" class="form-control" style="width: 100%; height: 90px; font-size: 0.85rem; padding: 8px 12px;" placeholder="Nhập mô tả tóm tắt nội dung làm việc thực tế...">${dot.noiDung}</textarea>
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.88rem; font-weight: 600; margin-bottom: 6px; color: #334155;">Đính kèm file biên bản (.pdf):</label>
                        <div style="display: flex; gap: 8px;">
                            <input type="text" id="dotnho-file" class="form-control" style="font-size: 0.85rem; padding: 6px 12px; flex: 1;" value="${dot.fileDinhKem || ''}">
                            <button class="btn btn-secondary" style="font-size: 0.8rem; padding: 0 12px; background: #f1f5f9; border: 1px solid #cbd5e1; color: #475569;" onclick="document.getElementById('dotnho-file').value = 'bien_ban_hop_thuc_dia_' + Date.now().toString().slice(-4) + '.pdf'"><i class="fa-solid fa-paperclip"></i> Chọn file</button>
                        </div>
                    </div>
                </div>
                <div style="display: flex; justify-content: flex-end; gap: 12px; margin-top: 24px; border-top: 1px solid #e2e8f0; padding-top: 16px;">
                    <button class="btn btn-secondary" onclick="document.getElementById('m5-add-dotnho-modal').remove()" style="font-size: 0.85rem; padding: 6px 16px;">Hủy</button>
                    <button class="btn btn-primary" onclick="window.saveEditedDotNhoM5('${id}', '${dotId}')" style="font-size: 0.85rem; padding: 6px 16px; font-weight: 600; background: var(--primary); border-color: var(--primary);">Cập nhật</button>
                </div>
            </div>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    };

    window.saveEditedDotNhoM5 = function (id, dotId) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (!d) return;
        let dot = d.cacDotNho.find(x => x.id === dotId);
        if (!dot) return;
        const noiDungEl = document.getElementById('dotnho-noidung');
        const fileEl = document.getElementById('dotnho-file');
        if (!noiDungEl || !noiDungEl.value.trim()) {
            alert('Vui lòng nhập mô tả nội dung biên bản!');
            return;
        }
        dot.noiDung = noiDungEl.value.trim();
        dot.fileDinhKem = fileEl ? fileEl.value.trim() : '';
        document.getElementById('m5-add-dotnho-modal').remove();
        alert('Cập nhật biên bản làm việc thực tế thành công!');
        changeM5Step(1, id);
    };

    window.deleteDotNhoM5 = function (id, dotId) {
        if (confirm('Bạn có chắc chắn muốn xóa biên bản làm việc thực tế này không?')) {
            let d = mockData.dotKiemTra.find(x => x.id === id);
            if (d && d.cacDotNho) {
                d.cacDotNho = d.cacDotNho.filter(x => x.id !== dotId);
                d.cacDotNho.forEach((dot, idx) => {
                    dot.tieuDe = 'Biên bản làm việc thực tế #' + (idx + 1);
                });
                alert('Đã xóa biên bản làm việc thành công!');
                changeM5Step(1, id);
            }
        }
    };

    window.addCongViecKetLuanM5 = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (d) {
            d.isAddingTaskM5 = true;
            changeM5Step(3, id);
        }
    };

    window.saveInlineTaskM5 = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (!d) return;
        const nameEl = document.getElementById('inline-task-name');
        const deadlineEl = document.getElementById('inline-task-deadline');
        if (!nameEl || !nameEl.value.trim() || !deadlineEl || !deadlineEl.value) {
            alert('Vui lòng nhập đầy đủ tên nhiệm vụ và thời hạn!');
            return;
        }
        if (!d.danhSachCongViecKetLuan) d.danhSachCongViecKetLuan = [];
        const newTaskId = 'CV' + String(d.danhSachCongViecKetLuan.length + 1).padStart(2, '0');
        d.danhSachCongViecKetLuan.push({
            id: newTaskId,
            tenCongViec: nameEl.value.trim(),
            hanHoanThanh: deadlineEl.value,
            trangThai: 'Đang thực hiện'
        });
        d.isAddingTaskM5 = false;
        changeM5Step(3, id);
    };

    window.cancelInlineTaskM5 = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (d) {
            d.isAddingTaskM5 = false;
            changeM5Step(3, id);
        }
    };

    window.uploadMinhChungM5 = function (id, taskId) {
        let file = prompt('Nhập tên file tài liệu minh chứng hoàn thành (.pdf/.zip):', 'minh_chung_hoan_thanh_nhiem_vu.pdf');
        if (file && file.trim()) {
            let d = mockData.dotKiemTra.find(x => x.id === id);
            let t = d.danhSachCongViecKetLuan.find(x => x.id === taskId);
            if (t) {
                t.fileMinhChung = file.trim();
                t.trangThai = 'Hoàn thành';
                alert('Đã đính kèm file minh chứng thành công!');
                changeM5Step(3, id);
            }
        }
    };

    window.saveM5Step3 = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (!d) return;
        const team = mockData.doanKiemTra.find(x => x.id === d.doanKiemTraId);
        const hasReport = (d.baoCaoKiemTra) || (team && team.baoCaoKiemTra);
        if (!hasReport) {
            alert('Đối tượng kiểm tra chưa gửi báo cáo, không thể chuyển sang kết luận!');
            return;
        }
        d.ngayKetThucDot = new Date().toISOString().split('T')[0];
        d.trangThai = 2; // Sau kiểm tra (Dự thảo kết luận)
        alert('Đã kết thúc kiểm tra thực địa. Chuyển trạng thái sang Soạn thảo Dự thảo kết luận.');
        openM5Form(id);
        changeM5Step(2, id);
    };

    window.saveM5DraftReport = function (id, isOfficial) {
        const fileEl = document.getElementById('m5-ws-file-duthao');
        if (!fileEl || !fileEl.value) {
            alert('Vui lòng tải lên hoặc đính kèm file dự thảo kết luận!');
            return;
        }
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (!d) return;

        if (isOfficial) {
            d.fileDuThaoKetLuan = fileEl.value;
            d.ngayGuiDuThao = new Date().toISOString().split('T')[0];
            d.fileDuThaoDraftTemp = '';
            d.isEditingDraft = false;
            alert('Đã gửi Dự thảo kết luận tới Đối tượng kiểm tra thành công!');
        } else {
            d.fileDuThaoDraftTemp = fileEl.value;
            d.isEditingDraft = false;
            alert('Đã lưu nháp file dự thảo kết luận thành công!');
        }
        openM5Form(id);
    };

    window.enableEditM5Draft = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (d) {
            d.isEditingDraft = true;
            openM5Form(id);
        }
    };

    window.cancelEditM5Draft = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (d) {
            d.isEditingDraft = false;
            openM5Form(id);
        }
    };

    // --- STEP 4 INTERACTION HELPERS ---
    window.openUpDraftModalM5 = function (id) {
        let file = prompt('Nhập tên file dự thảo kết luận (hoặc bấm OK để giả lập upload):', 'du_thao_ket_luan_kiem_tra.pdf');
        if (file && file.trim()) {
            let d = mockData.dotKiemTra.find(x => x.id === id);
            d.fileDuThaoKetLuan = file.trim();
            d.ngayGuiDuThao = new Date().toISOString().split('T')[0];
            alert('Đã gửi Dự thảo kết luận tới Đối tượng kiểm tra thành công!');
            changeM5Step(2, id);
        }
    };

    window.openGuiPhanHoiModalM5 = function (id) {
        let ykien = prompt('Nhập ý kiến đóng góp của đơn vị đối với dự thảo kết luận kiểm tra:');
        let file = prompt('Nhập tên file văn bản ý kiến giải trình đóng dấu (.pdf):', 'van_ban_giai_trinh_y_kien.pdf');

        if (ykien && file) {
            let d = mockData.dotKiemTra.find(x => x.id === id);
            d.noiDungPhanHoi = ykien.trim();
            d.fileYkien = file.trim();
            d.ngayDoiTuongPhanHoi = new Date().toISOString().split('T')[0];
            d.gialapKichBan = 'A';
            alert('Đã gửi văn bản ý kiến phản hồi dự thảo kết luận thành công!');
            changeM5Step(2, id);
        }
    };

    window.submitM5PhanHoiDirect = function (id) {
        const textEl = document.getElementById('txt-m5-phan-hoi');
        const fileEl = document.getElementById('file-m5-phan-hoi');
        if (!textEl || !textEl.value.trim()) {
            alert('Vui lòng nhập ý kiến phản hồi!');
            return;
        }
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (!d) return;

        if (!d.danhSachPhanHoi) d.danhSachPhanHoi = [];
        const newPh = {
            id: 'PH_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
            noiDungPhanHoi: textEl.value.trim(),
            fileYkien: fileEl ? (fileEl.value.trim() || 'van_ban_giai_trinh_y_kien.pdf') : 'van_ban_giai_trinh_y_kien.pdf',
            ngayDoiTuongPhanHoi: new Date().toISOString().split('T')[0]
        };
        d.danhSachPhanHoi.push(newPh);

        // Keep fallbacks synced
        d.noiDungPhanHoi = newPh.noiDungPhanHoi;
        d.fileYkien = newPh.fileYkien;
        d.ngayDoiTuongPhanHoi = newPh.ngayDoiTuongPhanHoi;
        d.gialapKichBan = 'A';
        d.isEditingFeedback = false;

        alert('Gửi thêm ý kiến phản hồi chính thức thành công!');
        changeM5Step(2, id);
    };

    window.enableEditM5Feedback = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (d) {
            d.isEditingFeedback = true;
            changeM5Step(2, id);
        }
    };

    window.cancelEditM5Feedback = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (d) {
            d.isEditingFeedback = false;
            changeM5Step(2, id);
        }
    };

    window.simM5Reset = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        d.fileYkien = '';
        d.noiDungPhanHoi = '';
        d.ngayDoiTuongPhanHoi = '';
        d.gialapKichBan = '';
        d.danhSachPhanHoi = [];
        d.isEditingFeedback = false;
        changeM5Step(2, id);
    };

    window.simM5ScenarioA = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        d.gialapKichBan = 'A';
        d.fileYkien = 'van_ban_giai_trinh_y_kien_gialap.pdf';
        d.noiDungPhanHoi = 'Đồng ý với đại đa số nội dung. Đề xuất điều chỉnh thời hạn khắc phục lỗi hệ thống CNTT.';
        d.ngayDoiTuongPhanHoi = new Date().toISOString().split('T')[0];
        d.danhSachPhanHoi = [
            {
                id: 'PH_A',
                noiDungPhanHoi: d.noiDungPhanHoi,
                fileYkien: d.fileYkien,
                ngayDoiTuongPhanHoi: d.ngayDoiTuongPhanHoi
            }
        ];
        d.isEditingFeedback = false;
        alert('Đã giả lập đối tượng gửi phản hồi (Kịch bản A)!');
        changeM5Step(2, id);
    };

    window.simM5ScenarioB = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        d.fileYkien = '';
        d.noiDungPhanHoi = '';
        d.ngayDoiTuongPhanHoi = '';
        d.gialapKichBan = 'B';
        d.danhSachPhanHoi = [];
        d.isEditingFeedback = false;
        alert('Đã giả lập quá 5 ngày không phản hồi (Kịch bản B) - Khóa quyền ý kiến đối tượng!');
        changeM5Step(2, id);
    };

    window.saveM5Step4 = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (!d.fileDuThaoKetLuan) {
            alert('Chưa có dự thảo kết luận được ban hành!');
            return;
        }
        d.trangThai = 3; // Sau kiểm tra (Kết luận chính thức)
        alert('Chuyển sang bước ban hành Kết luận chính thức và Giao việc khắc phục.');
        openM5Form(id);
        changeM5Step(3, id);
    };

    // --- STEP 5 INTERACTION HELPERS ---
    window.openUpKetLuanModalM5 = function (id) {
        let file = prompt('Nhập tên file Quyết định Kết luận kiểm tra chính thức đóng dấu (.pdf):', 'ket_luan_kiem_tra_chinh_thuc_signed.pdf');
        if (file && file.trim()) {
            let d = mockData.dotKiemTra.find(x => x.id === id);
            d.fileKetLuan = file.trim();
            d.ngayBanHanhKetLuanChinhThuc = new Date().toISOString().split('T')[0];
            alert('Ban hành Kết luận kiểm tra chính thức thành công!');
            changeM5Step(3, id);
        }
    };



    window.updateTrangThaiCongViecM5 = function (id, taskId, status) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        let t = d.danhSachCongViecKetLuan.find(x => x.id === taskId);
        if (t) {
            t.trangThai = status;
            alert('Cập nhật trạng thái công việc thành công!');
            changeM5Step(3, id);
        }
    };

    window.showThongBaoFormM5 = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (d) {
            d.isShowingThongBaoFormM5 = true;
            changeM5Step(3, id);
        }
    };

    window.cancelThongBaoFormM5 = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (d) {
            d.isShowingThongBaoFormM5 = false;
            changeM5Step(3, id);
        }
    };

    window.submitThongBaoFormM5 = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (!d) return;
        const evalEl = document.getElementById('final-summary-evaluation');
        const fileEl = document.getElementById('final-summary-file');

        let fileVal = fileEl ? fileEl.value.trim() : '';
        if (!fileVal) {
            alert('Vui lòng đính kèm file thông báo kết quả!');
            return;
        }

        d.fileThongBaoKetQua = fileVal;
        d.ngayGuiThongBaoKetQua = new Date().toISOString().split('T')[0];
        d.danhGiaChungCuaDoan = evalEl ? evalEl.value.trim() : '';
        d.isShowingThongBaoFormM5 = false;

        alert('Đã gửi thông báo kết quả thi hành kết luận kiểm tra thành công!');
        changeM5Step(3, id);
    };

    window.saveDraftThongBaoFormM5 = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        if (!d) return;
        const evalEl = document.getElementById('final-summary-evaluation');
        const fileEl = document.getElementById('final-summary-file');

        d.danhGiaChungDraft = evalEl ? evalEl.value.trim() : '';
        d.fileThongBaoDraft = fileEl ? fileEl.value.trim() : '';
        d.isShowingThongBaoFormM5 = false;

        alert('Đã lưu nháp kết quả thông báo kết luận kiểm tra!');
        changeM5Step(3, id);
    };

    window.completeInspectionM5 = function (id) {
        let d = mockData.dotKiemTra.find(x => x.id === id);
        d.trangThai = 4; // Đã hoàn thành hoàn toàn
        alert('Đã đóng và lưu trữ Đợt kiểm tra hoàn tất!');
        renderModule5View();
    };

    window.rbacRolesPage = window.rbacRolesPage || 1;
    window.changeRbacRolesPage = function (p) { window.rbacRolesPage = p; renderRBACView(); };

    window.rbacPermsPage = window.rbacPermsPage || 1;
    window.changeRbacPermsPage = function (p) { window.rbacPermsPage = p; renderRBACView(); };

    function renderRBACView() {
        const rolesPageSize = 20;
        const totalRoles = mockData.rbac.roles.length;
        const totalRolesPages = Math.ceil(totalRoles / rolesPageSize) || 1;
        if (window.rbacRolesPage > totalRolesPages) window.rbacRolesPage = totalRolesPages;
        const startRolesIndex = (window.rbacRolesPage - 1) * rolesPageSize;
        const paginatedRoles = mockData.rbac.roles.slice(startRolesIndex, startRolesIndex + rolesPageSize);

        let rolesRows = paginatedRoles.map((r, index) => {
            const stt = startRolesIndex + index + 1;
            return `
            <tr>
                <td>${stt}</td>
                <td>${r.name}</td>
                <td><span class="badge-status badge-warning">${r.group}</span></td>
                <td>${r.level}</td>
                <td>${r.domains.join(', ')}</td>
                <td>
                    <button class="icon-btn"><i class="fa-solid fa-pen-to-square"></i></button>
                    <button class="icon-btn" style="color: var(--status-danger)"><i class="fa-solid fa-trash"></i></button>
                </td>
            </tr>
        `}).join('');

        const permsPageSize = 20;
        const totalPerms = mockData.rbac.permissions.length;
        const totalPermsPages = Math.ceil(totalPerms / permsPageSize) || 1;
        if (window.rbacPermsPage > totalPermsPages) window.rbacPermsPage = totalPermsPages;
        const startPermsIndex = (window.rbacPermsPage - 1) * permsPageSize;
        const paginatedPerms = mockData.rbac.permissions.slice(startPermsIndex, startPermsIndex + permsPageSize);

        let permsRows = paginatedPerms.map((p, index) => {
            const stt = startPermsIndex + index + 1;
            return `
            <tr>
                <td>${stt}</td>
                <td>${p.action}</td>
                <td><span class="badge-status badge-warning">${p.requiredGroup}</span></td>
                <td>${p.requiredLevel}</td>
            </tr>
        `}).join('');

        contentWrapper.innerHTML = `
            <div class="glass-card" style="margin-bottom: 24px;">
                <div class="card-header">
                    <div class="card-title">Quản lý Nhóm Quyền (Roles)</div>
                    <button class="btn btn-primary"><i class="fa-solid fa-plus"></i> Thêm Nhóm Quyền</button>
                </div>
                <div class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th style="width: 50px;">STT</th>
                                <th>Tên Nhóm</th>
                                <th>Nhóm (Group)</th>
                                <th>Cấp bậc/Địa phương</th>
                                <th>Lĩnh vực quản lý</th>
                                <th>Thao tác</th>
                            </tr>
                        </thead>
                        <tbody>${rolesRows}</tbody>
                    </table>
                </div>
                ${window.renderPaginationUI(totalRoles, window.rbacRolesPage, rolesPageSize, 'window.changeRbacRolesPage')}
            </div>

            <div class="glass-card">
                <div class="card-header">
                    <div class="card-title">Ma trận Cấp phép (Permissions Matrix)</div>
                </div>
                <div class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th style="width: 50px;">STT</th>
                                <th>Hành động (Action)</th>
                                <th>Nhóm yêu cầu</th>
                                <th>Cấp bậc yêu cầu</th>
                            </tr>
                        </thead>
                        <tbody>${permsRows}</tbody>
                    </table>
                </div>
                ${window.renderPaginationUI(totalPerms, window.rbacPermsPage, permsPageSize, 'window.changeRbacPermsPage')}
            </div>
        `;
    }

    window.wfTransPage = window.wfTransPage || 1;
    window.changeWfTransPage = function (p) { window.wfTransPage = p; renderWorkflowView(); };

    function renderWorkflowView() {
        let stepsHTML = mockData.workflows.steps.map(s => `
            <div style="background: rgba(255,255,255,0.05); border: 1px solid ${s.isStart ? 'var(--status-success)' : s.isEnd ? 'var(--status-danger)' : 'var(--border-color)'}; padding: 16px; border-radius: 8px; min-width: 200px; text-align: center; position: relative;">
                <h4 style="margin-bottom: 8px; color: ${s.isStart ? 'var(--status-success)' : s.isEnd ? 'var(--status-danger)' : 'var(--text-main)'};">${s.name}</h4>
                <div style="font-size: 0.8rem; color: var(--text-muted);"><i class="fa-solid fa-user-gear"></i> ${s.actor}</div>
            </div>
        `).join('<div style="display: flex; align-items: center; padding: 0 16px; color: var(--text-muted);"><i class="fa-solid fa-arrow-right"></i></div>');

        const transPageSize = 20;
        const totalTrans = mockData.workflows.transitions.length;
        const totalTransPages = Math.ceil(totalTrans / transPageSize) || 1;
        if (window.wfTransPage > totalTransPages) window.wfTransPage = totalTransPages;
        const startTransIndex = (window.wfTransPage - 1) * transPageSize;
        const paginatedTrans = mockData.workflows.transitions.slice(startTransIndex, startTransIndex + transPageSize);

        let transRows = paginatedTrans.map((t, index) => {
            let fromStep = mockData.workflows.steps.find(s => s.id === t.from).name;
            let toStep = mockData.workflows.steps.find(s => s.id === t.to).name;
            const stt = startTransIndex + index + 1;
            return `
            <tr>
                <td>${stt}</td>
                <td><strong>${fromStep}</strong></td>
                <td><i class="fa-solid fa-arrow-right" style="color: var(--text-muted)"></i> <strong>${toStep}</strong></td>
                <td><span class="badge-status badge-success">${t.condition}</span></td>
                <td><button class="icon-btn"><i class="fa-solid fa-gear"></i></button></td>
            </tr>
            `;
        }).join('');

        contentWrapper.innerHTML = `
            <div class="glass-card" style="margin-bottom: 24px;">
                <div class="card-header">
                    <div class="card-title">Thiết kế Luồng Xử lý Vướng mắc (Workflow Builder)</div>
                    <div>
                        <button class="btn btn-primary" style="background: transparent; border: 1px solid var(--primary); color: var(--primary)"><i class="fa-solid fa-code-branch"></i> Thêm Điều kiện</button>
                        <button class="btn btn-primary"><i class="fa-solid fa-plus"></i> Thêm Bước (Node)</button>
                    </div>
                </div>
                <div style="display: flex; justify-content: center; padding: 40px 0; overflow-x: auto;">
                    ${stepsHTML}
                </div>
            </div>

            <div class="glass-card">
                <div class="card-header">
                    <div class="card-title">Cấu hình Chuyển trạng thái (Transitions)</div>
                </div>
                <div class="table-container">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th style="width: 50px;">STT</th>
                                <th>Trạng thái hiện tại</th>
                                <th>Chuyển sang</th>
                                <th>Điều kiện kích hoạt (Hành động)</th>
                                <th>Cấu hình Actor</th>
                            </tr>
                        </thead>
                        <tbody>${transRows}</tbody>
                    </table>
                </div>
                ${window.renderPaginationUI(totalTrans, window.wfTransPage, transPageSize, 'window.changeWfTransPage')}
            </div>
        `;
    }
    // ==========================================
    // MODULE 2: THEO DÕI TRIỂN KHAI THI HÀNH VBQPPL
    // ==========================================
    function renderModule2View() {
        contentWrapper.innerHTML = /* html */`
            <div class="glass-card" style="margin-bottom: 24px; display: flex; flex-direction: column; min-height: 600px;">
                <div class="card-header" style="flex-shrink: 0; padding-bottom: 16px; border-bottom: 1px solid var(--border-color);">
                    <div class="card-title">Theo dõi triển khai thi hành VBQPPL</div>
                </div>
                
                <!-- TAB 1: Lĩnh vực trọng tâm -->
                <div id="tab-m2-linhvuc" class="tab-content" style="padding: 24px; display: ${window.m2ActiveSubTab === 'linhvuc' ? 'block' : 'none'};">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 20px;">
                        <div class="search-bar" style="width: 300px;">
                            <i class="fa-solid fa-magnifying-glass"></i>
                            <input type="text" placeholder="Tìm kiếm lĩnh vực..." style="width: 100%;">
                        </div>
                        <button class="btn btn-primary" onclick="addM2LinhVuc()"><i class="fa-solid fa-plus"></i> Thêm Lĩnh vực mới</button>
                    </div>
                    <div class="table-container">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th style="width: 50px;">STT</th>
                                    <th>Tên lĩnh vực</th>
                                    <th>Năm kế hoạch</th>
                                    <th>Ngày ban hành</th>
                                    <th>Ban hành bởi</th>
                                    <th>Mô tả</th>
                                    <th>Đính kèm file</th>
                                    <th>Thao tác</th>
                                </tr>
                            </thead>
                            <tbody id="m2-linhvuc-tbody">
                            </tbody>
                        </table>
                    </div>
                    <div id="m2-linhvuc-pagination"></div>
                </div>

                <!-- TAB 2: Danh mục văn bản -->
                <div id="tab-m2-danhmuc" class="tab-content" style="padding: 24px; display: ${window.m2ActiveSubTab === 'danhmuc' ? 'block' : 'none'};">
                    <div style="display: flex; gap: 16px; margin-bottom: 20px; align-items: center;">
                        <label style="font-weight: 600; color: var(--text-main);">Cơ quan quản lý:</label>
                        <select id="m2-coquan-select" class="form-control" style="width: 300px;" onchange="renderM2DanhMucTable()">
                            <option value="Bộ Tư pháp">Bộ Tư pháp</option>
                            <option value="UBND TP Hà Nội">UBND TP Hà Nội</option>
                            <option value="Bộ Tài nguyên và Môi trường">Bộ Tài nguyên và Môi trường</option>
                        </select>
                        <button class="btn btn-primary" style="margin-left: auto;" onclick="renderM2CreateDanhMucForm()"><i class="fa-solid fa-plus"></i> Thêm mới</button>
                    </div>
                    <div class="table-container">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th style="width: 50px;">STT</th>
                                    <th>Số hiệu danh mục</th>
                                    <th>Mô tả</th>
                                    <th>Ngày lập</th>
                                    <th>Trạng thái</th>
                                    <th>Thao tác</th>
                                </tr>
                            </thead>
                            <tbody id="m2-danhmuc-tbody">
                            </tbody>
                        </table>
                    </div>
                    <div id="m2-danhmuc-pagination"></div>
                </div>

                <!-- TAB 3: Kế hoạch theo dõi -->
                <div id="tab-m2-kehoach" class="tab-content" style="padding: 24px; display: ${(window.m2ActiveSubTab === 'kehoach_coquan' || window.m2ActiveSubTab === 'kehoach_nhan') ? 'block' : 'none'};">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 20px; align-items: flex-start;">
                        <div style="display: flex; gap: 16px; flex-wrap: wrap; flex: 1;">
                            <div class="search-bar" style="width: 320px;">
                                <i class="fa-solid fa-magnifying-glass"></i>
                                <input type="text" id="m2-filter-text" placeholder="Tìm theo tên/số hiệu..." style="width: 100%;" oninput="renderM2KeHoachTable()">
                            </div>
                            <!-- Bộ lọc Từ năm - Đến năm -->
                            <div class="year-range-container" id="m2-year-range-container" style="position: relative; width: 280px;">
                                <input type="text" id="m2-filter-nam-display" class="form-control" placeholder="Từ năm - Đến năm" style="padding-right: 40px; cursor: pointer; text-align: left;" readonly>
                                <i class="fa-regular fa-calendar" id="m2-filter-nam-trigger" style="position: absolute; right: 14px; top: 12px; color: var(--text-muted); cursor: pointer; pointer-events: none;"></i>
                                <div id="m2-filter-nam-dropdown" style="display: none; position: absolute; top: 100%; left: 0; right: 0; z-index: 1000; background: #fff; border: 1px solid var(--border-color); border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); padding: 12px; min-width: 200px;">
                                    <div style="display: flex; gap: 8px; margin-bottom: 12px;">
                                        <div style="flex: 1;">
                                            <label style="font-size: 0.75rem; color: var(--text-muted); font-weight: 500; display: block; margin-bottom: 4px;">Từ năm</label>
                                            <input type="number" id="m2-filter-nam-from" class="form-control" placeholder="2024" style="height: 34px; padding: 4px 8px; font-size: 0.85rem;" oninput="renderM2KeHoachTable()">
                                        </div>
                                        <div style="flex: 1;">
                                            <label style="font-size: 0.75rem; color: var(--text-muted); font-weight: 500; display: block; margin-bottom: 4px;">Đến năm</label>
                                            <input type="number" id="m2-filter-nam-to" class="form-control" placeholder="2026" style="height: 34px; padding: 4px 8px; font-size: 0.85rem;" oninput="renderM2KeHoachTable()">
                                        </div>
                                    </div>
                                    <div style="display: flex; gap: 8px; justify-content: flex-end;">
                                        <button type="button" class="btn btn-secondary" id="m2-filter-nam-clear" style="padding: 4px 8px; font-size: 0.75rem; height: 28px;">Xóa</button>
                                        <button type="button" class="btn btn-primary" id="m2-filter-nam-apply" style="padding: 4px 8px; font-size: 0.75rem; height: 28px;">Áp dụng</button>
                                    </div>
                                </div>
                            </div>
                            <select id="m2-filter-linhvuc" class="form-control" style="width: 280px;" onchange="renderM2KeHoachTable()">
                                <option value="">Tất cả Lĩnh vực</option>
                                <option value="TRONG_TAM">Lĩnh vực trọng tâm liên ngành</option>
                                <option value="KHAC">Khác lĩnh vực trọng tâm liên ngành</option>
                                <option value="LV01">Đất đai</option>
                                <option value="LV02">Công tác chính sách</option>
                                <option value="LV03">An toàn thực phẩm</option>
                                <option value="LV04">Phòng cháy chữa cháy</option>
                                <option value="LV05">Tài nguyên khoáng sản</option>
                                <option value="LV06">Tài nguyên và Môi trường</option>
                                <option value="LV07">Lâm nghiệp</option>
                            </select>

                            <select id="m2-filter-coquan" class="form-control" style="width: 280px;" onchange="renderM2KeHoachTable()">
                                <option value="">Tất cả Cơ quan</option>
                                <option value="Bộ Tư pháp">Bộ Tư pháp</option>
                                <option value="UBND TP Hà Nội">UBND TP Hà Nội</option>
                                <option value="UBND Tỉnh Bắc Ninh">UBND Tỉnh Bắc Ninh</option>
                                <option value="Bộ Tài nguyên và Môi trường">Bộ Tài nguyên và Môi trường</option>
                            </select>
                        </div>
                        <button id="m2-btn-them-kehoach" class="btn btn-primary" onclick="renderM2CreateKeHoachForm()" style="white-space: nowrap; margin-left: 16px;"><i class="fa-solid fa-plus"></i> Thêm Kế hoạch</button>
                    </div>
                    <div class="table-container">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th style="width: 50px;">STT</th>
                                    <th>Số hiệu</th>
                                    <th>Tên kế hoạch</th>
                                    <th>Năm</th>
                                    <th>Lĩnh vực</th>
                                    <th>Cơ quan ban hành</th>
                                    <th>Ngày ban hành</th>
                                    <th>File đính kèm</th>
                                    <th>Thao tác</th>
                                </tr>
                            </thead>
                            <tbody id="m2-kehoach-tbody">
                            </tbody>
                        </table>
                    </div>
                    <div id="m2-kehoach-pagination"></div>
                </div>

                <!-- TAB 4: Cây Kế hoạch Heatmap -->
                <div id="tab-m2-tree" class="tab-content" style="padding: 24px; display: ${window.m2ActiveSubTab === 'tree' ? 'block' : 'none'};">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 20px;">
                        <p style="color: var(--text-muted); margin-bottom: 0;">
                            Trực quan hóa trạng thái khai báo kế hoạch từ TW đến địa phương. Click vào từng Node để xem cấp dưới.
                        </p>
                        <button class="btn btn-primary"><i class="fa-solid fa-download"></i> Xuất Báo Cáo Heatmap</button>
                    </div>
                    <div class="tree-container" id="tree-root"></div>
                </div>
            </div>

            <!-- Modal CSDL Quốc gia -->
            <div id="m2-csdl-modal" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 1000; justify-content: center; align-items: center;">
                <div style="background: #fff; border-radius: 12px; width: 80%; max-width: 900px; max-height: 90vh; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.2);">
                    <div style="padding: 20px 24px; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; background: var(--bg-surface);">
                        <h3 style="margin: 0; color: var(--primary);">Đồng bộ văn bản từ CSDL Quốc gia</h3>
                        <button class="icon-btn" onclick="closeM2CSDLModal()"><i class="fa-solid fa-xmark"></i></button>
                    </div>
                    <div style="padding: 20px 24px; display: flex; gap: 16px; border-bottom: 1px solid var(--border-color); background: #f8fafc;">
                        <select id="csdl-filter-linhvuc" class="form-control" style="flex: 1;" onchange="renderM2CSDLTable()">
                            <option value="">Tất cả Lĩnh vực</option>
                            <option value="Đất đai">Đất đai</option>
                            <option value="Công nghệ thông tin">Công nghệ thông tin</option>
                            <option value="Hành chính - Tư pháp">Hành chính - Tư pháp</option>
                            <option value="Lao động - Thương binh và Xã hội">Lao động - Thương binh và Xã hội</option>
                            <option value="Tài nguyên và Môi trường">Tài nguyên và Môi trường</option>
                            <option value="Lâm nghiệp">Lâm nghiệp</option>
                        </select>
                        <select id="csdl-filter-hieuluc" class="form-control" style="flex: 1;" onchange="renderM2CSDLTable()">
                            <option value="">Tất cả Hiệu lực</option>
                            <option value="Đang có hiệu lực">Đang có hiệu lực</option>
                            <option value="Sắp có hiệu lực">Sắp có hiệu lực</option>
                            <option value="Chưa có hiệu lực">Chưa có hiệu lực</option>
                        </select>
                        <div class="search-bar" style="flex: 1.5;">
                            <i class="fa-solid fa-magnifying-glass"></i>
                            <input type="text" id="csdl-filter-text" placeholder="Tìm số hiệu, tên..." style="width: 100%;" oninput="renderM2CSDLTable()">
                        </div>
                    </div>
                    <div style="padding: 24px; overflow-y: auto; flex: 1;">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th style="width: 40px; text-align: center;"><input type="checkbox" id="csdl-check-all" onclick="toggleM2CSDLCheckAll(this)"></th>
                                    <th style="width: 50px;">STT</th>
                                    <th>Số hiệu</th>
                                    <th>Tên văn bản</th>
                                    <th>Lĩnh vực</th>
                                    <th>Tình trạng hiệu lực</th>
                                </tr>
                            </thead>
                            <tbody id="m2-csdl-tbody">
                            </tbody>
                        </table>
                    </div>
                    <div id="m2-csdl-pagination"></div>
                    <div style="padding: 20px 24px; border-top: 1px solid var(--border-color); display: flex; justify-content: flex-end; gap: 12px; background: var(--bg-surface);">
                        <button class="btn btn-secondary" onclick="closeM2CSDLModal()">Hủy</button>
                        <button class="btn btn-primary" onclick="importM2SelectedCSDL()">Xác nhận Đồng bộ</button>
                    </div>
                </div>
            </div>
        `;

        renderM2LinhVucTable();
        renderM2DanhMucTable();
        renderM2KeHoachTable();

        // Tree rendering logic
        const treeRoot = document.getElementById('tree-root');
        if (treeRoot) {
            function getDynamicTreeData() {
                let lienNganhLVs = mockData.linhVucTrongTam;

                let lvByYear = {};
                lienNganhLVs.forEach(lv => {
                    let y = lv.nam;
                    if (!y) return;
                    if (!lvByYear[y]) lvByYear[y] = [];
                    lvByYear[y].push(lv.id);
                });

                let roots = [];
                for (let y in lvByYear) {
                    let targetLvIds = lvByYear[y];

                    let matchingKeHoach = mockData.keHoachTheoDoi.filter(kh => {
                        return kh.nam == y && targetLvIds.includes(kh.linhVucId);
                    });

                    if (matchingKeHoach.length === 0) continue;

                    let children = matchingKeHoach.map(kh => {
                        let lv = mockData.linhVucTrongTam.find(l => l.id === kh.linhVucId);
                        let lvName = lv ? (Array.isArray(lv.ten) ? lv.ten.join(', ') : lv.ten) : 'Không xác định';
                        return {
                            id: kh.id,
                            name: kh.coQuan,
                            type: kh.diaPhuong === 'TW' ? 'Bo' : 'Tinh',
                            status: 'green',
                            date: kh.ngayBanHanh,
                            linhVuc: lvName,
                            children: []
                        };
                    });

                    roots.push({
                        id: 'ROOT_' + y,
                        name: `Kế hoạch năm ${y} của Thủ tướng Chính phủ`,
                        type: 'TW',
                        status: 'green',
                        date: `${y}-01-01`,
                        children: children
                    });
                }
                return roots;
            }

            const roots = getDynamicTreeData();
            if (roots.length > 0) {
                treeRoot.innerHTML = roots.map(r => generateTreeHTML(r)).join('');
            } else {
                treeRoot.innerHTML = '<div style="padding: 24px; text-align: center; color: var(--text-muted);">Không có kế hoạch liên ngành nào được tìm thấy.</div>';
            }
            const toggles = treeRoot.querySelectorAll('.tree-toggle');
            toggles.forEach(t => {
                t.parentElement.addEventListener('click', function (e) {
                    e.stopPropagation();
                    const node = this.parentElement;
                    node.classList.toggle('expanded');
                    const icon = this.querySelector('i');
                    if (node.classList.contains('expanded')) {
                        icon.classList.remove('fa-chevron-right');
                        icon.classList.add('fa-chevron-down');
                    } else {
                        icon.classList.remove('fa-chevron-down');
                        icon.classList.add('fa-chevron-right');
                    }
                });
            });
        }

        // Initialize M2 Year Range dropdown listeners
        setTimeout(() => {
            const m2YearContainer = document.getElementById('m2-year-range-container');
            const m2YearDisplay = document.getElementById('m2-filter-nam-display');
            const m2YearDropdown = document.getElementById('m2-filter-nam-dropdown');
            const m2YearFrom = document.getElementById('m2-filter-nam-from');
            const m2YearTo = document.getElementById('m2-filter-nam-to');
            const m2YearClear = document.getElementById('m2-filter-nam-clear');
            const m2YearApply = document.getElementById('m2-filter-nam-apply');

            if (m2YearDisplay && m2YearDropdown) {
                m2YearDisplay.addEventListener('click', (e) => {
                    e.stopPropagation();
                    m2YearDropdown.style.display = m2YearDropdown.style.display === 'none' ? 'block' : 'none';
                });

                m2YearApply.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const from = m2YearFrom.value.trim();
                    const to = m2YearTo.value.trim();
                    if (from && to) {
                        m2YearDisplay.value = `${from} - ${to}`;
                    } else if (from) {
                        m2YearDisplay.value = `Từ ${from}`;
                    } else if (to) {
                        m2YearDisplay.value = `Đến ${to}`;
                    } else {
                        m2YearDisplay.value = '';
                    }
                    m2YearDropdown.style.display = 'none';
                    renderM2KeHoachTable();
                });

                m2YearClear.addEventListener('click', (e) => {
                    e.stopPropagation();
                    m2YearFrom.value = '';
                    m2YearTo.value = '';
                    m2YearDisplay.value = '';
                    m2YearDropdown.style.display = 'none';
                    renderM2KeHoachTable();
                });

                document.addEventListener('click', function closeM2YearDropdown(e) {
                    if (!document.contains(m2YearContainer)) {
                        document.removeEventListener('click', closeM2YearDropdown);
                        return;
                    }
                    if (!m2YearContainer.contains(e.target)) {
                        m2YearDropdown.style.display = 'none';
                    }
                });
            }
        }, 0);

        // Switch to default/active tab
        switchModule2Tab(window.m2ActiveSubTab || 'linhvuc');
    };

    window.switchModule2Tab = function (tabId) {
        window.m2ActiveSubTab = tabId;
        
        // Hide all tabs
        document.querySelectorAll('#tab-m2-linhvuc, #tab-m2-danhmuc, #tab-m2-kehoach, #tab-m2-tree').forEach(el => el.style.display = 'none');
        
        // Show target tab
        let htmlTabId = tabId;
        if (tabId === 'kehoach_coquan' || tabId === 'kehoach_nhan') {
            htmlTabId = 'kehoach';
        }
        const activeTabEl = document.getElementById(`tab-m2-${htmlTabId}`);
        if (activeTabEl) activeTabEl.style.display = 'block';

        // Submenu items will only be highlighted when explicitly clicked via sidebar

        // Update page title
        const parentNav = document.getElementById('nav-module2');
        const subItemActive = document.querySelector(`#submenu-module2 .submenu-item[data-sub="${tabId}"]`);
        if (parentNav && subItemActive) {
            const parentTitle = parentNav.querySelector('span').innerText;
            const subTitle = subItemActive.innerText.trim();
            pageTitle.innerText = `${parentTitle} › ${subTitle}`;
        }

        // Trigger loading table data
        if (tabId === 'linhvuc' && window.renderM2LinhVucTable) window.renderM2LinhVucTable();
        if ((tabId === 'kehoach_coquan' || tabId === 'kehoach_nhan') && window.renderM2KeHoachTable) window.renderM2KeHoachTable();
        if (tabId === 'danhmuc' && window.renderM2DanhMucTable) window.renderM2DanhMucTable();
    };

    // ==========================================
    // LOGIC TAB 1: Lĩnh vực trọng tâm
    // ==========================================
    window.m2LinhVucPage = window.m2LinhVucPage || 1;
    window.changeM2LinhVucPage = function (p) { window.m2LinhVucPage = p; renderM2LinhVucTable(); };
    window.renderM2LinhVucTable = function () {
        const tbody = document.getElementById('m2-linhvuc-tbody');
        if (!tbody) return;
        const pageSize = 20;
        const totalItems = mockData.linhVucTrongTam.length;
        const totalPages = Math.ceil(totalItems / pageSize) || 1;
        if (window.m2LinhVucPage > totalPages) window.m2LinhVucPage = totalPages;
        const startIndex = (window.m2LinhVucPage - 1) * pageSize;
        const paginatedData = mockData.linhVucTrongTam.slice(startIndex, startIndex + pageSize);

        tbody.innerHTML = paginatedData.map((lv, index) => {
            const stt = startIndex + index + 1;
            const tenStr = Array.isArray(lv.ten) ? lv.ten.map(t => `<span class="badge-status" style="background: rgba(0,0,0,0.05); color: var(--text-main); margin-right: 4px; margin-bottom: 4px; display: inline-block;">${t}</span>`).join('') : `<span class="badge-status" style="background: rgba(0,0,0,0.05); color: var(--text-main);">${lv.ten}</span>`;
            const fileStr = (lv.files && lv.files.length > 0) ? lv.files.map(f => `<div style="font-size:0.85rem;"><i class="fa-solid fa-file-pdf" style="color: #dc2626;"></i> ${f}</div>`).join('') : '<span style="color: var(--text-muted); font-size: 0.85rem;">Chưa đính kèm</span>';
            return /* html */`
            <tr>
                <td>${stt}</td>
                <td>${tenStr}</td>
                <td><span class="badge-status badge-success">${lv.nam || 'N/A'}</span></td>
                <td>${lv.ngayBanHanh ? formatDate(lv.ngayBanHanh) : ''}</td>
                <td>${lv.banHanhBoi || ''}</td>
                <td>${lv.moTa || ''}</td>
                <td>${fileStr}</td>
                <td style="white-space: nowrap;">
                    <div class="action-btn-group">
                        <button class="btn-action btn-action-view" title="Xem chi tiết" onclick="alert('Tính năng Xem chi tiết đang phát triển')"><i class="fa-solid fa-eye"></i></button>
                        <button class="btn-action btn-action-edit" title="Sửa" onclick="event.stopPropagation(); renderM2CreateLinhVucForm('${lv.id}')"><i class="fa-solid fa-pen-to-square"></i></button>
                        <button class="btn-action btn-action-delete" title="Xóa" onclick="event.stopPropagation(); if(confirm('Xác nhận xóa lĩnh vực?')) { deleteM2LinhVuc('${lv.id}') }"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </td>
            </tr>
            `;
        }).join('');
        const pagUI = document.getElementById('m2-linhvuc-pagination');
        if (pagUI) pagUI.innerHTML = window.renderPaginationUI(totalItems, window.m2LinhVucPage, pageSize, 'window.changeM2LinhVucPage');
    };

    window.addM2LinhVuc = function () {
        renderM2CreateLinhVucForm();
    };

    window.renderM2CreateLinhVucForm = function (id = null) {
        const isEdit = id != null;
        let lvData = null;
        if (isEdit) {
            lvData = mockData.linhVucTrongTam.find(l => l.id === id);
        }

        const availableDomains = [
            "Đất đai",
            "An toàn thực phẩm",
            "Công tác chính sách",
            "Phòng cháy chữa cháy",
            "Tài nguyên khoáng sản",
            "Công nghệ thông tin",
            "Bảo hiểm xã hội",
            "Tài nguyên và Môi trường",
            "Lâm nghiệp"
        ];

        contentWrapper.innerHTML = /* html */`
            <div class="glass-card" style="max-width: 800px; margin: 0 auto;">
                <div class="card-header">
                    <div class="card-title"><i class="fa-solid fa-arrow-left" style="cursor: pointer; margin-right: 12px; color: var(--text-muted);" onclick="renderModule2View(); switchModule2Tab('linhvuc');"></i> ${isEdit ? 'Cập nhật' : 'Thêm'} Lĩnh vực trọng tâm</div>
                </div>
                <div style="padding: 24px;">
                    <div class="form-group">
                        <label class="form-label">Tên lĩnh vực <span style="color:red">*</span> (Chọn nhiều)</label>
                        <div class="multi-select" id="lvSelector">
                            <div class="multi-select-control">
                                <div class="pill-container" id="selectedLVs"></div>
                                <input type="text" id="lvSearch" class="multi-select-input" placeholder="Tìm theo tên lĩnh vực..." autocomplete="off">
                                <span class="multi-select-arrow"><i class="fa-solid fa-chevron-down"></i></span>
                            </div>
                            <div class="dropdown-list" id="lvResults"></div>
                        </div>
                        <small style="color: var(--text-muted); display:block; margin-top: 4px;">Chọn một hoặc nhiều lĩnh vực, click vào lĩnh vực để chọn, click dấu x để bỏ.</small>
                    </div>
                    <div style="display: flex; gap: 20px;">
                        <div class="form-group" style="flex: 1;">
                            <label class="form-label">Năm kế hoạch <span style="color:red">*</span></label>
                            <input type="number" id="m2-lv-nam" class="form-control" value="${lvData && lvData.nam ? lvData.nam : new Date().getFullYear()}" />
                        </div>
                        <div class="form-group" style="flex: 1;">
                            <label class="form-label">Ngày ban hành</label>
                            <div style="position: relative; display: flex; align-items: center;">
                                <input id="m2-lv-ngay-display" type="text" class="form-control" placeholder="dd/mm/yyyy" style="padding-right: 40px;" value="${lvData && lvData.ngayBanHanh ? formatDate(lvData.ngayBanHanh) : ''}">
                                <input id="m2-lv-ngay" type="date" lang="vi" style="position: absolute; right: 0; top: 0; bottom: 0; width: 40px; height: 100%; opacity: 0; cursor: pointer; z-index: 2;" value="${lvData ? lvData.ngayBanHanh : ''}" onclick="try{this.showPicker()}catch(e){}">
                                <i class="fa-regular fa-calendar" style="position: absolute; right: 14px; color: var(--text-muted); z-index: 1; pointer-events: none;"></i>
                            </div>
                        </div>
                        <div class="form-group" style="flex: 1;">
                            <label class="form-label">Ban hành bởi</label>
                            <input type="text" id="m2-lv-banhanh" class="form-control" placeholder="Ví dụ: Thủ tướng Chính phủ" value="${lvData && lvData.banHanhBoi ? lvData.banHanhBoi : ''}" />
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Mô tả</label>
                        <textarea id="m2-lv-mota" class="form-control" rows="3" placeholder="Nhập mô tả...">${lvData && lvData.moTa ? lvData.moTa : ''}</textarea>
                    </div>
                    <div class="form-group" style="margin-top: 24px;">
                        <label class="form-label">Đính kèm file (PDF/Word, có thể chọn nhiều)</label>
                        <div id="m2-lv-dropzone" style="border: 2px dashed var(--primary); background: rgba(29,78,216,0.02); padding: 32px 16px; text-align: center; border-radius: 8px; cursor: pointer;">
                            <i class="fa-solid fa-file-arrow-up" style="font-size: 2.5rem; color: var(--primary); margin-bottom: 16px;"></i>
                            <p style="margin: 0; font-weight: 500; color: var(--text-main);">Click hoặc kéo thả các file vào đây</p>
                        </div>
                        <input type="file" id="m2-lv-file-input" accept=".pdf,.doc,.docx" multiple style="display: none;">
                        <div id="m2-lv-file-display" style="margin-top: 12px; display: flex; flex-direction: column; gap: 8px;">
                        </div>
                    </div>
                    
                    <div style="display: flex; justify-content: flex-end; gap: 12px; margin-top: 32px; border-top: 1px solid var(--border-color); padding-top: 24px;">
                        <button class="btn btn-secondary" onclick="renderModule2View(); switchModule2Tab('linhvuc');">Hủy</button>
                        <button class="btn btn-primary" onclick="saveM2LinhVuc()"><i class="fa-solid fa-floppy-disk"></i> Lưu</button>
                    </div>
                </div>
            </div>
        `;

        let selectedDomains = lvData && lvData.ten ? (Array.isArray(lvData.ten) ? [...lvData.ten] : [lvData.ten]) : [];

        function initLvSelector(domains) {
            const selector = document.getElementById('lvSelector');
            if (!selector) return;

            const searchInput = selector.querySelector('#lvSearch');
            const resultsContainer = selector.querySelector('#lvResults');
            const selectedContainer = selector.querySelector('#selectedLVs');

            const normalizeText = (text) => text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').trim();

            const renderPills = () => {
                selectedContainer.innerHTML = selectedDomains.map(d => {
                    return `<span class="pill" data-id="${d}">${d} <button type="button" class="remove-pill" data-id="${d}" aria-label="Xóa">×</button></span>`;
                }).join('');

                selectedContainer.querySelectorAll('.remove-pill').forEach(btn => {
                    btn.addEventListener('click', (event) => {
                        event.stopPropagation();
                        const id = btn.dataset.id;
                        selectedDomains = selectedDomains.filter(item => item !== id);
                        renderPills();
                        renderResults(searchInput.value);
                    });
                });
            };

            const renderResults = (query = '') => {
                const normalized = normalizeText(query);
                const filtered = domains.filter(d => {
                    return normalized === '' || normalizeText(d).includes(normalized);
                });

                if (filtered.length === 0) {
                    resultsContainer.innerHTML = '<div class="dropdown-item empty">Không tìm thấy lĩnh vực</div>';
                    return;
                }

                resultsContainer.innerHTML = filtered.map(d => {
                    const isSelected = selectedDomains.includes(d);
                    return `
                        <div class="dropdown-item${isSelected ? ' selected' : ''}" data-id="${d}">
                            <div>${d}</div>
                            <span class="item-tag">${isSelected ? 'Đã chọn' : 'Chọn'}</span>
                        </div>
                    `;
                }).join('');

                resultsContainer.querySelectorAll('.dropdown-item').forEach(item => {
                    item.addEventListener('click', (event) => {
                        event.stopPropagation();
                        const id = item.dataset.id;
                        if (!selectedDomains.includes(id)) {
                            selectedDomains.push(id);
                            renderPills();
                            renderResults(searchInput.value);
                            searchInput.focus();
                        }
                    });
                });
            };

            searchInput.addEventListener('input', (event) => {
                resultsContainer.style.display = 'block';
                renderResults(event.target.value);
            });

            searchInput.addEventListener('focus', () => {
                resultsContainer.style.display = 'block';
                renderResults(searchInput.value);
            });

            document.addEventListener('click', (event) => {
                if (!selector.contains(event.target)) {
                    resultsContainer.style.display = 'none';
                }
            });

            const arrow = selector.querySelector('.multi-select-arrow');
            if (arrow) {
                arrow.addEventListener('click', (event) => {
                    event.stopPropagation();
                    if (resultsContainer.style.display === 'block') {
                        resultsContainer.style.display = 'none';
                    } else {
                        resultsContainer.style.display = 'block';
                        renderResults(searchInput.value);
                        searchInput.focus();
                    }
                });
            }
        }

        initLvSelector(availableDomains);

        const dropzone = document.getElementById('m2-lv-dropzone');
        const fileInput = document.getElementById('m2-lv-file-input');
        const fileDisplay = document.getElementById('m2-lv-file-display');

        let selectedFiles = lvData && lvData.files ? [...lvData.files] : [];
        if (selectedFiles.length > 0) {
            setTimeout(renderFiles, 0);
        }

        if (dropzone && fileInput) {
            dropzone.addEventListener('click', () => fileInput.click());
            fileInput.addEventListener('change', (e) => {
                if (e.target.files.length > 0) {
                    Array.from(e.target.files).forEach(file => {
                        selectedFiles.push(file.name);
                    });
                    renderFiles();
                }
            });
        }

        function renderFiles() {
            fileDisplay.innerHTML = selectedFiles.map((fname, idx) => {
                let icon = fname.endsWith('.pdf') ? 'fa-file-pdf' : 'fa-file-word';
                let color = fname.endsWith('.pdf') ? '#dc2626' : '#2563eb';
                return `<div style="padding: 8px 12px; background: rgba(0,0,0,0.02); border: 1px solid var(--border-color); border-radius: 6px; display: inline-flex; align-items: center; justify-content: space-between;"><div style="display: flex; align-items: center; gap: 8px;"><i class="fa-solid ${icon}" style="color: ${color};"></i> <span>${fname}</span></div> <button class="icon-btn" style="color: red; padding: 0;" onclick="removeLvFile(${idx})"><i class="fa-solid fa-xmark"></i></button></div>`;
            }).join('');
        }

        window.removeLvFile = function (idx) {
            selectedFiles.splice(idx, 1);
            renderFiles();
        };

        window.saveM2LinhVuc = function () {
            const nam = document.getElementById('m2-lv-nam').value;
            const ngay = document.getElementById('m2-lv-ngay').value;
            const banHanh = document.getElementById('m2-lv-banhanh').value.trim();
            const moTa = document.getElementById('m2-lv-mota').value.trim();

            if (selectedDomains.length === 0 || !nam) {
                alert('Vui lòng chọn ít nhất một lĩnh vực và nhập năm kế hoạch!');
                return;
            }

            if (isEdit) {
                lvData.ten = [...selectedDomains];
                lvData.nam = parseInt(nam);
                lvData.ngayBanHanh = ngay;
                lvData.banHanhBoi = banHanh;
                lvData.moTa = moTa;
                lvData.files = [...selectedFiles];
                alert('Đã cập nhật Lĩnh vực thành công!');
            } else {
                const newId = 'LV' + String(mockData.linhVucTrongTam.length + 1).padStart(2, '0');
                mockData.linhVucTrongTam.push({
                    id: newId,
                    ten: [...selectedDomains], // Array of strings
                    nam: parseInt(nam),
                    ngayBanHanh: ngay,
                    banHanhBoi: banHanh,
                    moTa: moTa,
                    files: [...selectedFiles]
                });
                alert('Đã thêm Lĩnh vực thành công!');
            }
            renderModule2View();
            switchModule2Tab('linhvuc');
        };

        const m2LvNgayInput = document.getElementById('m2-lv-ngay');
        const m2LvNgayDisplay = document.getElementById('m2-lv-ngay-display');
        if (m2LvNgayInput && m2LvNgayDisplay) {
            m2LvNgayInput.addEventListener('change', (event) => {
                m2LvNgayDisplay.value = formatDate(event.target.value);
            });
            m2LvNgayDisplay.addEventListener('blur', (event) => {
                const parsed = parseDateInput(event.target.value);
                if (parsed && parsed.includes('/')) {
                    const parts = parsed.split('/');
                    if (parts.length === 3) {
                        m2LvNgayInput.value = `${parts[2]}-${parts[1]}-${parts[0]}`;
                        m2LvNgayDisplay.value = parsed;
                    }
                }
            });
        }
    };

    window.deleteM2LinhVuc = function (id) {
        if (confirm('Bạn có chắc chắn muốn xóa Lĩnh vực này?')) {
            mockData.linhVucTrongTam = mockData.linhVucTrongTam.filter(lv => lv.id !== id);
            renderM2LinhVucTable();
        }
    };

    // ==========================================
    // LOGIC TAB 2: Danh mục văn bản & CSDL
    // ==========================================
    window.m2DanhMucPage = window.m2DanhMucPage || 1;
    window.changeM2DanhMucPage = function (p) { window.m2DanhMucPage = p; renderM2DanhMucTable(); };
    window.renderM2DanhMucTable = function () {
        const tbody = document.getElementById('m2-danhmuc-tbody');
        const coquan = document.getElementById('m2-coquan-select').value;
        if (!tbody) return;

        let filtered = mockData.danhMucTheoDoi.filter(dm => dm.coQuan === coquan);
        if (filtered.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: var(--text-muted); padding: 30px;">Chưa có danh mục nào của cơ quan này.</td></tr>';
            const pagUI = document.getElementById('m2-danhmuc-pagination');
            if (pagUI) pagUI.innerHTML = '';
            return;
        }

        const pageSize = 20;
        const totalItems = filtered.length;
        const totalPages = Math.ceil(totalItems / pageSize) || 1;
        if (window.m2DanhMucPage > totalPages) window.m2DanhMucPage = totalPages;
        const startIndex = (window.m2DanhMucPage - 1) * pageSize;
        const paginatedData = filtered.slice(startIndex, startIndex + pageSize);

        tbody.innerHTML = paginatedData.map((dm, index) => {
            const stt = startIndex + index + 1;
            let badgeClass = dm.trangThai === 'Đã ban hành' ? 'badge-success' : 'badge-warning';
            return `
            <tr>
                <td>${stt}</td>
                <td><strong>${dm.soHieu}</strong></td>
                <td>${dm.moTa}</td>
                <td>${formatDate(dm.ngayLap)}</td>
                <td><span class="badge-status ${badgeClass}">${dm.trangThai}</span></td>
                <td style="white-space: nowrap;">
                    <div class="action-btn-group">
                        <button class="btn-action btn-action-view" title="Xem" onclick="renderM2CreateDanhMucForm('${dm.id}', true)"><i class="fa-solid fa-eye"></i></button>
                        <button class="btn-action btn-action-edit" title="Sửa" onclick="renderM2CreateDanhMucForm('${dm.id}')"><i class="fa-solid fa-pen-to-square"></i></button>
                        <button class="btn-action btn-action-delete" title="Xóa" onclick="deleteM2DanhMuc('${dm.id}')"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </td>
            </tr>
            `;
        }).join('');
        const pagUI = document.getElementById('m2-danhmuc-pagination');
        if (pagUI) pagUI.innerHTML = window.renderPaginationUI(totalItems, window.m2DanhMucPage, pageSize, 'window.changeM2DanhMucPage');
    };

    window.deleteM2DanhMuc = function (id) {
        if (confirm('Bạn có chắc chắn muốn xóa Danh mục này?')) {
            mockData.danhMucTheoDoi = mockData.danhMucTheoDoi.filter(dm => dm.id !== id);
            renderM2DanhMucTable();
        }
    };

    let selectedCsdlIds = [];
    window.openM2CSDLModal = function () {
        selectedCsdlIds = [];
        document.getElementById('m2-csdl-modal').style.display = 'flex';
        document.getElementById('csdl-filter-linhvuc').value = '';
        document.getElementById('csdl-filter-hieuluc').value = '';
        document.getElementById('csdl-filter-text').value = '';
        document.getElementById('csdl-check-all').checked = false;
        renderM2CSDLTable();
    };

    window.closeM2CSDLModal = function () {
        document.getElementById('m2-csdl-modal').style.display = 'none';
    };

    window.m2CSDLPage = window.m2CSDLPage || 1;
    window.changeM2CSDLPage = function (p) { window.m2CSDLPage = p; renderM2CSDLTable(); };
    window.renderM2CSDLTable = function () {
        const tbody = document.getElementById('m2-csdl-tbody');
        const lvFilter = document.getElementById('csdl-filter-linhvuc').value;
        const hlFilter = document.getElementById('csdl-filter-hieuluc').value;
        const textFilter = document.getElementById('csdl-filter-text').value.toLowerCase();

        let filtered = mockData.csdlQuocGia.filter(vb => {
            if (lvFilter && vb.linhVuc !== lvFilter) return false;
            if (hlFilter && vb.hieuLuc !== hlFilter) return false;
            if (textFilter && !vb.soHieu.toLowerCase().includes(textFilter) && !vb.ten.toLowerCase().includes(textFilter)) return false;
            return true;
        });

        const pageSize = 20;
        const totalItems = filtered.length;
        const totalPages = Math.ceil(totalItems / pageSize) || 1;
        if (window.m2CSDLPage > totalPages) window.m2CSDLPage = totalPages;
        const startIndex = (window.m2CSDLPage - 1) * pageSize;
        const paginatedData = filtered.slice(startIndex, startIndex + pageSize);

        tbody.innerHTML = paginatedData.map((vb, index) => {
            const stt = startIndex + index + 1;
            const hieuLucClass = vb.hieuLuc === 'Đang có hiệu lực' ? 'badge-success' : vb.hieuLuc === 'Sắp có hiệu lực' ? 'badge-warning' : 'badge-danger';
            const isChecked = selectedCsdlIds.includes(vb.id) ? 'checked' : '';
            return `
            <tr>
                <td style="text-align: center;"><input type="checkbox" class="csdl-checkbox" value="${vb.id}" ${isChecked} onchange="toggleM2CSDLSingle(this)"></td>
                <td>${stt}</td>
                <td><strong>${vb.soHieu}</strong></td>
                <td>${vb.ten}</td>
                <td>${vb.linhVuc}</td>
                <td><span class="badge-status ${hieuLucClass}">${vb.hieuLuc}</span></td>
            </tr>
            </tr>
            `;
        }).join('');
        const pagUI = document.getElementById('m2-csdl-pagination');
        if (pagUI) pagUI.innerHTML = window.renderPaginationUI(totalItems, window.m2CSDLPage, pageSize, 'window.changeM2CSDLPage');
    };

    window.toggleM2CSDLCheckAll = function (el) {
        const checkboxes = document.querySelectorAll('.csdl-checkbox');
        selectedCsdlIds = [];
        checkboxes.forEach(cb => {
            cb.checked = el.checked;
            if (el.checked) selectedCsdlIds.push(cb.value);
        });
    };

    window.toggleM2CSDLSingle = function (el) {
        if (el.checked) {
            selectedCsdlIds.push(el.value);
        } else {
            selectedCsdlIds = selectedCsdlIds.filter(id => id !== el.value);
            document.getElementById('csdl-check-all').checked = false;
        }
    };

    window.importM2SelectedCSDL = function () {
        if (selectedCsdlIds.length === 0) {
            alert('Vui lòng chọn ít nhất một văn bản!');
            return;
        }
        const coquan = document.getElementById('m2-coquan-select').value;
        const today = new Date().toISOString().split('T')[0];

        selectedCsdlIds.forEach(vid => {
            // Check if already exists
            const exists = mockData.danhMucTheoDoi.find(dm => dm.coQuan === coquan && dm.vanBanId === vid);
            if (!exists) {
                mockData.danhMucTheoDoi.push({
                    id: 'DM_NEW_' + Math.random().toString(36).substr(2, 9),
                    coQuan: coquan,
                    vanBanId: vid,
                    linhVucId: 'LV01', // Default assigned for demo
                    ngayThem: today
                });
            }
        });
        closeM2CSDLModal();
        renderM2DanhMucTable();
        alert(`Đã thêm thành công ${selectedCsdlIds.length} văn bản vào danh mục theo dõi!`);
    };

    window.removeM2DanhMuc = function (id) {
        if (confirm('Bạn có chắc chắn muốn xóa văn bản này khỏi danh mục theo dõi?')) {
            mockData.danhMucTheoDoi = mockData.danhMucTheoDoi.filter(dm => dm.id !== id);
            renderM2DanhMucTable();
        }
    };

    // ==========================================
    // LOGIC TAB 3: Kế hoạch theo dõi
    // ==========================================
    window.m2KeHoachPage = window.m2KeHoachPage || 1;
    window.changeM2KeHoachPage = function (p) { window.m2KeHoachPage = p; renderM2KeHoachTable(); };
    window.renderM2KeHoachTable = function () {
        const tbody = document.getElementById('m2-kehoach-tbody');
        if (!tbody) return;

        // Get filter values
        const textFilter = document.getElementById('m2-filter-text') ? document.getElementById('m2-filter-text').value.toLowerCase() : '';
        const fromYearStr = document.getElementById('m2-filter-nam-from') ? document.getElementById('m2-filter-nam-from').value : '';
        const toYearStr = document.getElementById('m2-filter-nam-to') ? document.getElementById('m2-filter-nam-to').value : '';
        const linhVucFilter = document.getElementById('m2-filter-linhvuc') ? document.getElementById('m2-filter-linhvuc').value : '';
        const diaPhuongFilter = document.getElementById('m2-filter-diaphuong') ? document.getElementById('m2-filter-diaphuong').value : '';
        const coQuanFilter = document.getElementById('m2-filter-coquan') ? document.getElementById('m2-filter-coquan').value : '';

        // Apply filters
        let filtered = mockData.keHoachTheoDoi.filter(kh => {
            // Filter by sub-menu: kehoach_coquan or kehoach_nhan
            if (window.m2ActiveSubTab === 'kehoach_coquan') {
                if (kh.coQuan !== mockData.currentUser.agency) return false;
            } else if (window.m2ActiveSubTab === 'kehoach_nhan') {
                if (kh.coQuan === mockData.currentUser.agency) return false;
                const matchesTask = (kh.danhSachCongViec || []).some(task => 
                    task.donViChuTri === mockData.currentUser.agency || 
                    task.donViPhoiHop === mockData.currentUser.agency
                );
                if (!matchesTask) return false;
            }

            if (fromYearStr && kh.nam && kh.nam < parseInt(fromYearStr)) return false;
            if (toYearStr && kh.nam && kh.nam > parseInt(toYearStr)) return false;
            if (linhVucFilter) {
                const isFocusDomain = (linhVucId) => {
                    const focusIds = new Set(mockData.linhVucTrongTam.map(lv => lv.id));
                    const focusNames = new Set();
                    mockData.linhVucTrongTam.forEach(lv => {
                        if (Array.isArray(lv.ten)) {
                            lv.ten.forEach(t => focusNames.add(t.toLowerCase().trim()));
                        } else if (typeof lv.ten === 'string') {
                            focusNames.add(lv.ten.toLowerCase().trim());
                        }
                    });

                    const checkSingle = (id) => {
                        if (!id) return false;
                        if (focusIds.has(id)) return true;
                        if (focusNames.has(id.toLowerCase().trim())) return true;
                        const lvObj = mockData.linhVucTrongTam.find(lv => lv.id === id);
                        if (lvObj) return true;
                        return false;
                    };

                    if (Array.isArray(linhVucId)) {
                        return linhVucId.some(id => checkSingle(id));
                    }
                    return checkSingle(linhVucId);
                };

                if (linhVucFilter === 'TRONG_TAM') {
                    if (!isFocusDomain(kh.linhVucId)) return false;
                } else if (linhVucFilter === 'KHAC') {
                    if (isFocusDomain(kh.linhVucId)) return false;
                } else {
                    if (Array.isArray(kh.linhVucId)) {
                        if (!kh.linhVucId.includes(linhVucFilter)) return false;
                    } else {
                        if (kh.linhVucId !== linhVucFilter) return false;
                    }
                }
            }
            if (coQuanFilter && kh.coQuan !== coQuanFilter) return false;
            if (textFilter && !kh.soHieu.toLowerCase().includes(textFilter) && !kh.ten.toLowerCase().includes(textFilter)) return false;
            return true;
        });

        const pageSize = 20;
        const totalItems = filtered.length;
        const totalPages = Math.ceil(totalItems / pageSize) || 1;
        if (window.m2KeHoachPage > totalPages) window.m2KeHoachPage = totalPages;
        const startIndex = (window.m2KeHoachPage - 1) * pageSize;
        const paginatedData = filtered.slice(startIndex, startIndex + pageSize);

        tbody.innerHTML = paginatedData.map((kh, index) => {
            const stt = startIndex + index + 1;
            const lvStr = (Array.isArray(kh.linhVucId) ? kh.linhVucId : (kh.linhVucId ? [kh.linhVucId] : [])).map(id => {
                const lv = mockData.linhVucTrongTam.find(l => l.id === id);
                if (!lv) return '';
                let ten = Array.isArray(lv.ten) ? lv.ten[0] : lv.ten; // just show first ten or joined
                return `<span class="badge-status" style="background: rgba(0,0,0,0.05); color: var(--text-main); margin-right: 4px; margin-bottom: 4px; display: inline-block;">${ten}</span>`;
            }).join('');
            return /* html */`
            <tr>
                <td>${stt}</td>
                <td><strong>${kh.soHieu}</strong></td>
                <td>${kh.ten}</td>
                <td><span class="badge-status badge-success">${kh.nam || 'N/A'}</span></td>
                <td>${lvStr}</td>
                <td>${kh.coQuan}</td>
                <td>${formatDate(kh.ngayBanHanh)}</td>
                <td><a href="#" style="color: var(--primary); text-decoration: none;" onclick="event.preventDefault(); window.openFileViewer('${kh.file}')"><i class="fa-solid fa-file-pdf"></i> ${kh.file || 'Chưa đính kèm'}</a></td>
                <td style="white-space: nowrap;">
                    <div class="action-btn-group">
                        <button class="btn-action btn-action-view" title="Xem chi tiết" onclick="alert('Tính năng Xem chi tiết đang phát triển')"><i class="fa-solid fa-eye"></i></button>
                        ${window.m2ActiveSubTab !== 'kehoach_nhan' ? `
                            <button class="btn-action btn-action-edit" title="Sửa" onclick="event.stopPropagation(); renderM2CreateKeHoachForm('${kh.id}')"><i class="fa-solid fa-pen-to-square"></i></button>
                            <button class="btn-action btn-action-delete" title="Xóa" onclick="event.stopPropagation(); if(confirm('Xác nhận xóa kế hoạch?')) { deleteM2KeHoach('${kh.id}') }"><i class="fa-solid fa-trash"></i></button>
                        ` : ''}
                    </div>
                </td>
            </tr>
            `;
        }).join('');

        const addBtn = document.getElementById('m2-btn-them-kehoach');
        if (addBtn) {
            addBtn.style.display = window.m2ActiveSubTab === 'kehoach_nhan' ? 'none' : 'block';
        }

        const pagUI = document.getElementById('m2-kehoach-pagination');
        if (pagUI) pagUI.innerHTML = window.renderPaginationUI(totalItems, window.m2KeHoachPage, pageSize, 'window.changeM2KeHoachPage');
    };

    window.renderM2CreateKeHoachForm = function (id = null) {
        const isEdit = id != null;
        let kh = null;
        if (isEdit) {
            kh = mockData.keHoachTheoDoi.find(k => k.id === id);
        }

        contentWrapper.innerHTML = /* html */`
            <div class="glass-card">
                <div class="card-header">
                    <div class="card-title"><i class="fa-solid fa-arrow-left" style="cursor: pointer; margin-right: 12px; color: var(--text-muted);" onclick="renderModule2View(); switchModule2Tab('kehoach');"></i> ${isEdit ? 'Cập nhật' : 'Thêm'} Kế hoạch theo dõi</div>
                </div>
                <div style="padding: 24px;">
                    <div class="form-group">
                        <label class="form-label">Tên kế hoạch <span style="color:red">*</span></label>
                        <input type="text" id="m2-kh-ten" class="form-control" placeholder="Ví dụ: Kế hoạch theo dõi năm 2026..." value="${kh ? kh.ten : ''}" />
                    </div>
                    <div style="display: flex; gap: 20px;">
                        <div class="form-group" style="flex: 1;">
                            <label class="form-label">Số hiệu <span style="color:red">*</span></label>
                            <input type="text" id="m2-kh-sohieu" class="form-control" placeholder="Ví dụ: 123/KH-UBND" value="${kh ? kh.soHieu : ''}" />
                        </div>
                        <div class="form-group" style="flex: 1;">
                            <label class="form-label">Năm kế hoạch <span style="color:red">*</span></label>
                            <input type="number" id="m2-kh-nam" class="form-control" placeholder="Ví dụ: 2026" value="${kh && kh.nam ? kh.nam : new Date().getFullYear()}" />
                        </div>
                    </div>
                    <div style="display: flex; gap: 20px;">
                        <div class="form-group" style="flex: 1;">
                            <label class="form-label">Ngày ban hành</label>
                            <div style="position: relative; display: flex; align-items: center;">
                                <input id="m2-kh-ngay-display" type="text" class="form-control" placeholder="dd/mm/yyyy" style="padding-right: 40px;" value="${kh && kh.ngayBanHanh ? formatDate(kh.ngayBanHanh) : ''}">
                                <input id="m2-kh-ngay" type="date" lang="vi" style="position: absolute; right: 10px; width: 24px; height: 24px; opacity: 0; cursor: pointer; z-index: 2;" value="${kh ? kh.ngayBanHanh : ''}">
                                <i class="fa-regular fa-calendar" style="position: absolute; right: 14px; color: var(--text-muted); z-index: 1; pointer-events: none;"></i>
                            </div>
                        </div>
                        <div class="form-group" style="flex: 1;">
                            <label class="form-label">Cơ quan ban hành <span style="color:red">*</span></label>
                            <select id="m2-kh-coquan" class="form-control">
                                <option ${kh && kh.coQuan === 'Bộ Tư pháp' ? 'selected' : ''}>Bộ Tư pháp</option>
                                <option ${kh && kh.coQuan === 'UBND TP Hà Nội' ? 'selected' : (!kh ? 'selected' : '')}>UBND TP Hà Nội</option>
                                <option ${kh && kh.coQuan === 'UBND Tỉnh Bắc Ninh' ? 'selected' : ''}>UBND Tỉnh Bắc Ninh</option>
                            </select>
                        </div>
                    </div>
                    <div style="display: flex; gap: 20px;">
                        <div class="form-group" style="flex: 1;">
                            <label class="form-label">Lĩnh vực trọng tâm (Chọn nhiều)</label>
                            <div class="multi-select" id="m2KhLvSelector">
                                <div class="multi-select-control">
                                    <div class="pill-container" id="m2KhSelectedLVs"></div>
                                    <input type="text" id="m2KhLvSearch" class="multi-select-input" placeholder="Tìm theo tên lĩnh vực..." autocomplete="off">
                                    <span class="multi-select-arrow"><i class="fa-solid fa-chevron-down"></i></span>
                                </div>
                                <div class="dropdown-list" id="m2KhLvResults"></div>
                            </div>
                            <small style="color: var(--text-muted); display:block; margin-top: 4px;">Chọn một hoặc nhiều lĩnh vực.</small>
                        </div>
                    </div>
                    <div class="form-group" style="margin-top: 24px;">
                        <label class="form-label">File đính kèm (PDF/Word) <span style="color:red">*</span></label>
                        <div id="m2-dropzone" style="border: 2px dashed var(--primary); background: rgba(29,78,216,0.02); padding: 32px 16px; text-align: center; border-radius: 8px; cursor: pointer;">
                            <i class="fa-solid fa-file-arrow-up" style="font-size: 2.5rem; color: var(--primary); margin-bottom: 16px;"></i>
                            <p style="margin: 0; font-weight: 500; color: var(--text-main);">Click hoặc kéo thả file Kế hoạch vào đây</p>
                            <p style="margin: 8px 0 0 0; font-size: 0.85rem; color: var(--text-muted);">Hỗ trợ định dạng .PDF, .DOC, .DOCX (Tối đa 10MB)</p>
                        </div>
                        <input type="file" id="m2-file-input" accept=".pdf,.doc,.docx" style="display: none;">
                        <div id="m2-file-display" style="margin-top: 12px;">
                            ${kh && kh.file ? `<div style="padding: 8px 12px; background: rgba(0,0,0,0.02); border: 1px solid var(--border-color); border-radius: 6px; display: inline-flex; align-items: center; gap: 8px;"><i class="fa-solid fa-file-pdf" style="color: #dc2626;"></i> <span>${kh.file}</span></div>` : ''}
                        </div>
                    </div>

                    <div class="form-group" style="margin-top: 24px;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                            <label class="form-label" style="margin-bottom: 0;">Danh sách đầu công việc <span style="color:red">*</span></label>
                            <button class="btn btn-primary" style="padding: 4px 12px; font-size: 0.85rem;" onclick="addTaskRow()"><i class="fa-solid fa-plus"></i> Thêm công việc</button>
                        </div>
                        <div class="table-container" style="overflow: visible;">
                            <table class="data-table compact" id="tasksTable">
                                <thead>
                                    <tr>
                                        <th style="min-width: 180px;">Nội dung công việc</th>
                                        <th style="min-width: 120px;">Thời hạn</th>
                                        <th style="min-width: 120px;">Chủ trì</th>
                                        <th style="width: 180px; min-width: 180px;">Phối hợp</th>
                                        <th style="min-width: 130px;">Phân loại</th>
                                        <th style="min-width: 120px;">Trạng thái</th>
                                        <th style="min-width: 130px;">Minh chứng</th>
                                        <th style="min-width: 120px;">Ghi chú</th>
                                        <th style="width: 40px;"></th>
                                    </tr>
                                </thead>
                                <tbody id="tasksBody">
                                    <tr>
                                        <td><input type="text" class="form-control" placeholder="Nhập nội dung..."></td>
                                        <td><input type="date" class="form-control"></td>
                                        <td>
                                            <select class="form-control">
                                                <option>Chọn đơn vị</option>
                                                <option>Vụ Pháp chế</option>
                                                <option>Sở Tư pháp</option>
                                                <option>Cục KTVB&TCTHPL</option>
                                                <option>Văn phòng UBND</option>
                                            </select>
                                        </td>
                                        <td style="width: 180px; max-width: 180px; overflow: visible;">
                                            <div class="custom-dropdown" style="position: relative; width: 100%; max-width: 100%;">
                                                <button type="button" class="form-control dropdown-trigger" style="text-align: left; width: 100%; display: flex; align-items: center; justify-content: space-between;" onclick="const menu = this.nextElementSibling; menu.style.display = menu.style.display === 'block' ? 'none' : 'block'; event.stopPropagation();" title="Chọn đơn vị...">
                                                    <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1; padding-right: 4px; display: block;">Chọn đơn vị...</span>
                                                    <i class="fa-solid fa-chevron-down" style="font-size: 0.8rem; color: var(--text-muted); flex-shrink: 0;"></i>
                                                </button>
                                                <div class="dropdown-menu" style="display: none; position: absolute; top: 100%; left: 0; right: 0; z-index: 1000; background: #fff; border: 1px solid var(--border-color); border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); padding: 12px; min-width: 220px; box-sizing: border-box;">
                                                    <label style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; cursor: pointer; font-size: 0.9rem; font-weight: 600; color: var(--primary);"><input type="checkbox" value="Tất cả đơn vị" class="phoi-hop-item" onclick="window.togglePhoiHop(this, event)"> <span>Tất cả đơn vị</span></label>
                                                    <label style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; cursor: pointer; font-size: 0.9rem; font-weight: normal; color: var(--text-main);"><input type="checkbox" value="Sở Tài chính" class="phoi-hop-item" onclick="window.togglePhoiHop(this, event)"> <span>Sở Tài chính</span></label>
                                                    <label style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; cursor: pointer; font-size: 0.9rem; font-weight: normal; color: var(--text-main);"><input type="checkbox" value="Sở Nội vụ" class="phoi-hop-item" onclick="window.togglePhoiHop(this, event)"> <span>Sở Nội vụ</span></label>
                                                    <label style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; cursor: pointer; font-size: 0.9rem; font-weight: normal; color: var(--text-main);"><input type="checkbox" value="Sở Kế hoạch và Đầu tư" class="phoi-hop-item" onclick="window.togglePhoiHop(this, event)"> <span>Sở Kế hoạch và Đầu tư</span></label>
                                                    <label style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px; cursor: pointer; font-size: 0.9rem; font-weight: normal; color: var(--text-main);"><input type="checkbox" value="Sở Tư pháp" class="phoi-hop-item" onclick="window.togglePhoiHop(this, event)"> <span>Sở Tư pháp</span></label>
                                                    <label style="display: flex; align-items: center; gap: 8px; margin-bottom: 0; cursor: pointer; font-size: 0.9rem; font-weight: normal; color: var(--text-main);"><input type="checkbox" value="Sở Xây dựng" class="phoi-hop-item" onclick="window.togglePhoiHop(this, event)"> <span>Sở Xây dựng</span></label>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <select class="form-control">
                                                <option>Ban hành văn bản chi tiết</option>
                                                <option>Giải thích Hiến pháp, luật, nghị quyết</option>
                                                <option>Phổ biến, giáo dục pháp luật</option>
                                                <option>Hướng dẫn áp dụng</option>
                                                <option>Tập huấn chuyên môn</option>
                                                <option>Kiểm tra, Rà soát</option>
                                                <option>Pháp điển</option>
                                                <option>Khác</option>
                                            </select>
                                        </td>
                                        <td>
                                            <select class="form-control">
                                                <option>Khởi tạo</option>
                                                <option>Đang thực hiện</option>
                                                <option>Hoàn thành</option>
                                            </select>
                                        </td>
                                        <td>
                                            <input type="file" class="form-control" style="font-size: 0.8rem; padding: 4px;">
                                        </td>
                                        <td><input type="text" class="form-control" placeholder="Ghi chú..."></td>
                                        <td style="text-align: center;">
                                            <button class="icon-btn" style="color: var(--status-danger);" onclick="this.closest('tr').remove()"><i class="fa-solid fa-trash"></i></button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    
                    <div style="display: flex; justify-content: flex-end; gap: 12px; margin-top: 32px; border-top: 1px solid var(--border-color); padding-top: 24px;">
                        <button class="btn btn-secondary" onclick="renderModule2View(); switchModule2Tab('kehoach');">Hủy</button>
                        <button class="btn btn-primary" onclick="saveM2KeHoach('${id || ''}')"><i class="fa-solid fa-floppy-disk"></i> Lưu Kế hoạch</button>
                    </div>
                </div>
            </div>
        `;

        // Handle File Input visually
        const dropzone = document.getElementById('m2-dropzone');
        const fileInput = document.getElementById('m2-file-input');
        const fileDisplay = document.getElementById('m2-file-display');

        if (dropzone && fileInput) {
            dropzone.addEventListener('click', () => fileInput.click());
            fileInput.addEventListener('change', (e) => {
                if (e.target.files.length > 0) {
                    const file = e.target.files[0];
                    let icon = file.name.endsWith('.pdf') ? 'fa-file-pdf' : 'fa-file-word';
                    let color = file.name.endsWith('.pdf') ? '#dc2626' : '#2563eb';
                    fileDisplay.innerHTML = `<div style="padding: 8px 12px; background: rgba(0,0,0,0.02); border: 1px solid var(--border-color); border-radius: 6px; display: inline-flex; align-items: center; gap: 8px;"><i class="fa-solid ${icon}" style="color: ${color};"></i> <span>${file.name}</span> <span style="font-size: 0.75rem; color: var(--text-muted);">(${(file.size / 1024).toFixed(1)} KB)</span></div>`;
                }
            });
        }
        const m2KhNgayInput = document.getElementById('m2-kh-ngay');
        const m2KhNgayDisplay = document.getElementById('m2-kh-ngay-display');
        if (m2KhNgayInput && m2KhNgayDisplay) {
            m2KhNgayInput.addEventListener('change', (event) => {
                m2KhNgayDisplay.value = formatDate(event.target.value);
            });
            m2KhNgayDisplay.addEventListener('blur', (event) => {
                const parsed = parseDateInput(event.target.value);
                if (parsed && parsed.includes('/')) {
                    const parts = parsed.split('/');
                    if (parts.length === 3) {
                        m2KhNgayInput.value = `${parts[2]}-${parts[1]}-${parts[0]}`;
                        m2KhNgayDisplay.value = parsed;
                    }
                }
            });
        }

        window.m2KhSelectedDomains = kh && kh.linhVucId ? (Array.isArray(kh.linhVucId) ? [...kh.linhVucId] : [kh.linhVucId]) : [];

        function initM2KhLvSelector() {
            const selector = document.getElementById('m2KhLvSelector');
            if (!selector) return;

            const searchInput = selector.querySelector('#m2KhLvSearch');
            const resultsContainer = selector.querySelector('#m2KhLvResults');
            const selectedContainer = selector.querySelector('#m2KhSelectedLVs');
            const domains = mockData.linhVucTrongTam;

            const normalizeText = (text) => {
                if (Array.isArray(text)) text = text.join(' ');
                return text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').trim();
            };

            const renderPills = () => {
                selectedContainer.innerHTML = window.m2KhSelectedDomains.map(id => {
                    const item = domains.find(d => d.id === id);
                    if (!item) return '';
                    let ten = Array.isArray(item.ten) ? item.ten[0] : item.ten;
                    return `<span class="pill" data-id="${item.id}">${ten} <button type="button" class="remove-pill" data-id="${item.id}" aria-label="Xóa">×</button></span>`;
                }).join('');

                selectedContainer.querySelectorAll('.remove-pill').forEach(btn => {
                    btn.addEventListener('click', (event) => {
                        event.stopPropagation();
                        const id = btn.dataset.id;
                        window.m2KhSelectedDomains = window.m2KhSelectedDomains.filter(item => item !== id);
                        renderPills();
                        renderResults(searchInput.value);
                    });
                });
            };

            const renderResults = (query = '') => {
                const normalized = normalizeText(query);
                const filtered = domains.filter(d => {
                    let ten = Array.isArray(d.ten) ? d.ten.join(' ') : d.ten;
                    return normalized === '' || normalizeText(ten).includes(normalized);
                });

                if (filtered.length === 0) {
                    resultsContainer.innerHTML = '<div class="dropdown-item empty">Không tìm thấy lĩnh vực</div>';
                    return;
                }

                resultsContainer.innerHTML = filtered.map(d => {
                    const isSelected = window.m2KhSelectedDomains.includes(d.id);
                    let ten = Array.isArray(d.ten) ? d.ten.join(', ') : d.ten;
                    return `
                        <div class="dropdown-item${isSelected ? ' selected' : ''}" data-id="${d.id}">
                            <div>${ten}</div>
                            <span class="item-tag">${isSelected ? 'Đã chọn' : 'Chọn'}</span>
                        </div>
                    `;
                }).join('');

                resultsContainer.querySelectorAll('.dropdown-item').forEach(item => {
                    item.addEventListener('click', (event) => {
                        event.stopPropagation();
                        const id = item.dataset.id;
                        if (!window.m2KhSelectedDomains.includes(id)) {
                            window.m2KhSelectedDomains.push(id);
                            renderPills();
                            renderResults(searchInput.value);
                            searchInput.focus();
                        }
                    });
                });
            };

            searchInput.addEventListener('input', (event) => {
                resultsContainer.style.display = 'block';
                renderResults(event.target.value);
            });

            searchInput.addEventListener('focus', () => {
                resultsContainer.style.display = 'block';
                renderResults(searchInput.value);
            });

            document.addEventListener('click', (event) => {
                if (!selector.contains(event.target)) {
                    resultsContainer.style.display = 'none';
                }
            });

            const arrow = selector.querySelector('.multi-select-arrow');
            if (arrow) {
                arrow.addEventListener('click', (event) => {
                    event.stopPropagation();
                    if (resultsContainer.style.display === 'block') {
                        resultsContainer.style.display = 'none';
                    } else {
                        resultsContainer.style.display = 'block';
                        renderResults(searchInput.value);
                        searchInput.focus();
                    }
                });
            }

            renderPills();
        }

        initM2KhLvSelector();

    };

    window.renderM2CreateDanhMucForm = function (id = null, isView = false) {
        const isEdit = id != null;
        let dm = null;
        if (isEdit) dm = mockData.danhMucTheoDoi.find(x => x.id === id);

        contentWrapper.innerHTML = /* html */`
            <style>
                .excel-table th, .excel-table td {
                    padding: 8px;
                    font-size: 0.9rem;
                    vertical-align: middle;
                    color: var(--text-main);
                }
                .excel-textarea {
                    width: 100%;
                    height: 100%;
                    min-height: 80px;
                    border: none;
                    resize: vertical;
                    padding: 8px;
                    font-family: inherit;
                    font-size: 0.9rem;
                    background: transparent;
                    outline: none;
                    box-sizing: border-box;
                    color: var(--text-main);
                }
                .excel-textarea:focus {
                    background: #fff;
                    box-shadow: inset 0 0 0 2px var(--primary);
                }
            </style>
            <div class="glass-card" style="max-width: 100%; margin: 0 auto; margin-bottom: 24px;">
                <div class="card-header">
                    <div class="card-title"><i class="fa-solid fa-arrow-left" style="cursor: pointer; margin-right: 12px; color: var(--text-muted);" onclick="renderModule2View(); switchModule2Tab('danhmuc');"></i> ${isView ? 'Xem chi tiết' : (isEdit ? 'Cập nhật' : 'Thêm mới')} DMVB trọng tâm liên ngành</div>
                </div>
                <div style="padding: 24px;">
                    <div style="display: flex; gap: 20px;">
                        <div class="form-group" style="flex: 1;">
                            <label class="form-label">Số hiệu danh mục</label>
                            <input type="text" id="m2-dm-sohieu" class="form-control" placeholder="Ví dụ: 01/DM-UBND" value="${dm ? dm.soHieu : ''}" ${isView ? 'disabled' : ''} />
                        </div>
                        <div class="form-group" style="flex: 2;">
                            <label class="form-label">Mô tả</label>
                            <input type="text" id="m2-dm-mota" class="form-control" placeholder="Mô tả danh mục..." value="${dm ? dm.moTa : ''}" ${isView ? 'disabled' : ''} />
                        </div>
                        <div class="form-group" style="flex: 1;">
                            <label class="form-label">Ngày lập</label>
                            <div style="position: relative; display: flex; align-items: center;">
                                <input id="m2-dm-ngay-display" type="text" class="form-control" placeholder="dd/mm/yyyy" style="padding-right: 40px;" value="${formatDate(dm ? dm.ngayLap : new Date().toISOString().split('T')[0])}" ${isView ? 'disabled' : ''}>
                                <input id="m2-dm-ngay" type="date" lang="vi" style="position: absolute; right: 10px; width: 24px; height: 24px; opacity: 0; cursor: pointer; z-index: 2;" value="${dm ? dm.ngayLap : new Date().toISOString().split('T')[0]}" ${isView ? 'disabled' : ''}>
                                <i class="fa-regular fa-calendar" style="position: absolute; right: 14px; color: var(--text-muted); z-index: 1; pointer-events: none;"></i>
                            </div>
                        </div>
                    </div>
                    
                    <hr style="border: 0; border-top: 1px solid var(--border-color); margin: 24px 0;">

                    <h4 style="color: var(--primary); margin-bottom: 16px;">Danh mục văn bản được đồng bộ từ CSDL quốc gia về pháp luật</h4>
                    
                    <div style="display: flex; gap: 16px; margin-bottom: 16px;">
                        <select id="m2-csdl-filter-linhvuc" class="form-control" style="flex: 1;" onchange="renderM2CSDLSelectionTable()">
                            <option value="">Tất cả Lĩnh vực</option>
                            <option value="Đất đai">Đất đai</option>
                            <option value="Công nghệ thông tin">Công nghệ thông tin</option>
                            <option value="Hành chính - Tư pháp">Hành chính - Tư pháp</option>
                            <option value="Lao động - Thương binh và Xã hội">Lao động - Thương binh và Xã hội</option>
                            <option value="Tài nguyên và Môi trường">Tài nguyên và Môi trường</option>
                            <option value="Lâm nghiệp">Lâm nghiệp</option>
                        </select>
                        <select id="m2-csdl-filter-coquan" class="form-control" style="flex: 1;" onchange="renderM2CSDLSelectionTable()">
                            <option value="">Tất cả Cơ quan ban hành</option>
                            <option value="Quốc hội">Quốc hội</option>
                            <option value="Chính phủ">Chính phủ</option>
                            <option value="Thủ tướng Chính phủ">Thủ tướng Chính phủ</option>
                            <option value="Bộ Tư pháp">Bộ Tư pháp</option>
                            <option value="Bộ Tài nguyên và Môi trường">Bộ Tài nguyên và Môi trường</option>
                        </select>
                        <select id="m2-csdl-filter-hieuluc" class="form-control" style="flex: 1;" onchange="renderM2CSDLSelectionTable()">
                            <option value="">Tất cả Trạng thái</option>
                            <option value="Đang có hiệu lực">Đang có hiệu lực</option>
                            <option value="Hết hiệu lực 1 phần">Hết hiệu lực 1 phần</option>
                            <option value="Chưa có hiệu lực">Chưa có hiệu lực</option>
                        </select>
                    </div>

                    <div class="table-container" style="max-height: 300px; overflow-y: auto; margin-bottom: 32px; border: 1px solid var(--border-color);">
                        <table class="data-table" style="margin: 0;">
                            <thead style="position: sticky; top: 0; z-index: 10;">
                                <tr>
                                    <th style="width: 40px; text-align: center;"><input type="checkbox" id="m2-csdl-check-all" onclick="toggleM2CSDLSelectionAll(this)"></th>
                                    <th style="width: 50px;">STT</th>
                                    <th>Số hiệu</th>
                                    <th>Tên văn bản</th>
                                    <th>Lĩnh vực</th>
                                    <th>Trạng thái</th>
                                </tr>
                            </thead>
                            <tbody id="m2-csdl-selection-tbody">
                            </tbody>
                        </table>
                    </div>
                    <div id="m2-csdl-selection-pagination" style="margin-bottom: 32px;"></div>

                    <h4 style="color: var(--primary); margin-bottom: 16px;">Chi tiết danh mục văn bản</h4>
                    
                    <div class="table-container" style="overflow-x: auto;">
                        <table class="data-table excel-table" style="min-width: 1200px; border-collapse: collapse;">
                            <thead>
                                <tr>
                                    <th style="width: 50px; text-align: center; border: 1px solid var(--border-color); background: #f1f5f9;">STT</th>
                                    <th style="width: 250px; border: 1px solid var(--border-color); background: #f1f5f9; text-align: center;">Tên văn bản<br>quy phạm pháp luật</th>
                                    <th style="width: 200px; border: 1px solid var(--border-color); background: #f1f5f9; text-align: center;">Nội dung liên quan</th>
                                    <th style="width: 200px; border: 1px solid var(--border-color); background: #f1f5f9; text-align: center;">Nội dung giao quy định chi tiết<br>(nếu có)</th>
                                    <th style="width: 200px; border: 1px solid var(--border-color); background: #f1f5f9; text-align: center;">Tên văn bản quy định chi tiết<br>(nếu có)</th>
                                    <th style="width: 200px; border: 1px solid var(--border-color); background: #f1f5f9; text-align: center;">Nội dung giao địa phương<br>ban hành theo thẩm quyền<br>(nếu có)</th>
                                    <th style="width: 150px; border: 1px solid var(--border-color); background: #f1f5f9; text-align: center;">Ghi chú</th>
                                </tr>
                                <tr>
                                    <th style="text-align: center; border: 1px solid var(--border-color); background: #f8fafc; font-weight: normal;">(1)</th>
                                    <th style="text-align: center; border: 1px solid var(--border-color); background: #f8fafc; font-weight: normal;">(2)</th>
                                    <th style="text-align: center; border: 1px solid var(--border-color); background: #f8fafc; font-weight: normal;">(3)</th>
                                    <th style="text-align: center; border: 1px solid var(--border-color); background: #f8fafc; font-weight: normal;">(4)</th>
                                    <th style="text-align: center; border: 1px solid var(--border-color); background: #f8fafc; font-weight: normal;">(5)</th>
                                    <th style="text-align: center; border: 1px solid var(--border-color); background: #f8fafc; font-weight: normal;">(6)</th>
                                    <th style="text-align: center; border: 1px solid var(--border-color); background: #f8fafc; font-weight: normal;">(7)</th>
                                </tr>
                            </thead>
                            <tbody id="m2-excel-tbody">
                            </tbody>
                        </table>
                    </div>

                    <div style="display: flex; justify-content: flex-end; gap: 12px; margin-top: 32px; border-top: 1px solid var(--border-color); padding-top: 24px;">
                        <button class="btn btn-secondary" onclick="renderModule2View(); switchModule2Tab('danhmuc');">${isView ? 'Đóng' : 'Hủy'}</button>
                        ${!isView ? `<button class="btn btn-secondary" onclick="saveM2DanhMuc('Nháp', '${id || ''}')"><i class="fa-solid fa-file-lines"></i> Lưu nháp</button>
                        <button class="btn btn-primary" onclick="saveM2DanhMuc('Đã ban hành', '${id || ''}')"><i class="fa-solid fa-check"></i> Lưu và Ban hành</button>` : ''}
                    </div>
                </div>
            </div>
        `;

        const ngayInput = document.getElementById('m2-dm-ngay');
        const ngayDisplay = document.getElementById('m2-dm-ngay-display');
        if (ngayInput && ngayDisplay) {
            ngayInput.addEventListener('change', (e) => {
                ngayDisplay.value = formatDate(e.target.value);
            });
            ngayDisplay.addEventListener('blur', (e) => {
                const parsed = parseDateInput(e.target.value);
                if (parsed && parsed.includes('/')) {
                    const p = parsed.split('/');
                    if (p.length === 3) {
                        ngayInput.value = `${p[2]}-${p[1]}-${p[0]}`;
                        ngayDisplay.value = parsed;
                    }
                }
            });
        }

        window.m2SelectedCSDLIds = dm ? [...dm.vanBanList] : [];
        window.m2CSDLSelectionPage = 1;
        window.changeM2CSDLSelectionPage = function (p) { window.m2CSDLSelectionPage = p; window.renderM2CSDLSelectionTable(); };

        window.renderM2CSDLSelectionTable = function () {
            const tbody = document.getElementById('m2-csdl-selection-tbody');
            const linhVucFilter = document.getElementById('m2-csdl-filter-linhvuc').value;
            const coQuanFilter = document.getElementById('m2-csdl-filter-coquan').value;
            const hieuLucFilter = document.getElementById('m2-csdl-filter-hieuluc').value;

            let filtered = mockData.csdlQuocGia.filter(vb => {
                if (linhVucFilter && vb.linhVuc !== linhVucFilter) return false;
                if (coQuanFilter && vb.coQuanBanHanh !== coQuanFilter) return false;
                if (hieuLucFilter && vb.hieuLuc !== hieuLucFilter) return false;
                return true;
            });

            const pageSize = 20;
            const totalItems = filtered.length;
            const totalPages = Math.ceil(totalItems / pageSize) || 1;
            if (window.m2CSDLSelectionPage > totalPages) window.m2CSDLSelectionPage = totalPages;
            const startIndex = (window.m2CSDLSelectionPage - 1) * pageSize;
            const paginatedData = filtered.slice(startIndex, startIndex + pageSize);

            tbody.innerHTML = paginatedData.map((vb, index) => {
                let badgeClass = vb.hieuLuc === 'Đang có hiệu lực' ? 'badge-success' :
                    vb.hieuLuc === 'Chưa có hiệu lực' || vb.hieuLuc === 'Sắp có hiệu lực' ? 'badge-warning' : 'badge-danger';

                let isChecked = window.m2SelectedCSDLIds.includes(vb.id) ? 'checked' : '';
                const stt = startIndex + index + 1;

                return /* html */`
                <tr>
                    <td style="text-align: center;">
                        <input type="checkbox" class="csdl-row-check" value="${vb.id}" ${isChecked} ${isView ? 'disabled' : ''} onchange="handleM2CSDLCheckboxChange(this, '${vb.id}')">
                    </td>
                    <td>${stt}</td>
                    <td><strong>${vb.soHieu}</strong></td>
                    <td>${vb.ten}</td>
                    <td>${vb.linhVuc}</td>
                    <td><span class="badge-status ${badgeClass}">${vb.hieuLuc}</span></td>
                </tr>
                </tr>
                `;
            }).join('');

            const pagUI = document.getElementById('m2-csdl-selection-pagination');
            if (pagUI) pagUI.innerHTML = window.renderPaginationUI(totalItems, window.m2CSDLSelectionPage, pageSize, 'window.changeM2CSDLSelectionPage');

            updateCSDLCheckAllState();
        };

        window.handleM2CSDLCheckboxChange = function (cb, id) {
            if (cb.checked) {
                if (!window.m2SelectedCSDLIds.includes(id)) window.m2SelectedCSDLIds.push(id);
            } else {
                window.m2SelectedCSDLIds = window.m2SelectedCSDLIds.filter(x => x !== id);
            }
            updateCSDLCheckAllState();
            renderM2ExcelTable();
        };

        window.toggleM2CSDLSelectionAll = function (checkAll) {
            const checkboxes = document.querySelectorAll('.csdl-row-check');
            checkboxes.forEach(cb => {
                cb.checked = checkAll.checked;
                const id = cb.value;
                if (cb.checked) {
                    if (!window.m2SelectedCSDLIds.includes(id)) window.m2SelectedCSDLIds.push(id);
                } else {
                    window.m2SelectedCSDLIds = window.m2SelectedCSDLIds.filter(x => x !== id);
                }
            });
            renderM2ExcelTable();
        };

        function updateCSDLCheckAllState() {
            const checkAll = document.getElementById('m2-csdl-check-all');
            const checkboxes = document.querySelectorAll('.csdl-row-check');
            if (checkboxes.length === 0) {
                checkAll.checked = false;
                return;
            }
            const allChecked = Array.from(checkboxes).every(cb => cb.checked);
            checkAll.checked = allChecked;
        }

        function toRoman(num) {
            const roman = {
                M: 1000, CM: 900, D: 500, CD: 400, C: 100, XC: 90, L: 50, XL: 40, X: 10, IX: 9, V: 5, IV: 4, I: 1
            };
            let str = '';
            for (let i of Object.keys(roman)) {
                let q = Math.floor(num / roman[i]);
                num -= q * roman[i];
                str += i.repeat(q);
            }
            return str;
        }

        window.toggleM2Col5Dropdown = function (dropdownContainer, event) {
            event.stopPropagation();
            document.querySelectorAll('.m2-col5-dropdown-menu').forEach(menu => {
                if (menu !== dropdownContainer.querySelector('.m2-col5-dropdown-menu')) menu.style.display = 'none';
            });
            const menu = dropdownContainer.querySelector('.m2-col5-dropdown-menu');
            if (menu) {
                menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
            }
        };

        // Close dropdowns when clicking outside
        document.addEventListener('click', function () {
            document.querySelectorAll('.m2-col5-dropdown-menu').forEach(menu => {
                menu.style.display = 'none';
            });
        });

        window.autoResizeTextarea = function (element) {
            if (!element) return;
            element.style.height = 'auto';
            element.style.height = element.scrollHeight + 'px';
        };

        window.updateCol5Display = function (docId) {
            const textarea = document.getElementById(`col5-display-${docId}`);
            const labelSpan = document.querySelector(`.dropdown-selected-label-${docId}`);
            if (!textarea) return;
            const checkedBoxes = document.querySelectorAll(`.col5-suggest-check[data-parent="${docId}"]:checked`);

            // Update label span text inside the select input box
            if (labelSpan) {
                if (checkedBoxes.length === 0) {
                    labelSpan.textContent = 'Chọn văn bản...';
                    labelSpan.style.color = 'var(--text-muted)';
                    labelSpan.style.fontStyle = 'italic';
                } else {
                    labelSpan.textContent = `Đã chọn ${checkedBoxes.length} văn bản`;
                    labelSpan.style.color = 'var(--text-main)';
                    labelSpan.style.fontStyle = 'normal';
                }
            }

            // Generate bulleted text from checked checkboxes
            const textLines = Array.from(checkedBoxes).map(cb => `- ${cb.getAttribute('data-label')}`);
            textarea.value = textLines.join('\n');
            window.autoResizeTextarea(textarea);

            // Update selected IDs list
            const allBoxesOfParent = document.querySelectorAll(`.col5-suggest-check[data-parent="${docId}"]`);
            allBoxesOfParent.forEach(cb => {
                const childId = cb.value;
                if (cb.checked) {
                    if (!window.m2SelectedCSDLIds.includes(childId)) {
                        window.m2SelectedCSDLIds.push(childId);
                    }
                } else {
                    window.m2SelectedCSDLIds = window.m2SelectedCSDLIds.filter(id => id !== childId);
                }
            });

            // Update checkbox state in CSDL selection table if it's currently rendered
            const csdlCheckboxes = document.querySelectorAll('.csdl-row-check');
            csdlCheckboxes.forEach(cb => {
                cb.checked = window.m2SelectedCSDLIds.includes(cb.value);
            });
        };

        window.renderM2ExcelTable = function () {
            const tbody = document.getElementById('m2-excel-tbody');
            if (!tbody) return;

            if (window.m2SelectedCSDLIds.length === 0) {
                tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding: 24px; color: var(--text-muted);">Chưa có văn bản nào được chọn</td></tr>';
                return;
            }

            let selectedDocs = mockData.csdlQuocGia.filter(vb => window.m2SelectedCSDLIds.includes(vb.id));

            // Filter out child documents from the main row list if their parent is also selected
            let parentIds = selectedDocs.map(d => d.id);
            let mainDocs = selectedDocs.filter(doc => !doc.parentDocId || !parentIds.includes(doc.parentDocId));

            // Auto-select all child documents of selected parent documents by default
            mainDocs.forEach(doc => {
                const childDocs = mockData.csdlQuocGia.filter(vb => vb.parentDocId === doc.id);
                childDocs.forEach(cd => {
                    if (!window.m2SelectedCSDLIds.includes(cd.id)) {
                        window.m2SelectedCSDLIds.push(cd.id);
                    }
                });
            });

            // Re-fetch selectedDocs with newly auto-selected children to ensure UI checkbox states remain correct
            selectedDocs = mockData.csdlQuocGia.filter(vb => window.m2SelectedCSDLIds.includes(vb.id));

            let grouped = {};
            mainDocs.forEach(doc => {
                if (!grouped[doc.linhVuc]) grouped[doc.linhVuc] = [];
                grouped[doc.linhVuc].push(doc);
            });

            let html = '';
            let groupIndex = 1;

            for (let lv in grouped) {
                html += /* html */`
                    <tr style="background-color: #f8fafc; font-weight: bold;">
                        <td colspan="7" style="border: 1px solid var(--border-color); padding: 8px 12px; font-weight: 600;">
                            ${toRoman(groupIndex)}. Văn bản quy phạm pháp luật trong lĩnh vực ${lv.toLowerCase()}
                        </td>
                    </tr>
                `;

                grouped[lv].forEach((doc, idx) => {
                    const childDocs = mockData.csdlQuocGia.filter(vb => vb.parentDocId === doc.id);
                    let col5CellHTML = '';

                    if (childDocs.length > 0) {
                        col5CellHTML = `
                        <td style="border: 1px solid var(--border-color); padding: 8px; vertical-align: top; position: relative; min-width: 250px; background: #fff;">
                            <!-- Dropdown Control Box -->
                            <div class="custom-dropdown" style="position: relative; width: 100%; margin-bottom: 6px;">
                                <div class="form-control dropdown-trigger" style="display: flex; align-items: center; justify-content: space-between; cursor: pointer; background: #fff; padding: 6px 12px; border: 1px solid var(--border-color); border-radius: 6px; height: 36px;" onclick="window.toggleM2Col5Dropdown(this.parentElement, event)">
                                    <span class="dropdown-selected-label-${doc.id}" style="font-size: 0.85rem; color: var(--text-muted); font-style: italic; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 180px;">Chọn văn bản...</span>
                                    <i class="fa-solid fa-chevron-down" style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px; flex-shrink: 0;"></i>
                                </div>
                                
                                <div class="dropdown-menu m2-col5-dropdown-menu" style="display: none; position: absolute; top: 100%; left: 0; right: 0; z-index: 1000; background: #ffffff; border: 1px solid var(--border-color); border-radius: 8px; box-shadow: 0 10px 25px rgba(0,0,0,0.15); padding: 12px; max-height: 220px; overflow-y: auto; text-align: left; min-width: 280px;" onclick="event.stopPropagation();">
                                    <div style="font-weight: 600; color: var(--primary); margin-bottom: 8px; font-size: 0.85rem; border-bottom: 1px solid var(--border-color); padding-bottom: 6px;"><i class="fa-solid fa-lightbulb"></i> Chọn văn bản quy định chi tiết:</div>
                                    <div style="display: flex; flex-direction: column; gap: 8px;">
                                        ${childDocs.map(cd => {
                            const label = cd.labelFull || `${cd.ten} số ${cd.soHieu}`;
                            const isChecked = window.m2SelectedCSDLIds.includes(cd.id) ? 'checked' : '';
                            return `
                                            <label style="display: flex; align-items: flex-start; gap: 8px; cursor: pointer; font-weight: normal; margin: 0; font-size: 0.8rem; color: var(--text-main); line-height: 1.4; padding: 4px; border-radius: 4px; transition: background 0.15s;" onmouseover="this.style.background='#f1f5f9'" onmouseout="this.style.background='transparent'">
                                                <input type="checkbox" class="col5-suggest-check" data-parent="${doc.id}" data-label="${label}" onchange="window.updateCol5Display('${doc.id}')" value="${cd.id}" ${isChecked} ${isView ? 'disabled' : ''} style="margin-top: 2px;">
                                                <span><strong>${cd.soHieu}</strong>: ${cd.ten}</span>
                                            </label>
                                            `;
                        }).join('')}
                                    </div>
                                </div>
                            </div>

                            <!-- Selected/editable documents displayed directly inside textarea with auto-resize -->
                            <textarea class="excel-textarea" id="col5-display-${doc.id}" style="margin-top: 8px; width: 100%; min-height: 80px; height: auto; border: 1px solid var(--border-color); border-radius: 6px; padding: 8px; font-size: 0.85rem; background: #fff; overflow-y: hidden; resize: none;" placeholder="Chọn từ danh sách trên hoặc tự nhập nội dung trực tiếp tại đây..." ${isView ? 'disabled' : ''} oninput="window.autoResizeTextarea(this)"></textarea>
                        </td>
                        `;
                    } else {
                        col5CellHTML = `
                        <td style="border: 1px solid var(--border-color); padding: 0; vertical-align: top;">
                            <textarea class="excel-textarea" placeholder="Nhập..." ${isView ? 'disabled' : ''}></textarea>
                        </td>
                        `;
                    }

                    html += /* html */`
                        <tr>
                            <td style="border: 1px solid var(--border-color); text-align: center; vertical-align: top; padding: 8px;">${idx + 1}.</td>
                            <td style="border: 1px solid var(--border-color); vertical-align: top; padding: 8px; font-weight: 500;">
                                ${doc.ten} số ${doc.soHieu}.
                            </td>
                            <td style="border: 1px solid var(--border-color); padding: 0; vertical-align: top;">
                                <textarea class="excel-textarea" id="col3-${doc.id}" placeholder="Nhập..." ${isView ? 'disabled' : ''}>${doc.noiDungLienQuan || ''}</textarea>
                            </td>
                            <td style="border: 1px solid var(--border-color); padding: 0; vertical-align: top;">
                                <textarea class="excel-textarea" id="col4-${doc.id}" placeholder="Nhập..." ${isView ? 'disabled' : ''}>${doc.noiDungGiaoChiTiet || ''}</textarea>
                            </td>
                            ${col5CellHTML}
                            <td style="border: 1px solid var(--border-color); padding: 0; vertical-align: top;">
                                <textarea class="excel-textarea" placeholder="Nhập..." ${isView ? 'disabled' : ''}></textarea>
                            </td>
                            <td style="border: 1px solid var(--border-color); padding: 0; vertical-align: top;">
                                <textarea class="excel-textarea" placeholder="Nhập..." ${isView ? 'disabled' : ''}></textarea>
                            </td>
                        </tr>
                    `;
                });
                groupIndex++;
            }

            tbody.innerHTML = html;

            // Pre-populate column 5 values on render
            mainDocs.forEach(doc => {
                window.updateCol5Display(doc.id);
            });
        };

        renderM2CSDLSelectionTable();
        renderM2ExcelTable();
    };

    window.saveM2DanhMuc = function (trangThai, id = '') {
        const soHieu = document.getElementById('m2-dm-sohieu').value.trim();
        const moTa = document.getElementById('m2-dm-mota').value.trim();
        const ngayLap = document.getElementById('m2-dm-ngay').value;
        let coquan = 'Bộ Tư pháp';
        let coquanSelect = document.getElementById('m2-coquan-select');
        if (coquanSelect) coquan = coquanSelect.value;
        else if (id) {
            let dm = mockData.danhMucTheoDoi.find(x => x.id === id);
            if (dm) coquan = dm.coQuan;
        }

        if (!soHieu || window.m2SelectedCSDLIds.length === 0) {
            alert('Vui lòng nhập Số hiệu danh mục và chọn ít nhất 1 văn bản!');
            return;
        }

        if (id) {
            let dm = mockData.danhMucTheoDoi.find(x => x.id === id);
            if (dm) {
                dm.soHieu = soHieu;
                dm.moTa = moTa;
                dm.ngayLap = ngayLap;
                dm.trangThai = trangThai;
                dm.vanBanList = [...window.m2SelectedCSDLIds];
            }
            alert('Đã cập nhật danh mục thành công!');
        } else {
            mockData.danhMucTheoDoi.push({
                id: 'DM_NEW_' + Math.random().toString(36).substr(2, 9),
                soHieu: soHieu,
                moTa: moTa,
                ngayLap: ngayLap || new Date().toISOString().split('T')[0],
                trangThai: trangThai,
                coQuan: coquan,
                vanBanList: [...window.m2SelectedCSDLIds]
            });
            alert('Đã thêm danh mục mới thành công!');
        }

        renderModule2View();
        switchModule2Tab('danhmuc');
    };

    window.saveM2KeHoach = function (id = '') {
        const ten = document.getElementById('m2-kh-ten').value.trim();
        const soHieu = document.getElementById('m2-kh-sohieu').value.trim();
        const nam = document.getElementById('m2-kh-nam').value;
        const ngay = document.getElementById('m2-kh-ngay').value;
        const coquan = document.getElementById('m2-kh-coquan').value;
        const linhvuc = [...(window.m2KhSelectedDomains || [])];
        const fileInput = document.getElementById('m2-file-input');

        if (!ten || !soHieu || !nam) {
            alert('Vui lòng nhập đầy đủ các trường bắt buộc (Tên, Số hiệu, Năm)!');
            return;
        }

        let fileName = '';
        if (fileInput && fileInput.files.length > 0) {
            fileName = fileInput.files[0].name;
        }

        if (id) {
            // Update
            let kh = mockData.keHoachTheoDoi.find(k => k.id === id);
            if (kh) {
                kh.ten = ten;
                kh.soHieu = soHieu;
                kh.nam = parseInt(nam);
                kh.ngayBanHanh = ngay;
                kh.coQuan = coquan;
                kh.linhVucId = linhvuc;
                if (fileName) kh.file = fileName;
            }
            alert('Đã cập nhật Kế hoạch thành công!');
        } else {
            // Create
            mockData.keHoachTheoDoi.push({
                id: 'KHTD_NEW_' + Math.random().toString(36).substr(2, 9),
                ten: ten,
                soHieu: soHieu,
                nam: parseInt(nam),
                coQuan: coquan,
                ngayBanHanh: ngay || new Date().toISOString().split('T')[0],
                file: fileName || 'document_scan_new.pdf',
                linhVucId: linhvuc
            });
            alert('Đã thêm Kế hoạch mới thành công!');
        }

        renderModule2View();
        switchModule2Tab('kehoach');
    };

    window.deleteM2KeHoach = function (id) {
        if (confirm('Bạn có chắc chắn muốn xóa Kế hoạch này?')) {
            mockData.keHoachTheoDoi = mockData.keHoachTheoDoi.filter(kh => kh.id !== id);
            renderM2KeHoachTable();
        }
    };

    window.m4State = window.m4State || {
        sortOrder: 'desc',
        filterTuNgay: '',
        filterDenNgay: '',
        filterVB: '',
        filterCoQuan: '',
        searchText: '',
        currentPage: 1
    };

    window.changeM4Page = function (page) {
        window.m4State.currentPage = page;
        renderModule4View();
    };

    function renderModule4View() {
        let filteredData = (mockData.huongDanApDung || []).filter(hd => {
            // Filter by sub-tab
            if (window.m4ActiveSubTab === 'nhap_hd') {
                if (hd.coQuan !== mockData.currentUser.agency) return false;
            }

            if (window.m4State.searchText) {
                const searchStr = window.m4State.searchText.toLowerCase();
                const fullText = `${hd.trichYeu} ${hd.noiDung || ''}`.toLowerCase();
                if (!hd.soHieu.toLowerCase().includes(searchStr) && !fullText.includes(searchStr)) return false;
            }
            if (window.m4State.filterCoQuan && hd.coQuan !== window.m4State.filterCoQuan) return false;
            if (window.m4State.filterTuNgay && hd.ngayBanHanh < window.m4State.filterTuNgay) return false;
            if (window.m4State.filterDenNgay && hd.ngayBanHanh > window.m4State.filterDenNgay) return false;
            if (window.m4State.filterVB && (!hd.vanBanDich || !hd.vanBanDich.includes(window.m4State.filterVB))) return false;
            return true;
        });

        filteredData.sort((a, b) => {
            const dateA = new Date(a.ngayBanHanh).getTime();
            const dateB = new Date(b.ngayBanHanh).getTime();
            return window.m4State.sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
        });

        const pageSize = 20;
        const totalItems = filteredData.length;
        const totalPages = Math.ceil(totalItems / pageSize) || 1;
        if (window.m4State.currentPage > totalPages) window.m4State.currentPage = totalPages;
        const startIndex = (window.m4State.currentPage - 1) * pageSize;
        const paginatedData = filteredData.slice(startIndex, startIndex + pageSize);

        let rows = paginatedData.map((hd, index) => {
            const stt = startIndex + index + 1;
            let docsGuided = (hd.vanBanDich || []).map(vid => {
                let vb = mockData.vanBanQPPL.find(v => v.id === vid);
                return vb ? `<a href="https://vbqppl.gov.vn/doc/${vb.id}" target="_blank" class="doc-link-highlight" style="text-decoration: none;">${vb.soHieu} - ${vb.ten}</a>` : vid;
            }).join(', ');
            const fullTrichYeu = `${hd.trichYeu}${hd.noiDung ? ' ' + hd.noiDung : ''}`;

            return `
                <tr>
                    <td>${stt}</td>
                    <td><strong>${hd.soHieu}</strong></td>
                    <td style="max-width: 400px; white-space: normal; overflow: hidden; text-overflow: ellipsis;" title="${fullTrichYeu}">${fullTrichYeu}</td>
                    <td>${hd.coQuan}</td>
                    <td>${formatDate(hd.ngayBanHanh)}</td>
                    <td><strong>${docsGuided || 'N/A'}</strong></td>
                    <td>
                        <div style="display: flex; gap: 12px; align-items: center; flex-wrap: nowrap;">
                            <button class="icon-btn" style="color: var(--primary); font-size: 1.15rem;" title="Xem" onclick="window.renderModule4DetailView('${hd.id}')"><i class="fa-regular fa-eye"></i></button>
                            ${window.m4ActiveSubTab === 'nhap_hd' ? `
                                <button class="icon-btn" style="color: #f59e0b;" title="Sửa" onclick="window.renderModule4CreateForm('${hd.id}')"><i class="fa-regular fa-pen-to-square"></i></button>
                                <button class="icon-btn" style="color: var(--status-danger);" title="Xóa" onclick="if(confirm('Xác nhận xóa: ${hd.soHieu}?')) { window.deleteHuongDan('${hd.id}') }"><i class="fa-regular fa-trash-can"></i></button>
                            ` : ''}
                        </div>
                    </td>
                </tr>
            `;
        }).join('');

        let vbOptions = mockData.vanBanQPPL.map(vb => `<option value="${vb.id}" ${window.m4State.filterVB === vb.id ? 'selected' : ''}>${vb.soHieu}</option>`).join('');

        contentWrapper.innerHTML = `
            <div class="glass-card" style="margin-bottom: 24px; display: flex; flex-direction: column; min-height: 500px;">
                <div class="card-header" style="flex-shrink: 0; padding-bottom: 16px; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;">
                    <div class="card-title">Quản lý Hướng dẫn áp dụng</div>
                    ${window.m4ActiveSubTab === 'nhap_hd' ? `<button class="btn btn-primary" onclick="window.renderModule4CreateForm()"><i class="fa-solid fa-plus"></i> Thêm mới</button>` : ''}
                </div>
                
                <div style="padding: 24px;">
                    <!-- Advanced Search -->
                    <div style="display: flex; gap: 16px; margin-bottom: 20px; flex-wrap: wrap;">
                        <div class="search-bar" style="flex: 2; min-width: 250px;">
                            <i class="fa-solid fa-magnifying-glass"></i>
                            <input type="text" placeholder="Tìm theo Số hiệu, Trích yếu..." style="width: 100%;" id="m4SearchText" value="${window.m4State.searchText}">
                        </div>
                        <div style="display: flex; gap: 8px; flex: 1.5; min-width: 250px;">
                            <input type="date" id="m4TuNgay" class="form-control" title="Từ ngày" value="${window.m4State.filterTuNgay}">
                            <span style="align-self: center; color: var(--text-muted);">-</span>
                            <input type="date" id="m4DenNgay" class="form-control" title="Đến ngày" value="${window.m4State.filterDenNgay}">
                        </div>
                        <select class="form-control" id="m4FilterCoQuan" style="flex: 1; min-width: 150px;">
                            <option value="">Tất cả Cơ quan ban hành</option>
                            <option value="Bộ Tư pháp" ${window.m4State.filterCoQuan === 'Bộ Tư pháp' ? 'selected' : ''}>Bộ Tư pháp</option>
                            <option value="UBND TP Hà Nội" ${window.m4State.filterCoQuan === 'UBND TP Hà Nội' ? 'selected' : ''}>UBND TP Hà Nội</option>
                        </select>
                        <select class="form-control" id="m4FilterVB" style="flex: 1; min-width: 150px;">
                            <option value="">Tất cả Văn bản được HD</option>
                            ${vbOptions}
                        </select>
                        <button class="btn btn-primary" onclick="window.applyM4Filters()"><i class="fa-solid fa-filter"></i> Lọc</button>
                    </div>

                    <div class="table-container">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>STT</th>
                                    <th>Số ký hiệu</th>
                                    <th>Trích yếu</th>
                                    <th>Cơ quan ban hành</th>
                                    <th style="cursor: pointer; white-space: nowrap;" onclick="window.toggleM4Sort()">Ngày ban hành <i class="fa-solid fa-sort${window.m4State.sortOrder === 'asc' ? '-up' : '-down'}"></i></th>
                                    <th>Văn bản được hướng dẫn</th>
                                    <th>Thao tác</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${rows.length ? rows : '<tr><td colspan="7" style="text-align:center">Chưa có dữ liệu</td></tr>'}
                            </tbody>
                        </table>
                    </div>
                    ${window.renderPaginationUI(totalItems, window.m4State.currentPage, pageSize, 'window.changeM4Page')}
                </div>
            </div>
        `;
    }
    window.renderModule4View = renderModule4View;

    window.applyM4Filters = function () {
        window.m4State.searchText = document.getElementById('m4SearchText').value;
        window.m4State.filterTuNgay = document.getElementById('m4TuNgay').value;
        window.m4State.filterDenNgay = document.getElementById('m4DenNgay').value;
        window.m4State.filterCoQuan = document.getElementById('m4FilterCoQuan').value;
        window.m4State.filterVB = document.getElementById('m4FilterVB').value;
        window.renderModule4View();
    };

    window.toggleM4Sort = function () {
        window.m4State.sortOrder = window.m4State.sortOrder === 'asc' ? 'desc' : 'asc';
        window.renderModule4View();
    };

    window.deleteHuongDan = function (id) {
        if (mockData.huongDanApDung) {
            mockData.huongDanApDung = mockData.huongDanApDung.filter(hd => hd.id !== id);
        }
        window.renderModule4View();
    };

    window.renderModule4DetailView = function (id) {
        let hd = mockData.huongDanApDung.find(k => k.id === id);
        if (!hd) return;

        let statusClass = hd.trangThai === 'Ban hành' ? 'badge-success' : 'badge-warning';
        let vbs = (hd.vanBanDich || []).map(vid => {
            let vb = mockData.vanBanQPPL.find(v => v.id === vid);
            return vb ? `<li><strong>${vb.soHieu}</strong> - ${vb.ten}</li>` : `<li>${vid}</li>`;
        }).join('');

        contentWrapper.innerHTML = `
            <div class="glass-card">
                <div class="card-header">
                    <div class="card-title">
                        <i class="fa-solid fa-arrow-left" style="cursor:pointer; margin-right: 12px;" onclick="renderView('module4')"></i>
                        Chi tiết Hướng dẫn áp dụng: ${hd.soHieu}
                    </div>
                    <span class="badge-status ${statusClass}">${hd.trangThai}</span>
                </div>
                <div style="padding: 16px; background: rgba(0,0,0,0.02); border-radius: 8px; border: 1px solid var(--border-color); margin-bottom: 24px;">
                    <div style="display: grid; grid-template-columns: 150px 1fr; gap: 12px; margin-bottom: 12px;">
                        <div style="color: var(--text-muted); font-weight: 500;">Số ký hiệu:</div>
                        <div style="font-weight: 600;">${hd.soHieu}</div>
                    </div>
                    <div style="display: grid; grid-template-columns: 150px 1fr; gap: 12px; margin-bottom: 12px;">
                        <div style="color: var(--text-muted); font-weight: 500;">Ngày ban hành:</div>
                        <div>${formatDate(hd.ngayBanHanh)}</div>
                    </div>
                    <div style="display: grid; grid-template-columns: 150px 1fr; gap: 12px; margin-bottom: 12px;">
                        <div style="color: var(--text-muted); font-weight: 500;">Cơ quan ban hành:</div>
                        <div>${hd.coQuan}</div>
                    </div>
                    <div style="display: grid; grid-template-columns: 150px 1fr; gap: 12px; margin-bottom: 12px;">
                        <div style="color: var(--text-muted); font-weight: 500;">Trích yếu:</div>
                        <div style="line-height: 1.5;">${hd.trichYeu}</div>
                    </div>
                    <div style="display: grid; grid-template-columns: 150px 1fr; gap: 12px; margin-bottom: 12px;">
                        <div style="color: var(--text-muted); font-weight: 500;">Nội dung:</div>
                        <div style="line-height: 1.5; white-space: pre-wrap;">${hd.noiDung || 'N/A'}</div>
                    </div>
                    <div style="display: grid; grid-template-columns: 150px 1fr; gap: 12px;">
                        <div style="color: var(--text-muted); font-weight: 500;">Văn bản được HD:</div>
                        <div><ul style="margin: 0; padding-left: 20px;">${vbs || 'Không có'}</ul></div>
                    </div>
                </div>

                <div class="card-title" style="margin-bottom: 16px; font-size: 1rem;">File đính kèm</div>
                ${hd.file ? `
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; background: #fff; border: 1px solid var(--border-color); border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.02);">
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <i class="fa-solid fa-file-pdf" style="color: var(--status-danger); font-size: 1.5rem;"></i>
                        <div>
                            <div style="font-weight: 500; color: var(--text-main);">${hd.file}</div>
                            <div style="font-size: 0.8rem; color: var(--text-muted);">1.2 MB</div>
                        </div>
                    </div>
                    <button class="btn btn-primary" onclick="window.openFileViewer('${hd.file}')"><i class="fa-solid fa-folder-open"></i> Xem file</button>
                </div>
                ` : '<div style="color: var(--text-muted); font-style: italic;">Không có file đính kèm.</div>'}
            </div>
        `;
    };

    window.renderModule4CreateForm = function (id = null) {
        let hd = id && mockData.huongDanApDung ? mockData.huongDanApDung.find(k => k.id === id) : null;

        contentWrapper.innerHTML = `
            <div class="glass-card">
                <div class="card-header">
                    <div class="card-title"><i class="fa-solid fa-arrow-left" style="cursor:pointer; margin-right: 12px;" onclick="renderView('module4')"></i> ${hd ? 'Cập nhật' : 'Thêm mới'} Hướng dẫn áp dụng</div>
                </div>
                <div style="display: flex; flex-direction: column; gap: 16px;">
                    <!-- Dòng 1: Lý do hướng dẫn, Số ký hiệu, Trích yếu -->
                    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 24px;">
                        <div class="form-group">
                            <label class="form-label">Lý do hướng dẫn <span style="color:red">*</span></label>
                            <select class="form-control" style="height: 42px; width: 100%; box-sizing: border-box;">
                                <option value="Có nhiều cách hiểu khác nhau về quy định của văn bản" ${hd && (hd.lyDo === 'Có nhiều cách hiểu khác nhau về quy định của văn bản' || hd.lyDo === 'Một văn bản có nhiều cách hiểu khác nhau') ? 'selected' : ''}>Có nhiều cách hiểu khác nhau về quy định của văn bản</option>
                                <option value="Chưa thống nhất việc áp dụng các văn bản" ${hd && (hd.lyDo === 'Chưa thống nhất việc áp dụng các văn bản' || hd.lyDo === 'Thống nhất việc áp dụng giữa các văn bản') ? 'selected' : ''}>Chưa thống nhất việc áp dụng các văn bản</option>
                            </select>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Số ký hiệu <span style="color:red">*</span></label>
                            <input type="text" class="form-control" placeholder="Ví dụ: 01/HD-BTP" value="${hd ? hd.soHieu : ''}" style="height: 42px; width: 100%; box-sizing: border-box;">
                        </div>

                        <div class="form-group">
                            <label class="form-label">Trích yếu <span style="color:red"></span></label>
                            <select class="form-control" style="height: 42px; width: 100%; box-sizing: border-box;">
                                <option value="Về việc hướng dẫn áp dụng" ${hd && hd.trichYeu === 'Về việc hướng dẫn áp dụng' ? 'selected' : ''}>Về việc hướng dẫn áp dụng</option>
                                <option value="Hướng dẫn áp dụng" ${hd && hd.trichYeu === 'Hướng dẫn áp dụng' ? 'selected' : ''}>Hướng dẫn áp dụng</option>
                            </select>
                        </div>
                    </div>

                    <!-- Dòng 2: Nội dung -->
                    <div class="form-group">
                        <label class="form-label">Nội dung <span style="color:red"></span></label>
                        <textarea class="form-control" rows="3" placeholder="Nhập cụ thể điều khoản hướng dẫn..." style="width: 100%; box-sizing: border-box;">${hd && hd.noiDung ? hd.noiDung : ''}</textarea>
                    </div>

                    <!-- Dòng 3: Cơ quan ban hành, Ngày ban hành, Được ủy quyền -->
                    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 24px;">
                        <div class="form-group">
                            <label class="form-label">Cơ quan ban hành <span style="color:red">*</span></label>
                            <select class="form-control" style="height: 42px; width: 100%; box-sizing: border-box;">
                                <option ${!hd ? 'selected' : ''}>Chọn cơ quan</option>
                                <option ${hd && hd.coQuan === 'Bộ Tư pháp' ? 'selected' : ''}>Bộ Tư pháp</option>
                                <option ${hd && hd.coQuan === 'UBND TP Hà Nội' ? 'selected' : ''}>UBND TP Hà Nội</option>
                            </select>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Ngày ban hành <span style="color:red">*</span></label>
                            <input type="date" class="form-control" value="${hd ? hd.ngayBanHanh : ''}" style="height: 42px; width: 100%; box-sizing: border-box;">
                        </div>

                        <div class="form-group">
                            <label class="form-label" style="visibility: hidden;">&nbsp;</label>
                            <div style="display: flex; align-items: center; gap: 10px; height: 42px;">
                                <input type="checkbox" id="uyQuyen" style="width: 20px; height: 20px; cursor: pointer; accent-color: var(--primary);" ${hd && hd.uyQuyen ? 'checked' : ''}>
                                <label for="uyQuyen" class="form-label" style="margin-bottom: 0; cursor: pointer; font-weight: 600;">Được ủy quyền</label>
                            </div>
                        </div>
                    </div>

                    <!-- Văn bản được hướng dẫn làm dòng riêng -->
                    <div class="form-group">
                        <label class="form-label">Văn bản được hướng dẫn <span style="color:red">*</span></label>
                        <div class="multi-select" id="targetSelectorHD" >
                            <div class="multi-select-control" style="min-height: 42px; display: flex; align-items: center; box-sizing: border-box; width: 100%;">
                                <div class="pill-container" id="selectedTargetsHD"></div>
                                <input type="text" id="targetSearchHD" class="multi-select-input" placeholder="Tìm kiếm văn bản..." autocomplete="off">
                                <span class="multi-select-arrow"><i class="fa-solid fa-chevron-down"></i></span>
                            </div>
                            <div class="dropdown-list" id="targetResultsHD"></div>
                        </div>
                    </div>
                </div>
                
                <div class="form-group" style="margin-top: 24px;">
                    <label class="form-label">File đính kèm</label>
                    <div id="dropzoneHD" style="border: 2px dashed var(--border-color); padding: 16px; text-align: center; border-radius: 8px; cursor: pointer;">
                        <i class="fa-solid fa-cloud-arrow-up" style="font-size: 2rem; color: var(--text-muted); margin-bottom: 12px;"></i>
                        <p>Kéo thả file vào đây hoặc <span style="color: var(--primary);">nhấn để chọn file</span></p>
                    </div>
                    <input type="file" id="fileAttachmentHD" multiple style="display: none;" accept=".pdf,.doc,.docx">
                    <div id="fileListHD" style="margin-top: 12px; display: flex; flex-direction: column; gap: 8px;"></div>
                </div>
                
                <div style="display: flex; gap: 12px; justify-content: flex-end; margin-top: 32px;">
                    <button class="btn btn-primary" style="background: transparent; border: 1px solid var(--border-color); color: var(--text-main);" onclick="renderView('module4')">Hủy</button>
                    <button class="btn btn-primary" style="background: var(--bg-surface); border: 1px solid var(--primary); color: var(--primary);" onclick="alert('Đã lưu nháp!'); renderView('module4')">Lưu Nháp</button>
                    <button class="btn btn-primary" onclick="alert('Lưu và Ban hành thành công!'); renderView('module4')">Lưu và Ban hành</button>
                </div>
            </div>
        `;

        initTargetSelectorHD(hd && hd.vanBanDich ? [...hd.vanBanDich] : []);

        const dropzoneHD = document.getElementById('dropzoneHD');
        const fileAttachmentHD = document.getElementById('fileAttachmentHD');
        const fileListHD = document.getElementById('fileListHD');
        let selectedFilesHD = [];

        if (hd && hd.file) {
            selectedFilesHD.push({ name: hd.file, size: 1024000 });
        }

        const renderFileListHD = () => {
            fileListHD.innerHTML = selectedFilesHD.map((file, index) => `
                <div style="display: flex; justify-content: space-between; align-items: center; padding: 8px 12px; background: rgba(0,0,0,0.02); border: 1px solid var(--border-color); border-radius: 6px;">
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <i class="fa-solid fa-file-lines" style="color: var(--text-muted);"></i>
                        <span style="font-size: 0.9rem; color: var(--text-main);">${file.name}</span>
                        <span style="font-size: 0.75rem; color: var(--text-muted);">(${(file.size / 1024).toFixed(1)} KB)</span>
                    </div>
                    <button class="icon-btn" style="width: 28px; height: 28px; color: var(--status-danger);" onclick="window.removeFileHD(${index})"><i class="fa-solid fa-xmark"></i></button>
                </div>
            `).join('');
        };

        window.removeFileHD = function (index) {
            selectedFilesHD.splice(index, 1);
            renderFileListHD();
        };

        if (dropzoneHD && fileAttachmentHD) {
            dropzoneHD.addEventListener('click', () => fileAttachmentHD.click());
            fileAttachmentHD.addEventListener('change', (e) => {
                const files = Array.from(e.target.files);
                selectedFilesHD = [...selectedFilesHD, ...files];
                renderFileListHD();
                fileAttachmentHD.value = '';
            });
            renderFileListHD();
        }
    };

    function initTargetSelectorHD(initialTargets = []) {
        const selector = document.getElementById('targetSelectorHD');
        if (!selector) return;

        const searchInput = selector.querySelector('#targetSearchHD');
        const resultsContainer = selector.querySelector('#targetResultsHD');
        const selectedContainer = selector.querySelector('#selectedTargetsHD');
        let selectedTargets = initialTargets;

        const normalizeText = (text) => {
            return text
                .toLowerCase()
                .normalize('NFD')
                .replace(/\p{Diacritic}/gu, '')
                .replace(/[^\w\s/:-]/g, ' ')
                .replace(/\s+/g, ' ')
                .trim();
        };

        const renderPills = () => {
            selectedContainer.innerHTML = selectedTargets.map(id => {
                const item = mockData.vanBanQPPL.find(vb => vb.id === id);
                return item ? `<span class="pill" data-id="${item.id}" title="${item.soHieu} - ${item.ten}">${item.soHieu} <strong>${item.ten}</strong><button type="button" class="remove-pill" data-id="${item.id}" aria-label="Xóa" style="margin-left: 6px;">×</button></span>` : '';
            }).join('');

            selectedContainer.querySelectorAll('.remove-pill').forEach(btn => {
                btn.addEventListener('click', (event) => {
                    event.stopPropagation();
                    const id = btn.dataset.id;
                    selectedTargets = selectedTargets.filter(itemId => itemId !== id);
                    renderPills();
                    renderResults(searchInput.value);
                });
            });
        };

        const renderResults = (query = '') => {
            const normalized = normalizeText(query);
            const filtered = mockData.vanBanQPPL.filter(vb => {
                const label = normalizeText(`${vb.soHieu} ${vb.ten}`);
                return normalized === '' || label.includes(normalized);
            });

            if (filtered.length === 0) {
                resultsContainer.innerHTML = '<div class="dropdown-item empty">Không tìm thấy văn bản</div>';
                return;
            }

            resultsContainer.innerHTML = filtered.map(vb => {
                const isSelected = selectedTargets.includes(vb.id);
                return `
                    <div class="dropdown-item${isSelected ? ' selected' : ''}" data-id="${vb.id}">
                        <div>
                            <strong>${vb.soHieu}</strong> - ${vb.ten}
                        </div>
                        <span class="item-tag">${isSelected ? 'Đã chọn' : 'Chọn'}</span>
                    </div>
                `;
            }).join('');

            resultsContainer.querySelectorAll('.dropdown-item').forEach(item => {
                item.addEventListener('click', (event) => {
                    event.stopPropagation();
                    const id = item.dataset.id;
                    if (!selectedTargets.includes(id)) {
                        selectedTargets.push(id);
                        renderPills();
                        renderResults(searchInput.value);
                        searchInput.focus();
                    }
                });
            });
        };

        searchInput.addEventListener('input', (event) => {
            resultsContainer.style.display = 'block';
            renderResults(event.target.value);
        });

        searchInput.addEventListener('focus', () => {
            resultsContainer.style.display = 'block';
            renderResults(searchInput.value);
        });

        document.addEventListener('click', (event) => {
            if (!selector.contains(event.target)) {
                resultsContainer.style.display = 'none';
            }
        });

        const arrow = selector.querySelector('.multi-select-arrow');
        if (arrow) {
            arrow.style.cursor = 'pointer';
            arrow.addEventListener('click', () => {
                if (resultsContainer.style.display === 'none' || !resultsContainer.style.display) {
                    resultsContainer.style.display = 'block';
                    searchInput.focus();
                    renderResults(searchInput.value);
                } else {
                    resultsContainer.style.display = 'none';
                }
            });
        }

        resultsContainer.style.display = 'none';
        renderPills();
        renderResults('');
    }

    // ==========================================
    // MODULE: THU THẬP THÔNG TIN VBQPPL
    // ==========================================
    window.thuThapTab = 'csdl';
    window.thongTinPage = 1;
    window.yeuCauPage = 1;
    window.phanAnhPage = 1;
    window.tinBaoChiPage = 1;
    window.hoatDongPage = 1;
    window.ketNoiPage = 1;

    window.selectedTTIds = []; // Stores selected checkbox IDs

    window.ttFilters = {
        nguon: '',
        linhVuc: '',
        trangThai: '',
        tuNgay: '',
        denNgay: '',
        search: '',
        chuDeId: ''
    };

    window.switchThuThapTab = function (tabId) {
        window.thuThapTab = tabId;
        renderThuThapView(true); // Re-render tab buttons and content
    };

    window.renderThuThapView = function (tabOnly = false) {
        if (!tabOnly) {
            contentWrapper.innerHTML = `
                <div class="glass-card" style="margin-bottom: 24px; display: flex; flex-direction: column; min-height: 650px; padding: 24px;">
                    <div class="card-header" style="flex-shrink: 0; padding: 0 0 16px 0; border-bottom: none; display: flex; justify-content: space-between; align-items: center;">
                        <h2 class="card-title" style="font-size: 1.4rem; font-weight: 700; color: var(--primary);">Thu thập thông tin thi hành VBQPPL</h2>
                    </div>
                    
                    <div class="tabs-container" id="thuthap-tabs-header" style="overflow-x: auto; white-space: nowrap; display: flex; gap: 8px; border-bottom: 1px solid var(--border-color); padding-bottom: 8px; margin-bottom: 20px;">
                        <!-- Tabs will be rendered here dynamically -->
                    </div>
                    
                    <div id="thu-thap-tab-content" style="flex-grow: 1;"></div>
                </div>
            `;
        }

        const tabsHeader = document.getElementById('thuthap-tabs-header');
        if (tabsHeader) {
            const tabs = [
                // { id: 'dashboard', label: 'Dashboard Tổng hợp', icon: 'fa-chart-line' },
                { id: 'csdl', label: 'Thông tin chung', icon: 'fa-database' },
                { id: 'kenh1', label: 'Báo cáo của cơ quan', icon: 'fa-building' },
                { id: 'kenh2', label: 'Phản ánh kiến nghị', icon: 'fa-comments' },
                { id: 'kenh3', label: 'Thông tin đại chúng', icon: 'fa-newspaper' },
                { id: 'kenh4', label: 'Hoạt động kiểm tra', icon: 'fa-clipboard-check' },
                // { id: 'kenh5', label: 'Kết nối hệ thống nguồn', icon: 'fa-network-wired' },
                { id: 'dieutra', label: 'Điều tra, Khảo sát', icon: 'fa-clipboard-list' },
                { id: 'chu-de', label: 'Tạo chủ đề', icon: 'fa-tags' }
            ];

            tabsHeader.innerHTML = tabs.map(t => `
                <button class="tab-btn${window.thuThapTab === t.id ? ' active' : ''}" style="display: flex; align-items: center; gap: 6px; padding: 8px 16px; border-radius: 6px; font-weight: 500;" onclick="switchThuThapTab('${t.id}')">
                    <i class="fa-solid ${t.icon}"></i> ${t.label}
                </button>
            `).join('');
        }

        const container = document.getElementById('thu-thap-tab-content');
        if (container) {
            container.innerHTML = '';
            switch (window.thuThapTab) {
                case 'dashboard':
                    renderTTDashboard(container);
                    break;
                case 'csdl':
                    renderTTCSDL(container);
                    break;
                case 'kenh1':
                    renderTTKenh1(container);
                    break;
                case 'kenh2':
                    renderTTKenh2(container);
                    break;
                case 'kenh3':
                    renderTTKenh3(container);
                    break;
                case 'kenh4':
                    renderTTKenh4(container);
                    break;
                case 'dieutra':
                    renderTTDieuTra(container);
                    break;
                case 'chu-de':
                    renderTTChuDe(container);
                    break;
            }
        }
    };

    // --- TAB 1: DASHBOARD ---
    function renderTTDashboard(container) {
        container.innerHTML = `
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; margin-bottom: 24px;">
                <div class="glass-card" style="padding: 20px; display: flex; align-items: center; gap: 16px; background: rgba(59, 130, 246, 0.05); border: 1px solid var(--border-color);">
                    <div style="width: 50px; height: 50px; border-radius: 50%; background: rgba(59, 130, 246, 0.1); display: flex; align-items: center; justify-content: center; color: var(--primary);">
                        <i class="fa-solid fa-folder-open" style="font-size: 1.5rem;"></i>
                    </div>
                    <div>
                        <h4 style="margin: 0; font-size: 1.8rem; font-weight: 700; color: var(--text-main);">${mockData.thongTinTheoDoi.length}</h4>
                        <span style="font-size: 0.85rem; color: var(--text-muted);">Tổng số thông tin thu thập</span>
                    </div>
                </div>
                <div class="glass-card" style="padding: 20px; display: flex; align-items: center; gap: 16px; background: rgba(16, 185, 129, 0.05); border: 1px solid var(--border-color);">
                    <div style="width: 50px; height: 50px; border-radius: 50%; background: rgba(16, 185, 129, 0.1); display: flex; align-items: center; justify-content: center; color: #10b981;">
                        <i class="fa-solid fa-check-double" style="font-size: 1.5rem;"></i>
                    </div>
                    <div>
                        <h4 style="margin: 0; font-size: 1.8rem; font-weight: 700; color: var(--text-main);">${mockData.thongTinTheoDoi.filter(x => x.trangThaiXuLy === 'Đã xử lý').length}</h4>
                        <span style="font-size: 0.85rem; color: var(--text-muted);">Đã xử lý xong</span>
                    </div>
                </div>
                <div class="glass-card" style="padding: 20px; display: flex; align-items: center; gap: 16px; background: rgba(245, 158, 11, 0.05); border: 1px solid var(--border-color);">
                    <div style="width: 50px; height: 50px; border-radius: 50%; background: rgba(245, 158, 11, 0.1); display: flex; align-items: center; justify-content: center; color: var(--status-warning);">
                        <i class="fa-solid fa-hourglass-half" style="font-size: 1.5rem;"></i>
                    </div>
                    <div>
                        <h4 style="margin: 0; font-size: 1.8rem; font-weight: 700; color: var(--text-main);">${mockData.thongTinTheoDoi.filter(x => x.trangThaiXuLy === 'Đang xử lý').length}</h4>
                        <span style="font-size: 0.85rem; color: var(--text-muted);">Đang xử lý</span>
                    </div>
                </div>
                <div class="glass-card" style="padding: 20px; display: flex; align-items: center; gap: 16px; background: rgba(99, 102, 241, 0.05); border: 1px solid var(--border-color);">
                    <div style="width: 50px; height: 50px; border-radius: 50%; background: rgba(99, 102, 241, 0.1); display: flex; align-items: center; justify-content: center; color: #6366f1;">
                        <i class="fa-solid fa-tags" style="font-size: 1.5rem;"></i>
                    </div>
                    <div>
                        <h4 style="margin: 0; font-size: 1.8rem; font-weight: 700; color: var(--text-main);">${mockData.chuDeList.length}</h4>
                        <span style="font-size: 0.85rem; color: var(--text-muted);">Số lượng chủ đề theo dõi</span>
                    </div>
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 1.5fr 1fr; gap: 24px;">
                <div class="glass-card" style="padding: 20px; border: 1px solid var(--border-color);">
                    <h3 style="font-size: 1.1rem; color: var(--text-main); margin-top: 0; margin-bottom: 20px; font-weight: 600;"><i class="fa-solid fa-ranking-star"></i> Tình hình vướng mắc theo Văn bản QPPL</h3>
                    <div style="display: flex; flex-direction: column; gap: 16px;">
                        <div style="background: var(--bg-surface); padding: 12px; border-radius: 6px; border: 1px solid var(--border-color);">
                            <div style="display:flex; justify-content:space-between; margin-bottom: 6px;">
                                <strong>Luật Đất đai 2024 (Số 31/2024/QH15)</strong>
                                <span class="badge-status badge-danger" style="font-size: 0.75rem;">18 vướng mắc</span>
                            </div>
                            <div style="width: 100%; height: 8px; background: rgba(0,0,0,0.05); border-radius: 4px; overflow: hidden;">
                                <div style="width: 90%; height: 100%; background: var(--status-danger); border-radius: 4px;"></div>
                            </div>
                        </div>
                        <div style="background: var(--bg-surface); padding: 12px; border-radius: 6px; border: 1px solid var(--border-color);">
                            <div style="display:flex; justify-content:space-between; margin-bottom: 6px;">
                                <strong>Luật An toàn thực phẩm 2010 (Số 55/2010/QH12)</strong>
                                <span class="badge-status badge-warning" style="font-size: 0.75rem;">8 vướng mắc</span>
                            </div>
                            <div style="width: 100%; height: 8px; background: rgba(0,0,0,0.05); border-radius: 4px; overflow: hidden;">
                                <div style="width: 45%; height: 100%; background: var(--status-warning); border-radius: 4px;"></div>
                            </div>
                        </div>
                        <div style="background: var(--bg-surface); padding: 12px; border-radius: 6px; border: 1px solid var(--border-color);">
                            <div style="display:flex; justify-content:space-between; margin-bottom: 6px;">
                                <strong>Luật Thủy sản 2017 (Số 18/2017/QH14)</strong>
                                <span class="badge-status badge-success" style="font-size: 0.75rem;">3 vướng mắc</span>
                            </div>
                            <div style="width: 100%; height: 8px; background: rgba(0,0,0,0.05); border-radius: 4px; overflow: hidden;">
                                <div style="width: 20%; height: 100%; background: #10b981; border-radius: 4px;"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="glass-card" style="padding: 20px; border: 1px solid var(--border-color); display: flex; flex-direction: column; justify-content: space-between;">
                    <h3 style="font-size: 1.1rem; color: var(--text-main); margin-top: 0; margin-bottom: 20px; font-weight: 600;"><i class="fa-solid fa-map-location-dot"></i> Bản đồ phân bổ nguồn tin cảnh báo</h3>
                    <div style="display: flex; flex-direction: column; gap: 12px;">
                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: rgba(239, 68, 68, 0.05); border-radius: 6px; border: 1px solid rgba(239, 68, 68, 0.15);">
                            <span style="font-size: 0.9rem; font-weight: 500;"><i class="fa-solid fa-circle" style="color: var(--status-danger); font-size: 0.7rem; margin-right: 6px;"></i> Hệ thống TTHC Một cửa</span>
                            <strong style="color: var(--status-danger);">Cảnh báo đỏ (3)</strong>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: rgba(245, 158, 11, 0.05); border-radius: 6px; border: 1px solid rgba(245, 158, 11, 0.15);">
                            <span style="font-size: 0.9rem; font-weight: 500;"><i class="fa-solid fa-circle" style="color: var(--status-warning); font-size: 0.7rem; margin-right: 6px;"></i> Phản ánh kiến nghị người dân</span>
                            <strong style="color: var(--status-warning);">Cảnh báo vàng (5)</strong>
                        </div>
                    </div>
                    <p style="font-size: 0.82rem; color: var(--text-muted); text-align: center; margin-top: 16px; margin-bottom: 0;">Số liệu cập nhật tự động theo thời gian thực từ các hệ thống liên thông.</p>
                </div>
            </div>
        `;
    }

    // --- TAB 2: CSDL THÔNG TIN CHUNG ---
    window.applyTTFilters = function () {
        window.ttFilters.nguon = document.getElementById('filter-tt-nguon').value;
        window.ttFilters.linhVuc = document.getElementById('filter-tt-linhvuc').value;
        window.ttFilters.chuDeId = document.getElementById('filter-tt-chude').value;
        window.ttFilters.trangThaiDongBo = document.getElementById('filter-tt-sync').value;
        window.ttFilters.tuNgay = document.getElementById('filter-tt-tungay').value;
        window.ttFilters.denNgay = document.getElementById('filter-tt-denngay').value;
        window.ttFilters.search = document.getElementById('filter-tt-search').value.trim();
        window.thongTinPage = 1;
        renderThuThapTabContent();
    };

    window.resetTTFilters = function () {
        window.ttFilters = {
            nguon: '',
            linhVuc: '',
            trangThai: '',
            tuNgay: '',
            denNgay: '',
            search: '',
            chuDeId: '',
            trangThaiDongBo: ''
        };
        window.thongTinPage = 1;
        renderThuThapTabContent();
    };

    window.toggleTTSelectAll = function (mainCheckbox) {
        const checkBoxes = document.querySelectorAll('.tt-row-checkbox');
        window.selectedTTIds = [];
        checkBoxes.forEach(cb => {
            cb.checked = mainCheckbox.checked;
            if (cb.checked) {
                window.selectedTTIds.push(cb.value);
            }
        });
        toggleGomNhomButtonState();
    };

    window.toggleTTRowSelect = function (cb) {
        if (cb.checked) {
            if (!window.selectedTTIds.includes(cb.value)) {
                window.selectedTTIds.push(cb.value);
            }
        } else {
            window.selectedTTIds = window.selectedTTIds.filter(id => id !== cb.value);
        }

        // Update check-all checkbox state
        const checkAll = document.getElementById('tt-select-all');
        const checkBoxes = document.querySelectorAll('.tt-row-checkbox');
        if (checkAll && checkBoxes.length) {
            checkAll.checked = (window.selectedTTIds.length === checkBoxes.length);
        }
        toggleGomNhomButtonState();
    };

    function toggleGomNhomButtonState() {
        const btn = document.getElementById('btn-tt-gomnhom');
        if (btn) {
            if (window.selectedTTIds.length > 0) {
                btn.removeAttribute('disabled');
                btn.style.opacity = '1';
                btn.style.cursor = 'pointer';
            } else {
                btn.setAttribute('disabled', 'true');
                btn.style.opacity = '0.5';
                btn.style.cursor = 'not-allowed';
            }
        }
    }

    window.updateTTStatus = function (id, status) {
        const record = mockData.thongTinTheoDoi.find(r => r.id === id);
        if (record) {
            record.trangThaiDongBo = status;
            renderThuThapTabContent();
        }
    };

    window.updateTTPhanLoai = function (id, value) {
        const record = mockData.thongTinTheoDoi.find(r => r.id === id);
        if (record) {
            record.phanLoai = value;
            alert(`Đã cập nhật phân loại thông tin thành: ${value}`);
            renderThuThapTabContent();
        }
    };

    window.deleteTTItem = function (id) {
        if (confirm(`Bạn có chắc chắn muốn xóa bản ghi ${id}?`)) {
            mockData.thongTinTheoDoi = mockData.thongTinTheoDoi.filter(r => r.id !== id);
            window.selectedTTIds = window.selectedTTIds.filter(x => x !== id);
            renderThuThapTabContent();
        }
    };

    window.viewTTDetail = function (id) {
        let item = mockData.thongTinTheoDoi.find(x => x.id === id);
        if (!item) return;

        let badgeClass = item.mucDoAnhHuong === 'Nghiêm trọng' || item.mucDoAnhHuong === 'Cao' ? 'badge-danger' : (item.mucDoAnhHuong === 'Trung bình' ? 'badge-warning' : 'badge-success');
        let statusClass = item.trangThaiXuLy === 'Đã xử lý' ? 'badge-success' : (item.trangThaiXuLy === 'Đang xử lý' ? 'badge-warning' : 'badge-danger');

        let syncStatus = item.trangThaiDongBo || 'Chưa xử lý';
        let syncStatusBadge = '';
        if (syncStatus === 'Đồng bộ') {
            syncStatusBadge = `<span class="badge-status badge-success" style="background: rgba(16,185,129,0.1); color: #10b981; border: 1px solid rgba(16,185,129,0.3);">Đồng bộ</span>`;
        } else if (syncStatus === 'Loại bỏ') {
            syncStatusBadge = `<span class="badge-status badge-danger" style="background: rgba(239,68,68,0.1); color: #ef4444; border: 1px solid rgba(239,68,68,0.3);">Loại bỏ</span>`;
        } else {
            syncStatusBadge = `<span class="badge-status badge-warning" style="background: rgba(245,158,11,0.1); color: #f59e0b; border: 1px solid rgba(245,158,11,0.3);">Chưa xử lý</span>`;
        }

        let modalHTML = `
            <div id="tt-detail-modal" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); z-index: 9999; display: flex; align-items: center; justify-content: center;">
                <div class="glass-card" style="width: 750px; background: white; padding: 24px; box-shadow: 0 10px 25px rgba(0,0,0,0.2);">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">
                        <h3 style="font-size: 1.15rem; font-weight: 600; color: var(--primary); margin: 0;">Chi tiết Thông tin theo dõi THPL</h3>
                        <button class="icon-btn" onclick="document.getElementById('tt-detail-modal').remove()" style="font-size: 1.5rem; line-height: 1;">&times;</button>
                    </div>
                    <div style="display: grid; grid-template-columns: 140px 1fr; gap: 12px; font-size: 0.95rem; line-height: 1.5; max-height: 60vh; overflow-y: auto;">
                        <div style="color: var(--text-muted); font-weight: 500;">Tiêu đề:</div>
                        <div style="font-weight: 600; color: var(--text-main);">${item.tieuDe}</div>
                        
                        <div style="color: var(--text-muted); font-weight: 500;">Nguồn:</div>
                        <div><span class="badge-status badge-success" style="background: rgba(29,78,216,0.05); color: var(--primary); border: 1px solid rgba(29,78,216,0.2);">${item.nguonThongTin}</span></div>

                        <div style="color: var(--text-muted); font-weight: 500;">Văn bản liên quan:</div>
                        <div><strong>${item.vanBanLienQuan}</strong> (Khoản/Điều: ${item.dieuKhoanLienQuan || 'N/A'})</div>

                        <div style="color: var(--text-muted); font-weight: 500;">Lĩnh vực:</div>
                        <div>${item.linhVuc}</div>

                        <div style="color: var(--text-muted); font-weight: 500;">Địa bàn:</div>
                        <div>${item.diaBan}</div>

                        <div style="color: var(--text-muted); font-weight: 500;">Ngày nhập:</div>
                        <div>${formatDate(item.ngayTao)}</div>

                        <div style="color: var(--text-muted); font-weight: 500;">Mức độ ảnh hưởng:</div>
                        <div><span class="badge-status ${badgeClass}">${item.mucDoAnhHuong || 'Trung bình'}</span></div>

                        <div style="color: var(--text-muted); font-weight: 500;">Trạng thái xử lý:</div>
                        <div><span class="badge-status ${statusClass}">${item.trangThaiXuLy || 'Đang xử lý'}</span></div>

                        <div style="color: var(--text-muted); font-weight: 500;">TT Đồng bộ:</div>
                        <div>${syncStatusBadge}</div>

                        <div style="color: var(--text-muted); font-weight: 500; grid-column: span 2; margin-top: 8px; border-top: 1px dashed var(--border-color); padding-top: 8px;">Nội dung chi tiết:</div>
                        <div style="grid-column: span 2; background: #f8fafc; padding: 12px; border-radius: 6px; border: 1px solid var(--border-color); white-space: pre-line; font-size: 0.9rem;">${item.noiDungChiTiet}</div>
                    </div>
                    <div style="display: flex; justify-content: flex-end; gap: 12px; margin-top: 24px; border-top: 1px solid var(--border-color); padding-top: 16px;">
                        <button class="btn btn-secondary" onclick="document.getElementById('tt-detail-modal').remove()">Đóng</button>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    };

    window.openCreateTTModal = function (id = null) {
        let item = id ? mockData.thongTinTheoDoi.find(x => x.id === id) : null;
        let vbOptions = mockData.csdlQuocGia.map(v => {
            let isSel = item && item.vanBanLienQuan === v.ten ? 'selected' : '';
            return `<option value="${v.ten}" ${isSel}>${v.ten} (${v.soHieu})</option>`;
        }).join('');

        let modalHTML = `
            <div id="create-tt-modal" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); z-index: 9999; display: flex; align-items: center; justify-content: center;">
                <div class="glass-card" style="width: 700px; background: white; padding: 24px; box-shadow: 0 10px 25px rgba(0,0,0,0.2); max-height: 90vh; overflow-y: auto;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">
                        <h3 style="font-size: 1.15rem; font-weight: 600; color: var(--primary); margin: 0;">${item ? 'Cập nhật' : 'Nhập'} thông tin theo dõi thi hành pháp luật</h3>
                        <button class="icon-btn" onclick="document.getElementById('create-tt-modal').remove()" style="font-size: 1.5rem; line-height: 1;">&times;</button>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                        <div class="form-group" style="grid-column: span 2;">
                            <label class="form-label" style="font-weight: 600; display: block; margin-bottom: 6px;">Tiêu đề thông tin <span style="color:red">*</span></label>
                            <input type="text" id="create-tt-tieuDe" class="form-control" style="width: 100%; height: 38px; box-sizing: border-box;" placeholder="Tóm tắt ngắn gọn vấn đề..." value="${item ? item.tieuDe : ''}">
                        </div>
                        <div class="form-group">
                            <label class="form-label" style="font-weight: 600; display: block; margin-bottom: 6px;">Nguồn thông tin</label>
                            <select id="create-tt-nguon" class="form-control" style="width: 100%; height: 38px; box-sizing: border-box;">
                                <option ${item && item.nguonThongTin === 'Báo chí' ? 'selected' : ''}>Báo chí</option>
                                <option ${item && item.nguonThongTin === 'Thông tin đại chúng' ? 'selected' : ''}>Thông tin đại chúng</option>
                                <option ${item && item.nguonThongTin === 'Phản ánh kiến nghị' ? 'selected' : ''}>Phản ánh kiến nghị</option>
                                <option ${item && item.nguonThongTin === 'Thanh tra, kiểm tra' ? 'selected' : ''}>Thanh tra, kiểm tra</option>
                                <option ${item && item.nguonThongTin === 'Yêu cầu báo cáo' ? 'selected' : ''}>Yêu cầu báo cáo</option>
                                <option ${item && item.nguonThongTin === 'Kết nối hệ thống nguồn' ? 'selected' : ''}>Kết nối hệ thống nguồn</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label" style="font-weight: 600; display: block; margin-bottom: 6px;">Văn bản liên quan <span style="color:red">*</span></label>
                            <select id="create-tt-vanban" class="form-control" style="width: 100%; height: 38px; box-sizing: border-box;">
                                ${vbOptions}
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label" style="font-weight: 600; display: block; margin-bottom: 6px;">Điều/Khoản liên quan</label>
                            <input type="text" id="create-tt-dieukhoan" class="form-control" style="width: 100%; height: 38px; box-sizing: border-box;" placeholder="VD: Điều 14" value="${item && item.dieuKhoanLienQuan ? item.dieuKhoanLienQuan : ''}">
                        </div>
                        <div class="form-group">
                            <label class="form-label" style="font-weight: 600; display: block; margin-bottom: 6px;">Địa bàn phát sinh</label>
                            <input type="text" id="create-tt-diaban" class="form-control" style="width: 100%; height: 38px; box-sizing: border-box;" placeholder="VD: Hà Nội" value="${item ? item.diaBan : ''}">
                        </div>
                        <div class="form-group">
                            <label class="form-label" style="font-weight: 600; display: block; margin-bottom: 6px;">Lĩnh vực theo dõi</label>
                            <select id="create-tt-linhvuc" class="form-control" style="width: 100%; height: 38px; box-sizing: border-box;">
                                <option ${item && item.linhVuc === 'Đất đai' ? 'selected' : ''}>Đất đai</option>
                                <option ${item && item.linhVuc === 'An toàn thực phẩm' ? 'selected' : ''}>An toàn thực phẩm</option>
                                <option ${item && item.linhVuc === 'Thủy sản' ? 'selected' : ''}>Thủy sản</option>
                                <option ${item && item.linhVuc === 'Tài nguyên và Môi trường' ? 'selected' : ''}>Tài nguyên và Môi trường</option>
                                <option ${item && item.linhVuc === 'Khác' ? 'selected' : ''}>Khác</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label" style="font-weight: 600; display: block; margin-bottom: 6px;">Mức độ ảnh hưởng</label>
                            <select id="create-tt-mucdo" class="form-control" style="width: 100%; height: 38px; box-sizing: border-box;">
                                <option ${item && item.mucDoAnhHuong === 'Thấp' ? 'selected' : ''}>Thấp</option>
                                <option ${item && item.mucDoAnhHuong === 'Trung bình' ? 'selected' : ''}>Trung bình</option>
                                <option ${item && item.mucDoAnhHuong === 'Cao' ? 'selected' : ''}>Cao</option>
                                <option ${item && item.mucDoAnhHuong === 'Nghiêm trọng' ? 'selected' : ''}>Nghiêm trọng</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label" style="font-weight: 600; display: block; margin-bottom: 6px;">Trạng thái xử lý</label>
                            <select id="create-tt-trangthai" class="form-control" style="width: 100%; height: 38px; box-sizing: border-box;">
                                <option ${item && item.trangThaiXuLy === 'Đang xử lý' ? 'selected' : ''}>Đang xử lý</option>
                                <option ${item && item.trangThaiXuLy === 'Đã xử lý' ? 'selected' : ''}>Đã xử lý</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label" style="font-weight: 600; display: block; margin-bottom: 6px;">Ngày tạo</label>
                            <input type="date" id="create-tt-ngayTao" class="form-control" style="width: 100%; height: 38px; box-sizing: border-box;" value="${item ? item.ngayTao : new Date().toISOString().split('T')[0]}">
                        </div>
                        <div class="form-group" style="grid-column: span 2;">
                            <label class="form-label" style="font-weight: 600; display: block; margin-bottom: 6px;">Nội dung chi tiết <span style="color:red">*</span></label>
                            <textarea id="create-tt-noidung" class="form-control" style="width: 100%; box-sizing: border-box;" rows="4" placeholder="Mô tả cụ thể nội dung phản ánh vướng mắc v.v...">${item ? item.noiDungChiTiet : ''}</textarea>
                        </div>
                    </div>
                    <div style="display: flex; justify-content: flex-end; gap: 12px; margin-top: 24px; border-top: 1px solid var(--border-color); padding-top: 16px;">
                        <button class="btn btn-secondary" onclick="document.getElementById('create-tt-modal').remove()">Hủy</button>
                        <button class="btn btn-primary" onclick="saveNewTTItem('${item ? item.id : ''}')">Lưu thông tin</button>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    };

    window.saveNewTTItem = function (id = '') {
        const tieuDe = document.getElementById('create-tt-tieuDe').value.trim();
        const vanBan = document.getElementById('create-tt-vanban').value;
        const noiDung = document.getElementById('create-tt-noidung').value.trim();

        if (!tieuDe || !vanBan || !noiDung) {
            alert('Vui lòng nhập đầy đủ các trường bắt buộc!');
            return;
        }

        const nguonThongTin = document.getElementById('create-tt-nguon').value;
        const dieuKhoanLienQuan = document.getElementById('create-tt-dieukhoan').value.trim();
        const diaBan = document.getElementById('create-tt-diaban').value.trim() || 'Trung ương';
        const linhVuc = document.getElementById('create-tt-linhvuc').value;
        const mucDoAnhHuong = document.getElementById('create-tt-mucdo').value;
        const trangThaiXuLy = document.getElementById('create-tt-trangthai').value;
        const ngayTao = document.getElementById('create-tt-ngayTao').value;

        if (id) {
            let item = mockData.thongTinTheoDoi.find(x => x.id === id);
            if (item) {
                item.tieuDe = tieuDe;
                item.nguonThongTin = nguonThongTin;
                item.vanBanLienQuan = vanBan;
                item.dieuKhoanLienQuan = dieuKhoanLienQuan;
                item.diaBan = diaBan;
                item.linhVuc = linhVuc;
                item.mucDoAnhHuong = mucDoAnhHuong;
                item.noiDungChiTiet = noiDung;
                item.trangThaiXuLy = trangThaiXuLy;
                item.ngayTao = ngayTao;
            }
            alert('Đã cập nhật bản ghi thành công!');
        } else {
            mockData.thongTinTheoDoi.unshift({
                id: 'TT' + String(mockData.thongTinTheoDoi.length + 1).padStart(2, '0'),
                tieuDe: tieuDe,
                nguonThongTin: nguonThongTin,
                vanBanLienQuan: vanBan,
                dieuKhoanLienQuan: dieuKhoanLienQuan,
                diaBan: diaBan,
                linhVuc: linhVuc,
                mucDoAnhHuong: mucDoAnhHuong,
                noiDungChiTiet: noiDung,
                taiLieuDinhKem: 'document_manual_uploaded.pdf',
                trangThaiXuLy: trangThaiXuLy,
                ngayTao: ngayTao,
                isManual: true
            });
            alert('Đã thêm bản ghi Thông tin theo dõi THPL thành công!');
        }

        document.getElementById('create-tt-modal').remove();
        renderThuThapTabContent();
    };

    function renderTTCSDL(container) {
        const pageSize = 10;

        let filtered = mockData.thongTinTheoDoi.filter(item => {
            if (window.ttFilters.nguon && item.nguonThongTin !== window.ttFilters.nguon) return false;
            if (window.ttFilters.linhVuc && item.linhVuc !== window.ttFilters.linhVuc) return false;
            if (window.ttFilters.chuDeId && item.chuDeId !== window.ttFilters.chuDeId) return false;
            if (window.ttFilters.trangThaiDongBo) {
                let status = item.trangThaiDongBo || 'Chưa xử lý';
                if (window.ttFilters.trangThaiDongBo !== status) return false;
            }
            if (window.ttFilters.tuNgay && item.ngayTao && item.ngayTao < window.ttFilters.tuNgay) return false;
            if (window.ttFilters.denNgay && item.ngayTao && item.ngayTao > window.ttFilters.denNgay) return false;
            if (window.ttFilters.search) {
                let s = window.ttFilters.search.toLowerCase();
                let matchTieuDe = item.tieuDe && item.tieuDe.toLowerCase().includes(s);
                let matchDetail = item.noiDungChiTiet && item.noiDungChiTiet.toLowerCase().includes(s);
                let matchVanBan = item.vanBanLienQuan && item.vanBanLienQuan.toLowerCase().includes(s);
                if (!matchTieuDe && !matchDetail && !matchVanBan) return false;
            }
            return true;
        });

        const totalItems = filtered.length;
        const totalPages = Math.ceil(totalItems / pageSize) || 1;
        if (window.thongTinPage > totalPages) window.thongTinPage = totalPages;
        const startIndex = (window.thongTinPage - 1) * pageSize;
        const paginated = filtered.slice(startIndex, startIndex + pageSize);

        let rows = paginated.map((item, idx) => {
            const stt = startIndex + idx + 1;
            const isChecked = window.selectedTTIds.includes(item.id);

            // Fetch topic title if assigned
            let topicCell = `<span style="color: var(--text-muted); font-style: italic; font-size: 0.85rem;">Chưa phân nhóm</span>`;
            if (item.chuDeId) {
                const topic = mockData.chuDeList.find(c => c.id === item.chuDeId);
                if (topic) {
                    topicCell = `<span class="badge-status badge-success" style="background: rgba(99, 102, 241, 0.08); color: #6366f1; border: 1px solid rgba(99, 102, 241, 0.15); font-size: 0.8rem; padding: 4px 8px; border-radius: 4px;"><i class="fa-solid fa-tag"></i> ${topic.ten}</span>`;
                }
            }

            const phanLoaiOptions = ['Thông tin chính', 'Hỗ trợ', 'Có giá trị', 'Ít giá trị', 'Không có giá trị'];
            const currentPhanLoai = item.phanLoai || 'Có giá trị';
            const phanLoaiDropdown = `
                <select class="form-control" style="width: 140px; height: 32px; padding: 2px 8px; font-size: 0.85rem; border-radius: 6px; border: 1px solid var(--border-color); background-color: #fff;" onchange="window.updateTTPhanLoai('${item.id}', this.value)">
                    ${phanLoaiOptions.map(opt => `<option value="${opt}" ${currentPhanLoai === opt ? 'selected' : ''}>${opt}</option>`).join('')}
                </select>
            `;

            let syncStatus = item.trangThaiDongBo || 'Chưa xử lý';
            let syncStatusBadge = '';
            if (syncStatus === 'Đồng bộ') {
                syncStatusBadge = `<span class="badge-status badge-success" style="background: rgba(16,185,129,0.1); color: #10b981; border: 1px solid rgba(16,185,129,0.3);">Đồng bộ</span>`;
            } else if (syncStatus === 'Loại bỏ') {
                syncStatusBadge = `<span class="badge-status badge-danger" style="background: rgba(239,68,68,0.1); color: #ef4444; border: 1px solid rgba(239,68,68,0.3);">Loại bỏ</span>`;
            } else {
                syncStatusBadge = `<span class="badge-status badge-warning" style="background: rgba(245,158,11,0.1); color: #f59e0b; border: 1px solid rgba(245,158,11,0.3);">Chưa xử lý</span>`;
            }

            // 5 custom action buttons mapping
            const editBtn = item.isManual ?
                `<button class="btn-action-custom btn-blue-fill" title="Sửa thông tin thủ công" onclick="openCreateTTModal('${item.id}')"><i class="fa-solid fa-pencil"></i></button>` :
                `<button class="btn-action-custom btn-dimmed-fill" title="Không thể sửa thông tin đồng bộ" disabled><i class="fa-solid fa-pencil"></i></button>`;

            const syncBtn = !item.isManual ?
                `<button class="btn-action-custom btn-blue-fill" title="Dữ liệu đồng bộ từ: ${item.nguonThongTin}" onclick="alert('Dữ liệu được liên kết tự động từ hệ thống nguồn: ${item.nguonThongTin}')"><i class="fa-solid fa-link"></i></button>` :
                `<button class="btn-action-custom btn-dimmed-fill" title="Bản ghi nhập thủ công (không có liên kết nguồn)" disabled><i class="fa-solid fa-link"></i></button>`;

            const approveBtn = `<button class="btn-action-custom btn-green-fill" title="Đồng bộ thông tin" onclick="updateTTStatus('${item.id}', 'Đồng bộ')"><i class="fa-solid fa-check-double"></i></button>`;
            const rejectBtn = `<button class="btn-action-custom btn-orange-fill" title="Loại bỏ thông tin" onclick="updateTTStatus('${item.id}', 'Loại bỏ')"><i class="fa-solid fa-ban"></i></button>`;

            return `
                <tr data-id="${item.id}">
                    <td style="text-align: center;"><input type="checkbox" class="tt-row-checkbox" value="${item.id}" ${isChecked ? 'checked' : ''} onchange="toggleTTRowSelect(this)" style="cursor: pointer; width: 16px; height: 16px; accent-color: var(--primary);"></td>
                    <td style="text-align: center;">${stt}</td>
                    <td style="max-width: 350px; font-weight: 500; color: var(--text-main); white-space: normal;">
                        <div>${item.tieuDe}</div>
                    </td>
                    <td><span class="badge-status badge-success" style="background: rgba(29,78,216,0.05); color: var(--primary); border: 1px solid rgba(29,78,216,0.2);">${item.nguonThongTin}</span></td>
                    <td>${item.linhVuc}</td>
                    <td>${topicCell}</td>
                    <td>${phanLoaiDropdown}</td>
                    <td>${formatDate(item.ngayTao)}</td>
                    <td>${syncStatusBadge}</td>
                    <td>
                        <div style="display: flex; gap: 4px; align-items: center;">
                            <button class="btn-action-custom btn-blue-fill" title="Xem chi tiết" onclick="viewTTDetail('${item.id}')"><i class="fa-solid fa-eye"></i></button>
                            ${approveBtn}
                            ${rejectBtn}
                            ${editBtn}
                            ${syncBtn}
                            <button class="btn-action-custom btn-red-fill" title="Xóa" onclick="deleteTTItem('${item.id}')"><i class="fa-solid fa-trash"></i></button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');

        // Prepare topic filter options
        const topicFilterOptions = mockData.chuDeList.map(c => `
            <option value="${c.id}" ${window.ttFilters.chuDeId === c.id ? 'selected' : ''}>${c.ten}</option>
        `).join('');

        container.innerHTML = `
            <style>
                .btn-action-custom {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    width: 28px;
                    height: 28px;
                    border-radius: 6px;
                    border: none;
                    cursor: pointer;
                    font-size: 0.8rem;
                    color: white !important;
                    padding: 0;
                    margin: 0;
                    box-shadow: 0 1px 2px rgba(0,0,0,0.1);
                    transition: transform 0.1s ease;
                }
                .btn-action-custom:active:not([disabled]) {
                    transform: scale(0.95);
                }
                .btn-action-custom.btn-blue-fill {
                    background-color: #2b6cb0 !important;
                }
                .btn-action-custom.btn-blue-fill:hover {
                    background-color: #2b6cb0 !important;
                    opacity: 0.9;
                }
                .btn-action-custom.btn-green-fill {
                    background-color: #38a169 !important;
                }
                .btn-action-custom.btn-green-fill:hover {
                    background-color: #38a169 !important;
                    opacity: 0.9;
                }
                .btn-action-custom.btn-orange-fill {
                    background-color: #dd6b20 !important;
                }
                .btn-action-custom.btn-orange-fill:hover {
                    background-color: #dd6b20 !important;
                    opacity: 0.9;
                }
                .btn-action-custom.btn-red-fill {
                    background-color: #e53e3e !important;
                }
                .btn-action-custom.btn-red-fill:hover {
                    background-color: #e53e3e !important;
                    opacity: 0.9;
                }
                .btn-action-custom.btn-dimmed-fill {
                    background-color: #edf2f7 !important;
                    color: #a0aec0 !important;
                    cursor: not-allowed;
                    box-shadow: none;
                }
            </style>
            <!-- Filters row -->
            <div style="display: flex; justify-content: space-between; margin-bottom: 20px; align-items: center; flex-wrap: wrap; gap: 12px; width: 100%;">
                <div style="display: flex; gap: 12px; flex-wrap: wrap; align-items: center; flex: 1;">
                    <select class="form-control" style="width: 150px; height: 38px;" id="filter-tt-nguon" onchange="applyTTFilters()">
                        <option value="">Tất cả Nguồn</option>
                        <option value="Báo chí" ${window.ttFilters.nguon === 'Báo chí' ? 'selected' : ''}>Báo chí</option>
                        <option value="Thông tin đại chúng" ${window.ttFilters.nguon === 'Thông tin đại chúng' ? 'selected' : ''}>Thông tin đại chúng</option>
                        <option value="Phản ánh kiến nghị" ${window.ttFilters.nguon === 'Phản ánh kiến nghị' ? 'selected' : ''}>Phản ánh kiến nghị</option>
                        <option value="Thanh tra, kiểm tra" ${window.ttFilters.nguon === 'Thanh tra, kiểm tra' ? 'selected' : ''}>Thanh tra, kiểm tra</option>
                        <option value="Yêu cầu báo cáo" ${window.ttFilters.nguon === 'Yêu cầu báo cáo' ? 'selected' : ''}>Yêu cầu báo cáo</option>
                        <option value="Kết nối hệ thống nguồn" ${window.ttFilters.nguon === 'Kết nối hệ thống nguồn' ? 'selected' : ''}>Kết nối hệ thống nguồn</option>
                    </select>
                    <select class="form-control" style="width: 150px; height: 38px;" id="filter-tt-linhvuc" onchange="applyTTFilters()">
                        <option value="">Tất cả Lĩnh vực</option>
                        <option value="Đất đai" ${window.ttFilters.linhVuc === 'Đất đai' ? 'selected' : ''}>Đất đai</option>
                        <option value="An toàn thực phẩm" ${window.ttFilters.linhVuc === 'An toàn thực phẩm' ? 'selected' : ''}>An toàn thực phẩm</option>
                        <option value="Thủy sản" ${window.ttFilters.linhVuc === 'Thủy sản' ? 'selected' : ''}>Thủy sản</option>
                    </select>
                    <select class="form-control" style="width: 150px; height: 38px;" id="filter-tt-chude" onchange="applyTTFilters()">
                        <option value="">Tất cả Chủ đề</option>
                        ${topicFilterOptions}
                    </select>
                    <select class="form-control" style="width: 160px; height: 38px;" id="filter-tt-sync" onchange="applyTTFilters()">
                        <option value="">Tất cả TT đồng bộ</option>
                        <option value="Đồng bộ" ${window.ttFilters.trangThaiDongBo === 'Đồng bộ' ? 'selected' : ''}>Đồng bộ</option>
                        <option value="Loại bỏ" ${window.ttFilters.trangThaiDongBo === 'Loại bỏ' ? 'selected' : ''}>Loại bỏ</option>
                        <option value="Chưa xử lý" ${window.ttFilters.trangThaiDongBo === 'Chưa xử lý' ? 'selected' : ''}>Chưa xử lý</option>
                    </select>
                    <div style="display: flex; gap: 6px; align-items: center;">
                        <input type="date" class="form-control" style="width: 135px; height: 38px;" id="filter-tt-tungay" title="Từ ngày" value="${window.ttFilters.tuNgay || ''}" onchange="applyTTFilters()">
                        <span style="color: var(--text-muted); font-size: 0.85rem;">-</span>
                        <input type="date" class="form-control" style="width: 135px; height: 38px;" id="filter-tt-denngay" title="Đến ngày" value="${window.ttFilters.denNgay || ''}" onchange="applyTTFilters()">
                    </div>
                    <input type="text" class="form-control" placeholder="Tìm tiêu đề, văn bản..." style="width: 230px; height: 38px;" id="filter-tt-search" value="${window.ttFilters.search || ''}" oninput="applyTTFilters()">
                    <button class="btn btn-secondary" onclick="resetTTFilters()" style="height: 38px; display: flex; align-items: center; gap: 6px; font-size: 0.9rem; padding: 0 12px;"><i class="fa-solid fa-rotate-left"></i> Reset</button>
                    <button class="btn btn-primary" id="btn-tt-gomnhom" onclick="openGomNhomModal()" style="height: 38px; display: flex; align-items: center; gap: 6px; font-size: 0.9rem; padding: 0 12px;" disabled>
                        <i class="fa-solid fa-object-group"></i> Gom nhóm
                    </button>
                </div>
                <button class="btn btn-primary" onclick="openCreateTTModal()" style="height: 38px; display: flex; align-items: center; gap: 6px; font-size: 0.9rem; padding: 0 16px;"><i class="fa-solid fa-plus"></i> Nhập thông tin thủ công</button>
            </div>

            <div class="table-container">
                <table class="data-table" id="tt-general-table">
                    <thead>
                        <tr>
                            <th style="width: 40px; text-align: center;"><input type="checkbox" id="tt-select-all" onchange="toggleTTSelectAll(this)" style="cursor: pointer; width: 16px; height: 16px; accent-color: var(--primary);"></th>
                            <th style="width: 50px; text-align: center;">STT</th>
                            <th>Tiêu đề thông tin</th>
                            <th>Nguồn</th>
                            <th>Lĩnh vực</th>
                            <th>Chủ đề</th>
                            <th>Phân loại</th>
                            <th>Ngày nhập</th>
                            <th>TT Đồng bộ</th>
                            <th style="width: 120px;">Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rows.length ? rows : '<tr><td colspan="10" style="text-align: center; padding: 24px; color: var(--text-muted);">Không tìm thấy dữ liệu thông tin phù hợp</td></tr>'}
                    </tbody>
                </table>
            </div>
            
            ${window.renderPaginationUI(totalItems, window.thongTinPage, pageSize, 'window.changeTTPage')}
        `;

        // Reset check-all status if active selections are empty
        const checkAll = document.getElementById('tt-select-all');
        if (checkAll) {
            checkAll.checked = (window.selectedTTIds.length > 0 && window.selectedTTIds.length === paginated.length);
        }
        toggleGomNhomButtonState();
    }

    window.changeTTPage = function (p) {
        window.thongTinPage = p;
        renderThuThapTabContent();
    };

    function renderThuThapTabContent() {
        const container = document.getElementById('thu-thap-tab-content');
        if (container) {
            container.innerHTML = '';
            switch (window.thuThapTab) {
                case 'dashboard':
                    renderTTDashboard(container);
                    break;
                case 'csdl':
                    renderTTCSDL(container);
                    break;
                case 'kenh1':
                    renderTTKenh1(container);
                    break;
                case 'kenh2':
                    renderTTKenh2(container);
                    break;
                case 'kenh3':
                    renderTTKenh3(container);
                    break;
                case 'kenh4':
                    renderTTKenh4(container);
                    break;
                case 'dieutra':
                    renderTTDieuTra(container);
                    break;
                case 'chu-de':
                    renderTTChuDe(container);
                    break;
            }
        }
    }

    // --- TAB 3: BÁO CÁO CỦA CƠ QUAN (KÊNH 1) ---
    function renderTTKenh1(container) {
        const pageSize = 5;
        const totalItems = mockData.dotThuThapBaoCao.length;
        const totalPages = Math.ceil(totalItems / pageSize) || 1;
        if (window.yeuCauPage > totalPages) window.yeuCauPage = totalPages;
        const startIndex = (window.yeuCauPage - 1) * pageSize;
        const paginated = mockData.dotThuThapBaoCao.slice(startIndex, startIndex + pageSize);

        let rows = paginated.map((dot, idx) => {
            const stt = startIndex + idx + 1;
            const completed = dot.danhSachDonVi.filter(x => x.trangThai === 'Đã gửi báo cáo').length;
            const total = dot.danhSachDonVi.length;

            return `
                <tr>
                    <td style="text-align: center;">${stt}</td>
                    <td><strong>${dot.tenDot}</strong></td>
                    <td>${formatDate(dot.ngayTao)}</td>
                    <td><span style="font-size: 0.9rem; color: var(--text-main); font-weight: 500;">${dot.bieuMau}</span></td>
                    <td>
                        <div style="font-weight: 600; color: var(--primary);">${completed}/${total} đơn vị</div>
                        <div style="font-size: 0.8rem; color: var(--text-muted);">
                            Quá hạn: ${dot.danhSachDonVi.filter(x => x.trangThai === 'Quá hạn').length} | Chưa gửi: ${dot.danhSachDonVi.filter(x => x.trangThai === 'Chưa gửi').length}
                        </div>
                    </td>
                    <td>
                        <button class="btn btn-secondary" style="padding: 4px 8px; font-size: 0.8rem; border-color: var(--primary); color: var(--primary); background: transparent;" onclick="alert('Đã gửi thông báo đôn đốc thành công đến các đơn vị chưa hoàn thành!')"><i class="fa-solid fa-paper-plane"></i> Đôn đốc</button>
                    </td>
                </tr>
            `;
        }).join('');

        container.innerHTML = `
            <div style="display:flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <p style="color: var(--text-muted); font-size: 0.88rem; margin: 0;">Khởi tạo các đợt yêu cầu báo cáo định kỳ hoặc chuyên đề gửi các Sở, ban, ngành, địa phương để tổng hợp thông tin khó khăn vướng mắc.</p>
                <button class="btn btn-primary" onclick="openCreateDotModal()"><i class="fa-solid fa-plus"></i> Khởi tạo đợt thu thập</button>
            </div>

            <div class="table-container">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th style="width: 50px; text-align: center;">STT</th>
                            <th>Tên đợt yêu cầu thu thập thông tin</th>
                            <th>Ngày khởi tạo</th>
                            <th>Biểu mẫu / Phiếu khảo sát</th>
                            <th>Tiến độ báo cáo</th>
                            <th style="width: 120px;">Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rows.length ? rows : '<tr><td colspan="6" style="text-align: center; padding: 24px; color: var(--text-muted);">Không có đợt yêu cầu báo cáo nào</td></tr>'}
                    </tbody>
                </table>
            </div>
            ${window.renderPaginationUI(totalItems, window.yeuCauPage, pageSize, 'window.changeYeuCauPage')}
        `;
    }

    window.changeYeuCauPage = function (p) {
        window.yeuCauPage = p;
        renderThuThapTabContent();
    };

    window.openCreateDotModal = function () {
        const modal = document.createElement('div');
        modal.id = 'create-dot-modal';
        modal.style = 'position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); z-index: 9999; display: flex; align-items: center; justify-content: center;';
        modal.innerHTML = `
            <div class="glass-card animate-fade-in" style="width: 550px; padding: 24px; background: var(--bg-surface); border: 1px solid var(--border-color); border-radius: 8px;">
                <h3 style="margin-top: 0; margin-bottom: 20px; color: var(--primary); border-bottom: 1px solid var(--border-color); padding-bottom: 10px;">Khởi tạo đợt yêu cầu báo cáo</h3>
                <div class="form-group" style="margin-bottom: 16px;">
                    <label class="form-label" style="font-weight: 600; margin-bottom: 6px; display: block;">Tên đợt yêu cầu thu thập <span style="color: red;">*</span></label>
                    <input type="text" id="dot-ten" class="form-control" placeholder="Ví dụ: Rà soát vướng mắc thi hành Luật Đất đai năm 2026..." style="width: 100%; height: 40px; box-sizing: border-box;">
                </div>
                <div class="form-group" style="margin-bottom: 16px;">
                    <label class="form-label" style="font-weight: 600; margin-bottom: 6px; display: block;">Biểu mẫu khảo sát áp dụng</label>
                    <select id="dot-bieumau" class="form-control" style="width: 100%; height: 40px; box-sizing: border-box;">
                        <option>Biểu mẫu rà soát khó khăn vướng mắc (E-Form)</option>
                        <option>Phiếu khảo sát cơ sở sản xuất kinh doanh (PDF)</option>
                        <option>Mẫu báo cáo định kỳ theo Thông tư (Word)</option>
                    </select>
                </div>
                <div class="form-group" style="margin-bottom: 24px;">
                    <label class="form-label" style="font-weight: 600; margin-bottom: 6px; display: block;">Danh sách đơn vị nhận yêu cầu</label>
                    <div style="display: flex; flex-direction: column; gap: 8px; max-height: 150px; overflow-y: auto; border: 1px solid var(--border-color); padding: 10px; border-radius: 6px; background: rgba(0,0,0,0.01);">
                        <label style="display:flex; align-items:center; gap: 8px; cursor:pointer;"><input type="checkbox" class="dot-dv-check" value="Sở Tài nguyên và Môi trường Hà Nội" checked> Sở Tài nguyên và Môi trường Hà Nội</label>
                        <label style="display:flex; align-items:center; gap: 8px; cursor:pointer;"><input type="checkbox" class="dot-dv-check" value="Sở Tài nguyên và Môi trường Bắc Ninh" checked> Sở Tài nguyên và Môi trường Bắc Ninh</label>
                        <label style="display:flex; align-items:center; gap: 8px; cursor:pointer;"><input type="checkbox" class="dot-dv-check" value="Sở Tài nguyên và Môi trường Đà Nẵng"> Sở Tài nguyên và Môi trường Đà Nẵng</label>
                        <label style="display:flex; align-items:center; gap: 8px; cursor:pointer;"><input type="checkbox" class="dot-dv-check" value="Sở Tài nguyên và Môi trường TP.HCM"> Sở Tài nguyên và Môi trường TP.HCM</label>
                    </div>
                </div>
                <div style="display: flex; justify-content: flex-end; gap: 12px;">
                    <button class="btn btn-secondary" onclick="document.getElementById('create-dot-modal').remove()">Hủy</button>
                    <button class="btn btn-primary" onclick="saveNewDotThuThap()">Khởi tạo & Gửi yêu cầu</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    };

    window.saveNewDotThuThap = function () {
        const ten = document.getElementById('dot-ten').value.trim();
        if (!ten) {
            alert('Vui lòng nhập tên đợt thu thập!');
            return;
        }

        const listDVs = [];
        document.querySelectorAll('.dot-dv-check:checked').forEach(cb => {
            listDVs.push({ donVi: cb.value, trangThai: 'Chưa gửi' });
        });

        if (listDVs.length === 0) {
            alert('Vui lòng chọn ít nhất một đơn vị nhận yêu cầu!');
            return;
        }

        mockData.dotThuThapBaoCao.unshift({
            id: 'DTT' + String(mockData.dotThuThapBaoCao.length + 1).padStart(2, '0'),
            tenDot: ten,
            ngayTao: new Date().toISOString().split('T')[0],
            bieuMau: document.getElementById('dot-bieumau').value,
            danhSachDonVi: listDVs
        });

        alert('Khởi tạo đợt yêu cầu báo cáo thành công!');
        document.getElementById('create-dot-modal').remove();
        renderThuThapTabContent();
    };

    // --- TAB 4: PHẢN ÁNH KIẾN NGHỊ (KÊNH 2) ---
    function renderTTKenh2(container) {
        const pageSize = 5;
        const totalItems = mockData.phanAnhKienNghiNguon.length;
        const totalPages = Math.ceil(totalItems / pageSize) || 1;
        if (window.phanAnhPage > totalPages) window.phanAnhPage = totalPages;
        const startIndex = (window.phanAnhPage - 1) * pageSize;
        const paginated = mockData.phanAnhKienNghiNguon.slice(startIndex, startIndex + pageSize);

        let rows = paginated.map((pa, idx) => {
            const stt = startIndex + idx + 1;

            // Check if processed
            const exists = mockData.thongTinTheoDoi.find(x => x.tieuDe === pa.tieuDe);
            const isProcessed = exists || pa.isSynced || pa.isDiscarded;

            // Keep original source status
            let displayStatus = pa.trangThai || 'Đang xử lý';

            return `
                <tr>
                    <td style="text-align: center;">${stt}</td>
                    <td><strong>${pa.tieuDe}</strong></td>
                    <td style="max-width: 300px; white-space: normal;">${pa.noiDung}</td>
                    <td>${formatDate(pa.thoiGian)}</td>
                    <td>${pa.donViXuLy}</td>
                    <td>${pa.capXuLy}</td>
                    <td><span class="badge-status badge-warning">${displayStatus}</span></td>
                    <td style="text-align: center;">
                        <div style="display:flex; gap: 8px; align-items: center; justify-content: center;">
                            ${!isProcessed ? `
                                <button class="btn btn-primary" style="background: #00b074; border: 1px solid #00b074; color: white; display: inline-flex; align-items: center; gap: 6px; padding: 6px 16px; border-radius: 6px; font-weight: 600; font-size: 0.85rem; cursor: pointer; box-shadow: 0 1px 2px rgba(0,0,0,0.05);" onclick="syncFeedbackToCSDL('${pa.id}')"><i class="fa-solid fa-circle-down"></i> Đồng bộ</button>
                                <button class="btn" style="background: white; border: 1px solid #ef4444; color: #ef4444; display: inline-flex; align-items: center; gap: 6px; padding: 6px 16px; border-radius: 6px; font-weight: 600; font-size: 0.85rem; cursor: pointer; box-shadow: 0 1px 2px rgba(0,0,0,0.05);" onclick="discardFeedback('${pa.id}')"><i class="fa-solid fa-ban"></i> Loại bỏ</button>
                            ` : `<span style="font-size: 0.9rem; color: var(--text-muted); font-weight: 500; padding-left: 8px;">Đã xử lý</span>`}
                        </div>
                    </td>
                </tr>
            `;
        }).join('');

        container.innerHTML = `
            <div style="display:flex; justify-content: space-between; margin-bottom: 20px; align-items: center;">
                <p style="color: var(--text-muted); font-size: 0.88rem; margin: 0;">Đồng bộ trực tiếp dữ liệu phản ánh kiến nghị của người dân và doanh nghiệp liên quan đến văn bản quy phạm pháp luật.</p>
                <button class="btn btn-primary" onclick="syncAllFeedbacksSimulate(this)" style="background: #1e40af; border: none; color: white; display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px; border-radius: 6px; font-weight: 600; font-size: 0.88rem; cursor: pointer;"><i class="fa-solid fa-arrows-rotate"></i> Đồng bộ nhanh từ hệ thống PAKN</button>
            </div>

            <div class="table-container">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th style="width: 50px; text-align: center;">STT</th>
                            <th>TIÊU ĐỀ PHẢN ÁNH</th>
                            <th>NỘI DUNG</th>
                            <th>THỜI GIAN</th>
                            <th>ĐƠN VỊ TIẾP NHẬN</th>
                            <th>CẤP XỬ LÝ</th>
                            <th>TRẠNG THÁI NGUỒN</th>
                            <th style="width: 220px; text-align: center;">HÀNH ĐỘNG</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rows.length ? rows : '<tr><td colspan="8" style="text-align: center; padding: 24px; color: var(--text-muted);">Không tìm thấy dữ liệu phản ánh phù hợp</td></tr>'}
                    </tbody>
                </table>
            </div>
            ${window.renderPaginationUI(totalItems, window.phanAnhPage, pageSize, 'window.changePhanAnhPage')}
        `;
    }

    window.changePhanAnhPage = function (p) {
        window.phanAnhPage = p;
        renderThuThapTabContent();
    };

    window.syncFeedbackToCSDL = function (id) {
        let pa = mockData.phanAnhKienNghiNguon.find(x => x.id === id);
        if (!pa) return;

        // Check if already in CSDL
        let exists = mockData.thongTinTheoDoi.find(x => x.tieuDe === pa.tieuDe);
        if (exists) {
            pa.isSynced = true;
            renderThuThapTabContent();
            return;
        }

        mockData.thongTinTheoDoi.unshift({
            id: 'TT' + String(mockData.thongTinTheoDoi.length + 1).padStart(2, '0'),
            tieuDe: pa.tieuDe,
            nguonThongTin: 'Phản ánh kiến nghị',
            vanBanLienQuan: pa.tieuDe.includes('sổ đỏ') || pa.tieuDe.includes('đất') ? 'Luật Đất đai' : 'Luật An toàn thực phẩm',
            dieuKhoanLienQuan: '',
            diaBan: pa.donViXuLy.replace('UBND Tỉnh ', ''),
            linhVuc: pa.tieuDe.includes('sổ đỏ') || pa.tieuDe.includes('đất') ? 'Đất đai' : 'An toàn thực phẩm',
            phanLoai: 'Có giá trị',
            noiDungChiTiet: pa.noiDung,
            taiLieuDinhKem: 'pakn_he_thong_dong_bo.pdf',
            trangThaiXuLy: 'Đang xử lý',
            ngayTao: new Date().toISOString().split('T')[0]
        });

        pa.isSynced = true;
        renderThuThapTabContent();
    };

    window.discardFeedback = function (id) {
        let pa = mockData.phanAnhKienNghiNguon.find(x => x.id === id);
        if (pa) {
            pa.isDiscarded = true;
            renderThuThapTabContent();
        }
    };

    window.syncAllFeedbacksSimulate = function (btn) {
        let originalText = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Đang đồng bộ...';

        setTimeout(() => {
            btn.disabled = false;
            btn.innerHTML = originalText;

            let count = 0;
            mockData.phanAnhKienNghiNguon.forEach(pa => {
                let exists = mockData.thongTinTheoDoi.find(x => x.tieuDe === pa.tieuDe);
                if (!exists && !pa.isDiscarded && !pa.isSynced) {
                    pa.isSynced = true;
                    mockData.thongTinTheoDoi.unshift({
                        id: 'TT' + String(mockData.thongTinTheoDoi.length + 1).padStart(2, '0'),
                        tieuDe: pa.tieuDe,
                        nguonThongTin: 'Phản ánh kiến nghị',
                        vanBanLienQuan: pa.tieuDe.includes('sổ đỏ') || pa.tieuDe.includes('đất') ? 'Luật Đất đai' : 'Luật An toàn thực phẩm',
                        dieuKhoanLienQuan: '',
                        diaBan: pa.donViXuLy.replace('UBND Tỉnh ', ''),
                        linhVuc: pa.tieuDe.includes('sổ đỏ') || pa.tieuDe.includes('đất') ? 'Đất đai' : 'An toàn thực phẩm',
                        phanLoai: 'Có giá trị',
                        noiDungChiTiet: pa.noiDung,
                        taiLieuDinhKem: 'pakn_he_thong_dong_bo.pdf',
                        trangThaiXuLy: 'Đang xử lý',
                        ngayTao: new Date().toISOString().split('T')[0]
                    });
                    count++;
                } else if (exists) {
                    pa.isSynced = true;
                }
            });

            alert(`Đồng bộ hoàn tất! Đã thêm mới ${count} phản ánh kiến nghị vào CSDL.`);
            renderThuThapTabContent();
        }, 800);
    };

    // --- TAB 5: THÔNG TIN ĐẠI CHÚNG (KÊNH 3) ---
    function renderTTKenh3(container) {
        const pageSize = 5;
        const totalItems = mockData.tinBaoChiNguon.length;
        const totalPages = Math.ceil(totalItems / pageSize) || 1;
        if (window.tinBaoChiPage > totalPages) window.tinBaoChiPage = totalPages;
        const startIndex = (window.tinBaoChiPage - 1) * pageSize;
        const paginated = mockData.tinBaoChiNguon.slice(startIndex, startIndex + pageSize);

        let articlesHTML = paginated.map((art) => {
            return `
                <div class="glass-card" style="padding: 16px; margin-top: 16px; border: 1px solid var(--border-color); background: #f8fafc; border-radius: 8px;">
                    <div style="display:flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
                        <h4 style="margin: 0; color: var(--primary); font-size: 1rem; font-weight: 600;">${art.tieuDe}</h4>
                        <div style="display: flex; gap: 6px;">
                            <span class="badge-status" style="background: rgba(59, 130, 246, 0.05); color: var(--primary); font-weight: 600; font-size: 0.75rem;">${art.kenhThongTin || 'Báo điện tử'}</span>
                            <span class="badge-status" style="background: rgba(16,185,129,0.05); color: #10b981; font-weight: 600; font-size: 0.75rem;">${art.tenBao}</span>
                        </div>
                    </div>
                    <p style="font-size: 0.85rem; color: var(--text-muted); margin: 4px 0;"><i class="fa-regular fa-calendar"></i> Đăng ngày: ${formatDate(art.ngayDang)} | Lĩnh vực: ${art.linhVuc} | Địa bàn: ${art.diaBan}</p>
                    <p style="font-size: 0.9rem; line-height: 1.4; color: var(--text-main); margin-top: 8px;">${art.tomTat}</p>
                    
                    <div style="font-size: 0.85rem; margin-top: 12px; border-top: 1px solid #e2e8f0; padding-top: 8px; display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <span>Văn bản liên quan: <strong>${art.vanBanLienQuan} (Khoản/Điều: ${art.dieuKhoanLienQuan || 'N/A'})</strong></span>
                            ${art.duongDan ? `<a href="${art.duongDan}" target="_blank" style="margin-left: 12px; color: var(--primary); text-decoration: none;"><i class="fa-solid fa-up-right-from-square"></i> Xem chi tiết</a>` : ''}
                        </div>
                        <div style="display: flex; gap: 8px;">
                            <button class="btn btn-primary" style="padding: 4px 8px; font-size: 0.8rem; background: #10b981; border-color: #10b981;" onclick="syncPressArticleToCSDL('${art.id}')"><i class="fa-solid fa-circle-down"></i> Đồng bộ</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        container.innerHTML = `
            <div style="display:flex; justify-content: space-between; align-items: center;">
                <p style="color: var(--text-muted); font-size: 0.88rem; margin: 0;">Quản lý tin bài từ các báo điện tử, đài phát thanh truyền hình liên quan đến các vướng mắc áp dụng pháp luật.</p>
                <button class="btn btn-primary" onclick="openCreatePressModal()"><i class="fa-solid fa-plus"></i> Nhập thông tin đại chúng</button>
            </div>
            
            <div style="margin-top: 10px;">
                ${articlesHTML.length ? articlesHTML : '<div style="text-align: center; padding: 30px; color: var(--text-muted);">Không có bài viết nào</div>'}
            </div>
            ${window.renderPaginationUI(totalItems, window.tinBaoChiPage, pageSize, 'window.changeTinBaoChiPage')}
        `;
    }

    window.changeTinBaoChiPage = function (p) {
        window.tinBaoChiPage = p;
        renderThuThapTabContent();
    };

    window.syncPressArticleToCSDL = function (id) {
        let art = mockData.tinBaoChiNguon.find(x => x.id === id);
        if (!art) return;

        let exists = mockData.thongTinTheoDoi.find(x => x.tieuDe === art.tieuDe);
        if (exists) {
            return;
        }

        mockData.thongTinTheoDoi.unshift({
            id: 'TT' + String(mockData.thongTinTheoDoi.length + 1).padStart(2, '0'),
            tieuDe: art.tieuDe,
            nguonThongTin: 'Thông tin đại chúng',
            vanBanLienQuan: art.vanBanLienQuan,
            dieuKhoanLienQuan: art.dieuKhoanLienQuan || '',
            diaBan: art.diaBan,
            linhVuc: art.linhVuc,
            phanLoai: 'Thông tin chính',
            noiDungChiTiet: art.tomTat + `\n(Xem chi tiết tại: ${art.duongDan})`,
            taiLieuDinhKem: art.fileDinhKem || 'tin_bao_chi.pdf',
            trangThaiXuLy: 'Chưa xử lý',
            ngayTao: new Date().toISOString().split('T')[0],
            isManual: true
        });

        renderThuThapTabContent();
    };

    window.openCreatePressModal = function () {
        const modal = document.createElement('div');
        modal.id = 'create-press-modal';
        modal.style = 'position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); z-index: 9999; display: flex; align-items: center; justify-content: center;';
        modal.innerHTML = `
            <div class="glass-card animate-fade-in" style="width: 550px; padding: 24px; background: var(--bg-surface); border: 1px solid var(--border-color); border-radius: 8px;">
                <h3 style="margin-top: 0; margin-bottom: 20px; color: var(--primary); border-bottom: 1px solid var(--border-color); padding-bottom: 10px;">Nhập bài viết thông tin đại chúng</h3>
                <div class="form-group" style="margin-bottom: 16px;">
                    <label class="form-label" style="font-weight: 600; margin-bottom: 6px; display: block;">Tiêu đề tin bài <span style="color: red;">*</span></label>
                    <input type="text" id="press-tieuDe" class="form-control" placeholder="Nhập tiêu đề..." style="width: 100%; height: 40px; box-sizing: border-box;">
                </div>
                <div class="form-group" style="margin-bottom: 16px;">
                    <label class="form-label" style="font-weight: 600; margin-bottom: 6px; display: block;">Kênh thông tin</label>
                    <select id="press-kenh" class="form-control" style="width: 100%; height: 40px; box-sizing: border-box;">
                        <option>Báo điện tử</option>
                        <option>Báo in</option>
                        <option>Đài Phát thanh / Truyền hình</option>
                        <option>Cổng thông tin điện tử</option>
                    </select>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px;">
                    <div class="form-group">
                        <label class="form-label" style="font-weight: 600; margin-bottom: 6px; display: block;">Tên cơ quan báo chí</label>
                        <input type="text" id="press-tenBao" class="form-control" placeholder="Ví dụ: Báo Nhân Dân, Dân Trí..." style="width: 100%; height: 40px; box-sizing: border-box;">
                    </div>
                    <div class="form-group">
                        <label class="form-label" style="font-weight: 600; margin-bottom: 6px; display: block;">Ngày đăng</label>
                        <input type="date" id="press-ngay" class="form-control" style="width: 100%; height: 40px; box-sizing: border-box;" value="${new Date().toISOString().split('T')[0]}">
                    </div>
                </div>
                <div class="form-group" style="margin-bottom: 16px;">
                    <label class="form-label" style="font-weight: 600; margin-bottom: 6px; display: block;">Tóm tắt nội dung vướng mắc <span style="color: red;">*</span></label>
                    <textarea id="press-tomtat" class="form-control" rows="3" placeholder="Tóm tắt ngắn gọn nội dung bất cập..." style="width: 100%; box-sizing: border-box;"></textarea>
                </div>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 20px;">
                    <div class="form-group">
                        <label class="form-label" style="font-weight: 600; margin-bottom: 6px; display: block;">Lĩnh vực</label>
                        <select id="press-linhvuc" class="form-control" style="width: 100%; height: 40px; box-sizing: border-box;">
                            <option>Đất đai</option>
                            <option>An toàn thực phẩm</option>
                            <option>Thủy sản</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label" style="font-weight: 600; margin-bottom: 6px; display: block;">Văn bản liên quan</label>
                        <input type="text" id="press-vb" class="form-control" placeholder="Ví dụ: Luật Đất đai" style="width: 100%; height: 40px; box-sizing: border-box;">
                    </div>
                </div>
                <div style="display: flex; justify-content: flex-end; gap: 12px;">
                    <button class="btn btn-secondary" onclick="document.getElementById('create-press-modal').remove()">Hủy</button>
                    <button class="btn btn-primary" onclick="saveNewPressArticle()">Lưu & Thêm</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    };

    window.saveNewPressArticle = function () {
        const tieuDe = document.getElementById('press-tieuDe').value.trim();
        const tomtat = document.getElementById('press-tomtat').value.trim();
        if (!tieuDe || !tomtat) {
            alert('Vui lòng nhập đầy đủ Tiêu đề và Tóm tắt!');
            return;
        }

        mockData.tinBaoChiNguon.unshift({
            id: 'BC' + String(mockData.tinBaoChiNguon.length + 1).padStart(2, '0'),
            tieuDe: tieuDe,
            kenhThongTin: document.getElementById('press-kenh').value,
            tenBao: document.getElementById('press-tenBao').value.trim() || 'Nguồn khác',
            ngayDang: document.getElementById('press-ngay').value,
            tomTat: tomtat,
            vanBanLienQuan: document.getElementById('press-vb').value.trim() || 'Chưa rõ',
            dieuKhoanLienQuan: '',
            diaBan: 'Toàn quốc',
            linhVuc: document.getElementById('press-linhvuc').value,
            fileDinhKem: 'press_article_manual.pdf'
        });

        alert('Thêm bài viết thông tin đại chúng thành công!');
        document.getElementById('create-press-modal').remove();
        renderThuThapTabContent();
    };

    // --- TAB 6: HOẠT ĐỘNG KIỂM TRA (KÊNH 4) ---
    function renderTTKenh4(container) {
        const pageSize = 5;
        const totalItems = mockData.hoatDongKiemTraKenh.length;
        const totalPages = Math.ceil(totalItems / pageSize) || 1;
        if (window.hoatDongPage > totalPages) window.hoatDongPage = totalPages;
        const startIndex = (window.hoatDongPage - 1) * pageSize;
        const paginated = mockData.hoatDongKiemTraKenh.slice(startIndex, startIndex + pageSize);

        let rows = paginated.map((kt, idx) => {
            const stt = startIndex + idx + 1;
            let isSynced = kt.trangThaiChuyen === 'Đã đồng bộ thành dữ liệu theo dõi';

            return `
                <tr>
                    <td style="text-align: center;">${stt}</td>
                    <td><strong>${kt.doanKiemTra}</strong></td>
                    <td>${kt.bienBan}</td>
                    <td style="max-width: 250px; white-space: normal;">${kt.ketLuan}</td>
                    <td style="max-width: 250px; white-space: normal;">${kt.kienNghi}</td>
                    <td><span class="badge-status ${isSynced ? 'badge-success' : 'badge-warning'}">${kt.trangThaiChuyen}</span></td>
                    <td>
                        <div style="display:flex; gap: 8px;">
                            ${!isSynced ? `
                                <button class="btn btn-primary" style="padding: 4px 8px; font-size: 0.8rem; background: #10b981; border-color: #10b981;" onclick="syncKiemTraToCSDL('${kt.id}')"><i class="fa-solid fa-arrows-spin"></i> Đồng bộ ngay</button>
                            ` : `<span style="font-size: 0.85rem; color: var(--text-muted); font-weight: 500;">Đã chuyển đổi</span>`}
                        </div>
                    </td>
                </tr>
            `;
        }).join('');

        container.innerHTML = `
            <div class="glass-card" style="margin-bottom: 24px; padding: 16px; background: rgba(16,185,129,0.02); border: 1px solid var(--border-color); border-radius: 8px;">
                <h3 style="font-size: 1.05rem; color: var(--primary); margin-top: 0; font-weight: 600;"><i class="fa-solid fa-clipboard-check"></i> Chuyển đổi tự động từ Hoạt động kiểm tra thi hành</h3>
                <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 0;">Khi các đoàn kiểm tra hoàn tất hoạt động kiểm tra thực địa, hệ thống sẽ tự động tổng hợp kết quả (Biên bản làm việc, Kết luận, Kiến nghị sửa đổi chính sách) để đồng bộ làm dữ liệu đầu vào phục vụ theo dõi thi hành pháp luật.</p>
            </div>

            <div class="table-container">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th style="width: 50px; text-align: center;">STT</th>
                            <th>Đoàn kiểm tra</th>
                            <th>Biên bản làm việc</th>
                            <th>Kết luận kiểm tra</th>
                            <th>Kiến nghị sửa đổi</th>
                            <th>Trạng thái nguồn</th>
                            <th style="width: 140px;">Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rows.length ? rows : '<tr><td colspan="7" style="text-align: center; padding: 24px; color: var(--text-muted);">Không có hoạt động kiểm tra nào</td></tr>'}
                    </tbody>
                </table>
            </div>
            ${window.renderPaginationUI(totalItems, window.hoatDongPage, pageSize, 'window.changeHoatDongPage')}
        `;
    }

    window.changeHoatDongPage = function (p) {
        window.hoatDongPage = p;
        renderThuThapTabContent();
    };

    window.syncKiemTraToCSDL = function (id) {
        let kt = mockData.hoatDongKiemTraKenh.find(x => x.id === id);
        if (!kt) return;

        mockData.thongTinTheoDoi.unshift({
            id: 'TT' + String(mockData.thongTinTheoDoi.length + 1).padStart(2, '0'),
            tieuDe: `Kiến nghị từ ${kt.doanKiemTra}`,
            nguonThongTin: 'Thanh tra, kiểm tra',
            vanBanLienQuan: kt.ketLuan.includes('Đất đai') ? 'Luật Đất đai' : 'Luật Thủy sản',
            dieuKhoanLienQuan: '',
            diaBan: 'Bắc Ninh',
            linhVuc: kt.ketLuan.includes('Đất đai') ? 'Đất đai' : 'Thủy sản',
            phanLoai: 'Có giá trị',
            noiDungChiTiet: `Biên bản: ${kt.bienBan}\nKết luận: ${kt.ketLuan}\nKiến nghị chính: ${kt.kienNghi}`,
            taiLieuDinhKem: 'bien_ban_kiem_tra.pdf',
            trangThaiXuLy: 'Chưa xử lý',
            ngayTao: new Date().toISOString().split('T')[0]
        });

        kt.trangThaiChuyen = 'Đã đồng bộ thành dữ liệu theo dõi';
        renderThuThapTabContent();
    };

    // --- TAB 7: KẾT NỐI HỆ THỐNG NGUỒN (KÊNH 5) ---
    function renderTTKenh5(container) {
        const pageSize = 5;
        const totalItems = mockData.heThongNguonKetNoi.length;
        const totalPages = Math.ceil(totalItems / pageSize) || 1;
        if (window.ketNoiPage > totalPages) window.ketNoiPage = totalPages;
        const startIndex = (window.ketNoiPage - 1) * pageSize;
        const paginated = mockData.heThongNguonKetNoi.slice(startIndex, startIndex + pageSize);

        let rows = paginated.map((kn, idx) => {
            const stt = startIndex + idx + 1;
            let warnClass = 'badge-warning';
            if (kn.trangThaiCanhBao === 'Cảnh báo đỏ') warnClass = 'badge-danger';
            if (kn.trangThaiCanhBao === 'Cảnh báo xanh') warnClass = 'badge-success';

            return `
                <tr>
                    <td style="text-align: center;">${stt}</td>
                    <td><strong>${kn.heThongNguon}</strong></td>
                    <td style="max-width: 350px; white-space: normal;">${kn.chiSoCanhBao}</td>
                    <td><span class="badge-status ${warnClass}">${kn.trangThaiCanhBao}</span></td>
                    <td>${kn.vanBanLienQuan}</td>
                    <td>
                        <button class="btn btn-primary" style="padding: 4px 8px; font-size: 0.8rem; background: #10b981; border-color: #10b981;" onclick="syncKetNoiToCSDL('${kn.id}')"><i class="fa-solid fa-arrow-down-short-wide"></i> Tạo vướng mắc</button>
                    </td>
                </tr>
            `;
        }).join('');

        container.innerHTML = `
            <div style="display:flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <p style="color: var(--text-muted); font-size: 0.88rem; margin: 0;">Theo dõi các cảnh báo tự động do các hệ thống nghiệp vụ (Một cửa điện tử, Cơ sở dữ liệu tố tụng, Cổng PAKN quốc gia) liên thông phát hiện bất cập thực tế.</p>
            </div>

            <div class="table-container">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th style="width: 50px; text-align: center;">STT</th>
                            <th>Hệ thống nguồn liên thông</th>
                            <th>Chỉ số/Nội dung cảnh báo</th>
                            <th>Mức độ cảnh báo</th>
                            <th>Văn bản liên quan</th>
                            <th style="width: 150px;">Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rows.length ? rows : '<tr><td colspan="6" style="text-align: center; padding: 24px; color: var(--text-muted);">Không phát hiện cảnh báo liên thông nào</td></tr>'}
                    </tbody>
                </table>
            </div>
            ${window.renderPaginationUI(totalItems, window.ketNoiPage, pageSize, 'window.changeKetNoiPage')}
        `;
    }

    window.changeKetNoiPage = function (p) {
        window.ketNoiPage = p;
        renderThuThapTabContent();
    };

    // --- NEW TAB: ĐIỀU TRA, KHẢO SÁT ---
    window.dieuTraPage = 1;
    function renderTTDieuTra(container) {
        if (!mockData.dieuTraKhaoSat) {
            mockData.dieuTraKhaoSat = [
                { id: 'DT01', tieuDe: 'Khảo sát bất cập thi hành Luật Đất đai 2024 tại Bắc Ninh', doiTuong: 'Doanh nghiệp và công dân trên địa bàn', thoiGian: '2026-05-15 đến 2026-06-30', thamGia: 1250, trangThai: 'Đang mở' },
                { id: 'DT02', tieuDe: 'Điều tra khó khăn thực hiện TTHC ngành Y tế tỉnh Bắc Ninh', doiTuong: 'Cán bộ phòng y tế cấp huyện, thị xã', thoiGian: '2026-06-01 đến 2026-06-25', thamGia: 420, trangThai: 'Đang mở' },
                { id: 'DT03', tieuDe: 'Khảo sát ý kiến về số hóa hồ sơ hộ tịch tại Phường Kinh Bắc', doiTuong: 'Công dân cư trú trên địa bàn phường', thoiGian: '2026-04-10 đến 2026-05-10', thamGia: 850, trangThai: 'Đã đóng' }
            ];
        }

        const pageSize = 5;
        const totalItems = mockData.dieuTraKhaoSat.length;
        const totalPages = Math.ceil(totalItems / pageSize) || 1;
        if (window.dieuTraPage > totalPages) window.dieuTraPage = totalPages;
        const startIndex = (window.dieuTraPage - 1) * pageSize;
        const paginated = mockData.dieuTraKhaoSat.slice(startIndex, startIndex + pageSize);

        let rows = paginated.map((dt, idx) => {
            const stt = startIndex + idx + 1;
            let statusClass = 'badge-success';
            if (dt.trangThai === 'Đã đóng') statusClass = 'badge-secondary';

            return `
                <tr>
                    <td style="text-align: center;">${stt}</td>
                    <td><strong>${dt.tieuDe}</strong></td>
                    <td>${dt.doiTuong}</td>
                    <td>${dt.thoiGian}</td>
                    <td style="text-align: center; font-weight: 600;">${dt.thamGia.toLocaleString()}</td>
                    <td><span class="badge-status ${statusClass}">${dt.trangThai}</span></td>
                    <td>
                        <div style="display:flex; gap: 8px;">
                            <button class="btn btn-primary" style="padding: 4px 8px; font-size: 0.8rem; background: var(--primary); border-color: var(--primary);" onclick="alert('Đang tải kết quả chi tiết cuộc khảo sát: ${dt.tieuDe}')"><i class="fa-solid fa-chart-simple"></i> Thống kê</button>
                            <button class="btn btn-secondary" style="padding: 4px 8px; font-size: 0.8rem;" onclick="alert('Đang mở form chi tiết cuộc khảo sát.')"><i class="fa-solid fa-eye"></i></button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');

        container.innerHTML = `
            <div style="display:flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <p style="color: var(--text-muted); font-size: 0.88rem; margin: 0;">Quản lý và tổ chức các cuộc điều tra, khảo sát ý kiến người dân, doanh nghiệp và cán bộ về những vướng mắc, bất cập trong quá trình thi hành pháp luật.</p>
                <button class="btn btn-primary" onclick="alert('Tạo cuộc khảo sát mới')"><i class="fa-solid fa-plus"></i> Tạo cuộc khảo sát</button>
            </div>

            <div class="table-container">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th style="width: 50px; text-align: center;">STT</th>
                            <th>Tên cuộc điều tra/khảo sát</th>
                            <th>Đối tượng khảo sát</th>
                            <th>Thời hạn khảo sát</th>
                            <th style="width: 120px; text-align: center;">Số tham gia</th>
                            <th style="width: 100px;">Trạng thái</th>
                            <th style="width: 180px;">Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rows.length ? rows : '<tr><td colspan="7" style="text-align: center; padding: 24px; color: var(--text-muted);">Chưa có cuộc khảo sát nào được tạo</td></tr>'}
                    </tbody>
                </table>
            </div>
            ${window.renderPaginationUI(totalItems, window.dieuTraPage, pageSize, 'window.changeDieuTraPage')}
        `;
    }

    window.changeDieuTraPage = function (page) {
        window.dieuTraPage = page;
        renderThuThapTabContent();
    };

    window.syncKetNoiToCSDL = function (id) {
        let kn = mockData.heThongNguonKetNoi.find(x => x.id === id);
        if (!kn) return;

        mockData.thongTinTheoDoi.unshift({
            id: 'TT' + String(mockData.thongTinTheoDoi.length + 1).padStart(2, '0'),
            tieuDe: `Cảnh báo bất cập: ${kn.chiSoCanhBao.substring(0, 50)}...`,
            nguonThongTin: 'Kết nối hệ thống nguồn',
            vanBanLienQuan: kn.vanBanLienQuan,
            dieuKhoanLienQuan: '',
            diaBan: 'Hà Nội',
            linhVuc: kn.vanBanLienQuan.includes('Đất đai') ? 'Đất đai' : 'Thủy sản',
            phanLoai: 'Có giá trị',
            noiDungChiTiet: `Cảnh báo liên thông hệ thống nguồn:\nHệ thống phát hiện: ${kn.heThongNguon}\nNội dung cảnh báo: ${kn.chiSoCanhBao}\nMức độ: ${kn.trangThaiCanhBao}`,
            taiLieuDinhKem: 'he_thong_canh_bao_log.pdf',
            trangThaiXuLy: 'Đang xử lý',
            ngayTao: new Date().toISOString().split('T')[0]
        });

        renderThuThapTabContent();
    };

    // --- TAB 8: TẠO CHỦ ĐỀ (NEW TAB!) ---
    function renderTTChuDe(container) {
        let rows = mockData.chuDeList.map((c, idx) => {
            return `
                <tr>
                    <td style="text-align: center;">${idx + 1}</td>
                    <td><strong style="color: var(--primary);">${c.id}</strong></td>
                    <td><strong>${c.ten}</strong></td>
                    <td>${c.moTa || 'N/A'}</td>
                    <td>
                        <button class="btn" style="padding: 4px 8px; font-size: 0.8rem; background: rgba(239, 68, 68, 0.05); color: #ef4444; border: 1px solid #ef4444;" onclick="deleteTTChuDe('${c.id}')"><i class="fa-solid fa-trash"></i> Xóa</button>
                    </td>
                </tr>
            `;
        }).join('');

        container.innerHTML = `
            <div style="display: grid; grid-template-columns: 1fr 1.8fr; gap: 24px;">
                <!-- Add Topic Form -->
                <div class="glass-card" style="padding: 20px; border: 1px solid var(--border-color); background: rgba(59, 130, 246, 0.01);">
                    <h3 style="font-size: 1.1rem; color: var(--primary); margin-top: 0; margin-bottom: 20px; font-weight: 600;"><i class="fa-solid fa-plus"></i> Thêm chủ đề mới</h3>
                    
                    <div class="form-group" style="margin-bottom: 16px;">
                        <label class="form-label" style="font-weight: 600; margin-bottom: 6px; display: block;">Mã chủ đề <span style="color: red;">*</span></label>
                        <input type="text" id="new-cd-id" class="form-control" placeholder="Ví dụ: CD04..." style="width: 100%; height: 40px; box-sizing: border-box;">
                    </div>
                    
                    <div class="form-group" style="margin-bottom: 16px;">
                        <label class="form-label" style="font-weight: 600; margin-bottom: 6px; display: block;">Tên danh mục chủ đề <span style="color: red;">*</span></label>
                        <input type="text" id="new-cd-ten" class="form-control" placeholder="Tên chủ đề..." style="width: 100%; height: 40px; box-sizing: border-box;">
                    </div>
                    
                    <div class="form-group" style="margin-bottom: 20px;">
                        <label class="form-label" style="font-weight: 600; margin-bottom: 6px; display: block;">Mô tả chi tiết</label>
                        <textarea id="new-cd-mota" class="form-control" rows="4" placeholder="Mô tả tóm tắt phạm vi chủ đề..." style="width: 100%; box-sizing: border-box;"></textarea>
                    </div>

                    <button class="btn btn-primary" onclick="saveNewTTChuDe()" style="width: 100%; height: 40px; display: flex; align-items: center; justify-content: center; gap: 6px;">
                        <i class="fa-solid fa-floppy-disk"></i> Lưu danh mục chủ đề
                    </button>
                </div>

                <!-- Topic List Table -->
                <div class="glass-card" style="padding: 20px; border: 1px solid var(--border-color);">
                    <h3 style="font-size: 1.1rem; color: var(--text-main); margin-top: 0; margin-bottom: 20px; font-weight: 600;"><i class="fa-solid fa-list-ul"></i> Danh mục các chủ đề hiện tại</h3>
                    
                    <div class="table-container" style="max-height: 400px; overflow-y: auto;">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th style="width: 50px; text-align: center;">STT</th>
                                    <th style="width: 80px;">Mã</th>
                                    <th>Tên chủ đề</th>
                                    <th>Mô tả phạm vi</th>
                                    <th style="width: 80px;">Hành động</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${rows.length ? rows : '<tr><td colspan="5" style="text-align: center; padding: 20px; color: var(--text-muted);">Chưa có chủ đề nào được tạo</td></tr>'}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
    }

    window.saveNewTTChuDe = function () {
        const id = document.getElementById('new-cd-id').value.trim().toUpperCase();
        const ten = document.getElementById('new-cd-ten').value.trim();
        const moTa = document.getElementById('new-cd-mota').value.trim();

        if (!id || !ten) {
            alert('Vui lòng nhập đầy đủ Mã chủ đề và Tên chủ đề!');
            return;
        }

        // Check duplicates
        const exists = mockData.chuDeList.find(c => c.id === id || c.ten.toLowerCase() === ten.toLowerCase());
        if (exists) {
            alert('Mã chủ đề hoặc Tên chủ đề này đã tồn tại!');
            return;
        }

        mockData.chuDeList.push({
            id: id,
            ten: ten,
            moTa: moTa
        });

        alert('Thêm chủ đề thành công!');
        renderThuThapTabContent();
    };

    window.deleteTTChuDe = function (id) {
        if (confirm(`Bạn có chắc chắn muốn xóa chủ đề ${id}? Các bản ghi đã gom vào nhóm này sẽ được gỡ bỏ.`)) {
            mockData.chuDeList = mockData.chuDeList.filter(c => c.id !== id);

            // Remove reference in thongTinTheoDoi
            mockData.thongTinTheoDoi.forEach(item => {
                if (item.chuDeId === id) {
                    delete item.chuDeId;
                }
            });

            renderThuThapTabContent();
        }
    };

    // --- GOM NHÓM (GROUP ACTION POPUP) ---
    window.openGomNhomModal = function () {
        if (window.selectedTTIds.length === 0) {
            alert('Vui lòng tick chọn ít nhất một bản ghi để gom nhóm!');
            return;
        }

        // Generate options of topics
        const topicOptions = mockData.chuDeList.map(c => `
            <option value="${c.id}">${c.id} - ${c.ten}</option>
        `).join('');

        const modal = document.createElement('div');
        modal.id = 'gom-nhom-modal';
        modal.style = 'position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); z-index: 9999; display: flex; align-items: center; justify-content: center;';
        modal.innerHTML = `
            <div class="glass-card animate-fade-in" style="width: 450px; padding: 24px; background: var(--bg-surface); border: 1px solid var(--border-color); border-radius: 8px;">
                <h3 style="margin-top: 0; margin-bottom: 16px; color: var(--primary); border-bottom: 1px solid var(--border-color); padding-bottom: 10px;"><i class="fa-solid fa-object-group"></i> Gom nhóm chủ đề</h3>
                <p style="font-size: 0.9rem; color: var(--text-main); margin-bottom: 16px;">Đang chọn <strong>${window.selectedTTIds.length}</strong> bản ghi thông tin theo dõi.</p>
                
                <div class="form-group" style="margin-bottom: 24px;">
                    <label class="form-label" style="font-weight: 600; margin-bottom: 8px; display: block;">Chọn nhóm chủ đề để gán</label>
                    <select id="gom-nhom-select" class="form-control" style="width: 100%; height: 40px; box-sizing: border-box;">
                        <option value="">-- Gỡ bỏ nhóm chủ đề cũ --</option>
                        ${topicOptions}
                    </select>
                </div>
                
                <div style="display: flex; justify-content: flex-end; gap: 12px;">
                    <button class="btn btn-secondary" onclick="document.getElementById('gom-nhom-modal').remove()">Hủy</button>
                    <button class="btn btn-primary" onclick="confirmGomNhom()">Xác nhận gán</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    };

    window.confirmGomNhom = function () {
        const selectVal = document.getElementById('gom-nhom-select').value;

        window.selectedTTIds.forEach(id => {
            const item = mockData.thongTinTheoDoi.find(r => r.id === id);
            if (item) {
                if (selectVal) {
                    item.chuDeId = selectVal;
                } else {
                    delete item.chuDeId;
                }
            }
        });

        alert(selectVal ? 'Gom nhóm các bản ghi thành công!' : 'Đã gỡ nhóm các bản ghi thành công!');
        document.getElementById('gom-nhom-modal').remove();
        window.selectedTTIds = []; // Clear selection
        renderThuThapTabContent();
    };

    // --- NOTIFICATION SYSTEM INTEGRATION ---
    mockData.notifications = mockData.notifications || [
        {
            id: 'NOTIF_01',
            title: 'Yêu cầu phối hợp cử cán bộ',
            content: 'Bộ Tài nguyên và Môi trường đã gửi yêu cầu phối hợp cử người cho đoàn kiểm tra: "Đoàn kiểm tra liên ngành thi hành Luật Đất đai năm 2026".',
            teamId: 'ĐKT01',
            recipientAgency: 'Bộ Tư pháp',
            type: 'coordination_request',
            read: false,
            createdAt: '2026-06-05T08:30:00Z'
        },
        {
            id: 'NOTIF_02',
            title: 'Yêu cầu phối hợp cử cán bộ',
            content: 'Bộ Tài nguyên và Môi trường đã gửi yêu cầu phối hợp cử người cho đoàn kiểm tra: "Đoàn kiểm tra liên ngành thi hành Luật Đất đai năm 2026".',
            teamId: 'ĐKT01',
            recipientAgency: 'Bộ Xây dựng',
            type: 'coordination_request',
            read: false,
            createdAt: '2026-06-05T08:32:00Z'
        }
    ];

    window.updateNotificationUI = function () {
        const badge = document.getElementById('notification-badge');
        if (!badge) return;

        mockData.notifications = mockData.notifications || [];
        const user = mockData.currentUser;

        let unreadCount = mockData.notifications.filter(n =>
            (!n.recipientAgency || n.recipientAgency === user.agency) && !n.read
        ).length;

        let countVB01 = mockData.faqData.filter(q => q.soVanBanGoc === '12/2026/NĐ-CP').length;
        if (countVB01 >= 5) {
            unreadCount += 1;
        }

        if (unreadCount > 0) {
            badge.innerText = unreadCount;
            badge.style.display = 'flex';
        } else {
            badge.style.display = 'none';
        }
    };

    window.toggleNotificationDropdown = function (event) {
        if (event) event.stopPropagation();
        let dropdown = document.getElementById('notification-dropdown-panel');
        if (!dropdown) {
            dropdown = document.createElement('div');
            dropdown.id = 'notification-dropdown-panel';
            dropdown.style = `
                position: absolute;
                top: 55px;
                right: 20px;
                width: 380px;
                background: white;
                border: 1px solid var(--border-color);
                border-radius: 8px;
                box-shadow: 0 10px 25px rgba(0,0,0,0.15);
                z-index: 10000;
                display: none;
                padding: 12px 0;
                max-height: 400px;
                overflow-y: auto;
            `;
            const headerRight = document.querySelector('.header-right');
            if (headerRight) {
                headerRight.appendChild(dropdown);
            }
        }

        if (dropdown.style.display === 'none' || !dropdown.style.display) {
            renderNotificationsList(dropdown);
            dropdown.style.display = 'block';
        } else {
            dropdown.style.display = 'none';
        }
    };

    function renderNotificationsList(container) {
        const user = mockData.currentUser;
        mockData.notifications = mockData.notifications || [];
        const userNotifs = mockData.notifications.filter(n =>
            !n.recipientAgency || n.recipientAgency === user.agency
        );

        if (userNotifs.length === 0) {
            container.innerHTML = `
                <div style="padding: 16px; text-align: center; color: var(--text-muted); font-style: italic;">
                    Không có thông báo nào.
                </div>
            `;
            return;
        }

        const unreadCount = userNotifs.filter(n => !n.read).length;

        let notifsHtml = '';
        userNotifs.forEach(n => {
            const bg = n.read ? 'white' : 'rgba(4, 54, 192, 0.03)';
            const indicator = n.read ? '' : '<span style="width: 8px; height: 8px; background: var(--primary); border-radius: 50%; display: inline-block; flex-shrink: 0; margin-left: 8px;"></span>';
            const time = formatDate(n.createdAt);
            notifsHtml += `
                <div style="padding: 12px 16px; border-bottom: 1px solid #f1f5f9; display: flex; align-items: flex-start; justify-content: space-between; cursor: pointer; background: ${bg}; gap: 8px;" onclick="window.readNotification('${n.id}', '${n.teamId}')">
                    <div style="display:flex; flex-direction:column; gap:4px; flex: 1;">
                        <span style="font-size: 0.82rem; font-weight: 700; color: var(--text-main); font-family: 'Inter', sans-serif;">${n.title}</span>
                        <span style="font-size: 0.78rem; color: var(--text-muted); line-height: 1.4; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; font-family: 'Inter', sans-serif;">${n.content}</span>
                        <span style="font-size: 0.7rem; color: var(--text-muted); margin-top: 4px;"><i class="fa-regular fa-clock"></i> ${time}</span>
                    </div>
                    ${indicator}
                </div>
            `;
        });

        container.innerHTML = `
            <div style="padding: 0 16px 8px 16px; border-bottom: 1px solid var(--border-color); display:flex; justify-content:space-between; align-items:center;">
                <span style="font-weight: 700; color: var(--primary); font-size: 0.9rem;">Thông báo (${unreadCount} chưa đọc)</span>
                <span style="font-size:0.75rem; color:var(--primary); cursor:pointer; font-weight:600;" onclick="markAllNotificationsRead(event)">Đọc tất cả</span>
            </div>
            <div style="display:flex; flex-direction:column;">
                ${notifsHtml}
            </div>
        `;
    }

    window.markAllNotificationsRead = function (event) {
        if (event) event.stopPropagation();
        const user = mockData.currentUser;
        mockData.notifications = mockData.notifications || [];
        mockData.notifications.forEach(n => {
            if (!n.recipientAgency || n.recipientAgency === user.agency) {
                n.read = true;
            }
        });
        window.updateNotificationUI();
        const dropdown = document.getElementById('notification-dropdown-panel');
        if (dropdown) renderNotificationsList(dropdown);
    };

    window.readNotification = function (notifId, teamId) {
        const notif = mockData.notifications.find(n => n.id === notifId);
        if (notif) {
            notif.read = true;
        }

        const dropdown = document.getElementById('notification-dropdown-panel');
        if (dropdown) dropdown.style.display = 'none';

        window.updateNotificationUI();

        window.switchModule5Tab('giaiDoan1');
        window.renderView('module5');
        window.openM5DoanKiemTraForm(teamId);
        window.switchM5Stage1SubTab(2);
    };

    window.sendCoordinationNotifications = function (doanKiemTra) {
        mockData.notifications = mockData.notifications || [];
        const selectedAgencies = doanKiemTra.coQuanPhoiHop || [];
        selectedAgencies.forEach(agency => {
            const exists = mockData.notifications.some(n =>
                n.teamId === doanKiemTra.id &&
                n.recipientAgency === agency &&
                n.type === 'coordination_request'
            );
            if (!exists) {
                mockData.notifications.unshift({
                    id: 'NOTIF_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
                    title: 'Yêu cầu phối hợp cử cán bộ',
                    content: `Cơ quan chủ trì (${doanKiemTra.coQuanChuTri}) đã gửi yêu cầu phối hợp cử cán bộ cho đoàn: "${doanKiemTra.tenDoan || doanKiemTra.id}". Vui lòng đính kèm công văn và đề cử nhân sự phối hợp.`,
                    teamId: doanKiemTra.id,
                    recipientAgency: agency,
                    type: 'coordination_request',
                    read: false,
                    createdAt: new Date().toISOString()
                });
            }
        });
        window.updateNotificationUI();
    };

    // Bind event listeners for notifications
    const notifBtn = document.querySelector('.notification-btn');
    if (notifBtn) {
        // Remove inline or other listeners if any
        const newNotifBtn = notifBtn.cloneNode(true);
        notifBtn.parentNode.replaceChild(newNotifBtn, notifBtn);
        newNotifBtn.addEventListener('click', (e) => {
            window.toggleNotificationDropdown(e);
        });
    }

    document.addEventListener('click', () => {
        const notifPanel = document.getElementById('notification-dropdown-panel');
        if (notifPanel) notifPanel.style.display = 'none';
    });

    function checkAlerts() {
        if (typeof window.updateNotificationUI === 'function') {
            window.updateNotificationUI();
        }
    }

    if (typeof window.updateNotificationUI === 'function') {
        window.updateNotificationUI();
    }
});

