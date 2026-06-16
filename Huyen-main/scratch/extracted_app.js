{"step_index":0,"source":"USER_EXPLICIT","type":"USER_INPUT","status":"DONE","created_at":"2026-06-03T02:12:53Z","content":"<USER_REQUEST>\ntab \"Báo chí\" đổi tên thành \"Thông tin đại chúng\", phần nayf không chỉ thu thập thông tin từ báo chí mà còn thu thập thông tin từ nhiều Kênh thông tin như: Đài phát thanh/Đài truyền hình/Báo in/Báo điện tử/Cổng thông tin điện tử\n</USER_REQUEST>\n<ADDITIONAL_METADATA>\nThe current local time is: 2026-06-03T09:12:53+07:00.\n\nThe user's current state is as follows:\nActive Document: c:\\Users\\huyenntm35\\huyen-anti\\testAgent\\js\\app.js (LANGUAGE_JAVASCRIPT)\nCursor is on line: 5394\nOther open documents:\n- c:\\Users\\huyenntm35\\huyen-anti\\testAgent\\scratch\\make_push_arg.py (LANGUAGE_PYTHON)\n- c:\\Users\\huyenntm35\\huyen-anti\\testAgent\\scratch\\push_payload.json (LANGUAGE_JSON)\n- c:\\Users\\huyenntm35\\huyen-anti\\testAgent\\js\\app.js (LANGUAGE_JAVASCRIPT)\n- c:\\Users\\huyenntm35\\huyen-anti\\testAgent\\scratch\\check_data.ps1 (LANGUAGE_POWERSHELL)\n- c:\\Users\\huyenntm35\\huyen-anti\\testAgent\\scratch\\check.ps1 (LANGUAGE_POWERSHELL)\n</ADDITIONAL_METADATA>\n<USER_SETTINGS_CHANGE>\nThe user changed setting `Model Selection` from None to Gemini 3.5 Flash (Low). No need to comment on this change if the user doesn't ask about it. If reporting what model you are, please use a human readable name instead of the exact string.\n</USER_SETTINGS_CHANGE>"}
{"step_index":1,"source":"SYSTEM","typ

const workspace = 'c:\\Users\\huyenntm35\\huyen-anti\\testAgent';

const filesToPush = [
    'index.html',
    'css/style.css',
    'js/data.js',
    'js/app.js'
];

const filesArray = [];

for (const relPath of filesToPush) {
    const fullPath = path.join(workspace, relPath.replace(/\//g, path.sep));
    const content = fs.readFileSync(fullPath, 'utf8');
    filesArray.push({
        path: relPath,
        content: content
    });
}

const payload = {
    owner: 'huyenoys',
    repo: 'testAgent',
    branch: 'main',
    message: 'Initial commit',
    files: filesArray
};

const outputPath = path.join(workspace, 'scratch', 'push_payload.json');
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(payload, null, 2), 'utf8');

console.log('Generated payload at:', outputPath);
console.log('Total files:', filesArray.length);
console.log('Payload size (MB):', (fs.statSync(outputPath).size / (1024 * 1024)).toFixed(3));


        switch (viewName) {
            case 'dashboard':
                renderDashboardVie



















                        <div style="text-align: center; color: var(--text-muted);">
                            <i class="fa-solid fa-person-digging" style="font-size: 3rem; margin-bottom: 16px; color: #94a3b8;"></i>
                            <h3>Tính năng đang phát triển</h3>
                            <p>Tính năng Thu thập thông tin VBQPPL sẽ sớm được cập nhật.</p>
                        </div>
                    </div>
                `;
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
                    </button>
                </div>
            </header>

            <!-- Dynamic Views Container -->
            <div class="content-wrapper" id="content-wrapper">
                <!-- Vùng nội dung sẽ được render bằng JS -->
            </div>
        </main>
    </div>

    <!-- Custom JS -->
    <script src="js/data.js?v=2"></script>
    <script src="js/app.js?v=2"></script>
</body>

</html>






















































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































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

    function checkAlerts() {
        let countVB01 = mockData.faqData.filter(q => q.soVanBanGoc === '12/2026/NĐ-CP').length;
        if (countVB01 >= 5) {
            document.getElementById('notification-badge').innerText = '1';
        } else {
            document.getElementById('notification-badge').style.display = 'none';
        }
    }
});

; PSPath=C:\Users\huyenntm35\huyen-anti\testAgent\js\app.js; PSParentPath=C:\Users\huyenntm35\huyen-anti\testAgent\js; PSChildName=app.js; PSDrive=; PSProvider=; ReadCount=1}



































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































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
                    <button class="btn btn-primary" style="background: transparent; border: 1px solid var(--border-color); color: var(--text-main);" onclick=























































































































































        resultsContainer.style.display = 'none';
        renderPills();
        renderResults('');
    }

    // ==========================================
    // MODULE: THU THẬP THÔNG TIN VBQPPL
    // ==========================================
    window.thuThapTab = 'dashboard';
    window.thongTinPage = 1;
    window.yeuCauPage = 1;
    window.phanAnhPage = 1;

    window.switchThuThapTab = function (tabId) {
        window.thuThapTab = tabId;
        renderThuThapTabContent();
    };

    window.renderThuThapView = function () {
        contentWrapper.innerHTML = `
            <div class="glass-card" style="margin-bottom: 24px; display: flex; flex-direction: column; min-height: 650px;">
                <div class="card-header" style="flex-shrink: 0; padding-bottom: 0; border-bottom: none;">
                    <div class="card-title">Thu thập thông tin thi hành VBQPPL</div>
                </div>
                
    window.renderThuThapView = function () {
        contentWrapper.innerHTML = `
            <div class="glass-card" style="margin-bottom: 24px; display: flex; flex-direction: column; min-height: 650px;">
                <div class="card-header" style="flex-shrink: 0; padding-bottom: 0; border-bottom: none;">
                    <div class="card-title">Thu thập thông tin thi hành VBQPPL</div>
                </div>
                
                <div class="tabs-container" style="padding: 0 24px; overflow-x: auto; white-space: nowrap; display: flex; gap: 8px;">
                    <button class="tab-btn active" id="btn-tt-dashboard" onclick="switchThuThapTab('dashboard')">Dashboard Tổng hợp</button>
                    <button class="tab-btn" id="btn-tt-csdl" onclick="switchThuThapTab('csdl')">Thông tin chung</button>
                    <button class="tab-btn" id="btn-tt-kenh1" onclick="switchThuThapTab('kenh1')">Báo cáo của cơ quan</button>    <!--Các kênh-->
                    <button class="tab-btn" id="btn-tt-kenh2" onclick="switchThuThapTab('kenh2')">Phản ánh kiến nghị</button>
                    <button class="tab-btn" id="btn-tt-kenh3" onclick="switchThuThapTab('kenh3')">Báo chí</button>
                    <button class="tab-btn" id="btn-tt-kenh4" onclick="switchThuThapTab('kenh4')">Hoạt động kiểm tra</button>
                    <button class="tab-btn" id="btn-tt-kenh5" onclick="switchThuThapTab('kenh5')">Kết nối hệ thống nguồn</button>
                </div>
                
                <div id="thu-thap-tab-content" style="padding: 24px;"></div>
            </div>
        `;
        renderThuThapTabContent();
        document.querySelectorAll('.tabs-container .tab-btn').forEach(btn => btn.classList.remove('active'));
        const activeBtn = document.getElementById(`btn-tt-${window.thuThapTab}`);
        if (activeBtn) activeBtn.classList.add('active');

        switch (window.thuThapTab) {
            case 'dashboard':
                renderTTDashboard(container);
                break;
            case 'csdl':
                renderTTCSDL(container);

    function renderThuThapTabContent() {
        const container = document.getElementById('thu-thap-tab-content');
        if (!container) return;

        // Manage active tab class
        document.querySelectorAll('.tabs-container .tab-btn').forEach(btn => btn.classList.remove('active'));
        const activeBtn = document.getElementById(`btn-tt-${window.thuThapTab}`);
        if (activeBtn) activeBtn.classList.add('active');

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
            case 'kenh5':
                renderTTKenh5(container);
                break;
        }
    }

    // --- TAB 1: DASHBOARD ---
    function renderTTDashboard(container) {
        // High fidelity heatmap list and horizontal progress bars for top docs
        const topDocs = [
            { name: 'Luật Đất đai 2024 (số 31/2024/QH15)', count: 180, percent: 100 },
            { name: 'Luật An toàn thực phẩm 2010 (số 55/2010/QH12)', count: 95, percent: 53 },
            { name: 'Luật Thủy sản 2017 (số 18/2017/QH14)', count: 40, percent: 22 },
            { name: 'Luật Bảo hiểm xã hội 2024 (số 41/2024/QH15)', count: 12, percent: 7 },
            { name: 'Luật Thủ đô 2026 (số 02/2026/QH16)', count: 5, percent: 3 }
        ];
                break;
            case 'kenh4':
                renderTTKenh4(container);
                break;
            case 'kenh5':
                renderTTKenh5(container);
                break;
        }
    }

    // --- TAB 1: DASHBOARD ---
    function renderTTDashboard(container) {
        // High fidelity heatmap list and horizontal progress bars for top docs
        const topDocs = [
            { name: 'Luật Đất đai 2024 (số 31/2024/QH15)', count: 180, percent: 100 },
            { name: 'Luật An toàn thực phẩm 2010 (số 55/2010/QH12)', count: 95, percent: 53 },
            { name: 'Luật Thủy sản 2017 (số 18/2017/QH14)', count: 40, percent: 22 },
            { name: 'Luật Bảo hiểm xã hội 2024 (số 41/2024/QH15)', count: 12, percent: 7 },
                    <div style="font-size: 1.8rem; font-weight: 700; color: var(--primary); margin: 8px 0;">${mockData.thongTinTheoDoi.length}</div>
                    <div style="font-size: 0.8rem; color: var(--status-success);"><i class="fa-solid fa-arrow-trend-up"></i> Tăng 12% so với tháng trước</div>
                </div>
                <div style="background: rgba(245,158,11,0.03); border: 1px solid var(--border-color); border-radius: 8px; padding: 16px;">
                    <div style="font-size: 0.85rem; color: var(--text-muted); text-transform: uppercase; font-weight: 600;">Thông tin đang xử lý</div>
                    <div style="font-size: 1.8rem; font-weight: 700; color: #d97706; margin: 8px 0;">${mockData.thongTinTheoDoi.filter(x => x.trangThaiXuLy === 'Đang xử lý').length}</div>
                    <div style="font-size: 0.8rem; color: var(--text-muted);">Cần kiểm tra, giám sát</div>
                </div>
                <div style="background: rgba(220,38,38,0.03); border: 1px solid var(--border-color); border-radius: 8px; padding: 16px;">
                    <div style="font-size: 0.85rem; color: var(--text-muted); text-transform: uppercase; font-weight: 600;">Cảnh báo hệ thống nguồn</div>
                    <div style="font-size: 1.8rem; font-weight: 700; color: var(--status-danger); margin: 8px 0;">${mockData.heThongNguonKetNoi.filter(x => x.trangThaiCanhBao === 'Cảnh báo đỏ').length}</div>
                    <div style="font-size: 0.8rem; color: var(--status-danger);"><i class="fa-solid fa-triangle-exclamation"></i> Cần xử lý khẩn cấp</div>
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 24px;">
                <!-- Map / Heatmap -->
                <div style="border: 1px solid var(--border-color); border-radius: 12px; padding: 20px; background: #fff;">
                    <h3 style="font-size: 1.1rem; color: var(--primary); margin-top: 0; margin-bottom: 12px; font-weight: 600;">Bản đồ nhiệt phản ánh thi hành pháp luật</h3>
                    <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 20px;">Trực quan hóa mức độ phát sinh vướng mắc/bất cập theo vùng địa bàn.</p>
                    
                    <div style="display: flex; gap: 20px; align-items: center;">
                        <!-- SVG map placeholder lookalike with high visual details -->
                        <div style="flex: 1.2; height: 260px; background: #f8fafc; border-radius: 8px; display: flex; align-items: center; justify-content: center; border: 1px dashed var(--border-color); position: relative;">
                            <!-- Simulated Heatmap Map representation -->
                            <div style="position: absolute; top: 20px; left: 50%; transform: translateX(-50%); text-align: center; font-size: 0.75rem; color: var(--text-muted); font-weight: 600;">
                                BẢN ĐỒ PHÂN BỐ CẢNH BÁO
                            </div>
                      


















                                BẢN ĐỒ PHÂN BỐ CẢNH BÁO
                            </div>
                            <div style="display: flex; flex-direction: column; gap: 24px; width: 80%;">
                                <!-- Northern -->
                                <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(239,68,68,0.1); border: 1px solid #f87171; border-radius: 6px; padding: 8px 12px;">
                                    <span style="font-size: 0.85rem; font-weight: 600; color: #b91c1c;">Miền Bắc (Hà Nội, Bắc Ninh...)</span>
                                    <span class="badge-status badge-danger" style="font-size: 0.8rem;">Cao (65 Vụ)</span>
                                </div>
                                <!-- Central -->
                                <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(245,158,11,0.1); border: 1px solid #fbbf24; border-radius: 6px; padding: 8px 12px;">
                                    <span style="font-size: 0.85rem; font-weight: 600; color: #b45309;">Miền Trung (Đà Nẵng, Quảng Nam...)</span>
                                    <span class="badge-status badge-warning" style="font-size: 0.8rem;">Trung bình (25 Vụ)</span>
                                </div>
                                <!-- Southern -->
                                <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(239,68,68,0.08); border: 1px solid #f87171; border-radius: 6px; padding: 8px 12px;">









    }

    // --- TAB 2: CSDL THÔNG TIN CHUNG ---
    window.applyTTFilters = function () {
        window.ttFilters.nguon = document.getElementById('filter-tt-nguon').value;
        window.ttFilters.linhVuc = document.getElementById('filter-tt-linhvuc').value;
        window.ttFilters.tuNgay = document.getElementById('filter-tt-tungay').value;
        window.ttFilters.denNgay = document.getElementById('filter-tt-denngay').value;
        window.ttFilters.search = document.getElementById('filter-tt-search').value.trim();
        window.thongTinPage = 1;
        renderThuThapTabContent();
    };

    function renderTTCSDL(container) {
        const pageSize = 10;
        
        let filtered = mockData.thongTinTheoDoi.filter(item => {
            if (window.ttFilters.nguon && item.nguonThongTin !== window.ttFilters.nguon) return false;
            if (window.ttFilters.linhVuc && item.linhVuc !== window.ttFilters.linhVuc) return false;
            if (window.ttFilters.tuNgay && item.ngayTao && item.ngayTao < window.ttFilters.tuNgay) return false;
            if (window.ttFilters.denNgay && item.ngayTao && item.ngayTao > window.ttFilters.denNgay) return false;
            if (window.ttFilters.search) {
                let s = window.ttFilters.search.toLowerCase();
                let matchTieuDe = item.tieuDe && item.tieuDe.toLowerCase().includes(s);
                let matchVanBan = item.vanBanLienQuan && item.vanBanLienQuan.toLowerCase().includes(s);
                if (!matchTieuDe && !matchVanBan) return false;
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
            let badgeClass = item.mucDoAnhHuong === 'Nghiêm trọng' || item.mucDoAnhHuong === 'Cao' ? 'badge-danger' : (item.mucDoAnhHuong === 'Trung bình' ? 'badge-warning' : 'badge-success');
            let statusClass = item.trangThaiXuLy === 'Đã xử lý' ? 'badge-success' : (item.trangThaiXuLy === 'Đang xử lý' ? 'badge-warning' : 'badge-danger');

            // 5 custom action buttons mapping
            const editBtn = item.isManual ?
                `<button class="btn-action-custom btn-blue-fill" title="Sửa thông tin thủ công" onclick="openCreateTTModal('${item.id}')"><i class="fa-solid fa-pencil"></i></button>` :
                `<button class="btn-action-custom btn-dimmed-fill" title="Không thể sửa thông tin đồng bộ" disabled><i class="fa-solid fa-pencil"></i></button>`;

            const syncBtn = !item.isManual ?
                `<button class="btn-action-custom btn-blue-fill" title="Dữ liệu đồng bộ từ: ${item.nguonThongTin}" onclick="alert('Dữ liệu được liên kết tự động từ hệ thống nguồn: ${item.nguonThongTin}')"><i class="fa-solid fa-link"></i></button>` :
                `<button class="btn-action-custom btn-dimmed-fill" title="Bản ghi nhập thủ công (không có liên kết nguồn)" disabled><i class="fa-solid fa-link"></i></button>`;

            return `
                <tr>
                    <td>${stt}</td>
                    <td><strong>${item.tieuDe}</strong></td>
                    <td><span class="badge-status badge-success" style="background: rgba(29,78,216,0.05); color: var(--primary); border: 1px solid rgba(29,78,216,0.2);">${item.nguonThongTin}</span></td>
                    <td>${item.vanBanLienQuan}</td>
                    <td>${item.linhVuc}</td>
                    <td>${item.diaBan}</td>
                    <td>${formatDate(item.ngayTao)}</td>
                    <td><span class="badge-status ${badgeClass}">${item.mucDoAnhHuong}</span></td>
                    <td><span class="badge-status ${statusClass}">${item.trangThaiXuLy}</span></td>
                    <td style="white-space: nowrap;">
                        <div style="display: flex; gap: 4px; align-items: center;">
                            <button class="btn-action-custom btn-blue-fill" title="Xem chi tiết" onclick="viewTTDetail('${item.id}')"><i class="fa-solid fa-eye"></i></button>
                            ${editBtn}
                            ${syncBtn}
                            <button class="btn-action-custom btn-red-fill" title="Xóa" onclick="deleteTTItem('${item.id}')"><i class="fa-solid fa-trash"></i></button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');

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
                    background-color: #2b6cb0 !important; /* Dark blue background from screenshot */
                }
                .btn-action-custom.btn-blue-fill:hover {
                    background-color: #2b6cb0 !important;
                    opacity: 0.9;
                }
        }).join('');

        container.innerHTML = `
            <style>
                .btn-action-custom {
            `;
        }).join('');

        container.innerHTML = `
                    color: #3182ce !important; /* Medium blue dimmed icon color */
                    cursor: not-allowed;
                    opacity: 0.7;
                }
            </style>
            <div style="display: flex; justify-content: space-between; margin-bottom: 20px; align-items: center; flex-wrap: wrap; gap: 12px;">
                <div style="display: flex; gap: 12px; flex-wrap: wrap; align-items: center;">
                    <select class="form-control" style="width: 150px;" id="filter-tt-nguon">
                        <option value="">Tất cả Nguồn</option>
                        <option value="Báo chí" ${window.ttFilters.nguon === 'Báo chí' ? 'selected' : ''}>Báo chí</option>
                        <option value="Phản ánh kiến nghị" ${window.ttFilters.nguon === 'Phản ánh kiến nghị' ? 'selected' : ''}>Phản ánh kiến nghị</option>
                        <option value="Thanh tra, kiểm tra" ${window.ttFilters.nguon === 'Thanh tra, kiểm tra' ? 'selected' : ''}>Thanh tra, kiểm tra</option>
                        <option value="Yêu cầu báo cáo" ${window.ttFilters.nguon === 'Yêu cầu báo cáo' ? 'selected' : ''}>Yêu cầu báo cáo</option>
                        <option value="Kết nối hệ thống nguồn" ${window.ttFilters.nguon === 'Kết nối hệ thống nguồn' ? 'selected' : ''}>Kết nối hệ thống nguồn</option>
                    </select>
                    <select class="form-control" style="width: 150px;" id="filter-tt-linhvuc">
                        <option value="">Tất cả Lĩnh vực</option>
                        <option value="Đất đai" ${window.ttFilters.linhVuc === 'Đất đai' ? 'selected' : ''}>Đất đai</option>
                        <option value="An toàn thực phẩm" ${window.ttFilters.linhVuc === 'An toàn thực phẩm' ? 'selected' : ''}>An toàn thực phẩm</option>
                        <option value="Thủy sản" ${window.ttFilters.linhVuc === 'Thủy sản' ? 'selected' : ''}>Thủy sản</option>
                    </select>
                    <div style="display: flex; gap: 6px; align-items: center;">
                        <input type="date" class="form-control" style="width: 135px;" id="filter-tt-tungay" title="Từ ngày" value="${window.ttFilters.tuNgay
                        <span style="color: var(--text-muted); font-size: 0.85rem;">-</span>
                        <input type="date" class="form-control" style="width: 135px;" id="filter-tt-denngay" title="Đến ngày" value="${window.ttFilters.denNgay || ''}">
                    </div>
                    <input type="text" class="form-control" placeholder="Tìm tiêu đề, văn bản..." style="width: 320px;" id="filter-tt-search" value="${window.ttFilters.search || ''}">
                    <button class="btn btn-primary" onclick="applyTTFilters()"><i class="fa-solid fa-filter"></i> Lọc</button>
                </div>
                <button class="btn btn-primary" onclick="openCreateTTModal()"><i class="fa-solid fa-plus"></i> Nhập thông tin thủ công</button>
            </div>

            <div class="table-container">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th style="width: 50px;">STT</th>
                            <th>Tiêu đề thông tin</th>
                            <th>Nguồn</th>
                            <th>Văn bản liên quan</th>
 









                <div style="display: flex; gap: 12px; flex-wrap: wrap; align-items: center;">
                    <select class="form-control" style="width: 150px;" id="filter-tt-nguon">
                        <option value="">Tất cả Nguồn</option>
                        <option value="Thông tin đại chúng" ${window.ttFilters.nguon === 'Thông tin đại chúng' ? 'selected' : ''}>Thông tin đại chúng</option>
                        <option value="Phản ánh kiến nghị" ${window.ttFilters.nguon === 'Phản ánh kiến nghị' ? 'selected' : ''}>Phản ánh kiến nghị</option>
                        <option value="Thanh tra, kiểm tra" ${window.ttFilters.nguon === 'Thanh tra, kiểm tra' ? 'selected' : ''}>Thanh tra, kiểm tra</option>
                        <option value="Yêu cầu báo cáo" ${window.ttFilters.nguon === 'Yêu cầu báo cáo' ? 'selected' : ''}>Yêu cầu báo cáo</option>
                        <option value="Kết nối hệ thống nguồn" ${window.ttFilters.nguon === 'Kết nối hệ thống nguồn' ? 'selected' : ''}>Kết nối hệ thống nguồn</option>
                    </select>
                    <select class="form-control" style="width: 150px;" id="filter-tt-linhvuc">
                        <option value="">Tất cả Lĩnh vực</option>
                        <option value="Đất đai" ${window.ttFilters.linhVuc === 'Đất đai' ? 'selected' : ''}>Đất đai</option>
                        <option value="An toàn thực phẩm" ${window.ttFilters.linhVuc === 'An toàn thực phẩm' ? 'selected' : ''}>An toàn thực phẩm</option>
                        <option value="Thủy sản" ${window.ttFilters.linhVuc === 'Thủy sản' ? 'selected' : ''}>Thủy sản</option>
                    </select>
                    <select class="form-control" style="width: 160px;" id="filter-tt-sync">
                        <option value="">Tất cả TT đồng bộ</option>
                        <option value="Đồng bộ" ${window.ttFilters.trangThaiDongBo === 'Đồng bộ' ? 'selected' : ''}>Đồng bộ</option>
                        <option value="Loại bỏ" ${window.ttFilters.trangThaiDongBo === 'Loại bỏ' ? 'selected' : ''}>Loại bỏ</option>
                        <option value="Chưa xử lý" ${window.ttFilters.trangThaiDongBo === 'Chưa xử lý' ? 'selected' : ''}>Chưa xử lý</option>
    window.viewTTDetail = function (id) {
        let item = mockData.thongTinTheoDoi.find(x => x.id === id);
        if (!item) return;

        let badgeClass = item.mucDoAnhHuong === 'Nghiêm trọng' || item.mucDoAnhHuong === 'Cao' ? 'badge-danger' : (item.mucDoAnhHuong === 'Trung bình' ? 'badge-warning' : 'badge-success');
        let statusClass = item.trangThaiXuLy === 'Đã xử lý' ? 'badge-success' : (item.trangThaiXuLy === 'Đang xử lý' ? 'badge-warning' : 'badge-danger');

        let modalHTML = `
            <div id="tt-detail-modal" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); z-index: 9999; display: flex; align-items: center; justify-content: center;">
                <div class="glass-card" style="width: 750px; background: white; padding: 24px; box-shadow: 0 10px 25px rgba(0,0,0,0.2);">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">
                        <h3 style="font-size: 1.15rem; font-weight: 600; color: var(--primary); margin: 0;">Chi tiết Thông tin theo dõi THPL</h3>
                        <button class="icon-btn" onclick="document.getElementById('tt-detail-modal').remove()" style="font-size: 1.5rem; line-height: 1;">&times;</button>
                    </div>
                    <div style="display: grid; grid-template-columns: 140px 1fr; gap: 12px; font-size: 0.95rem; line-height: 1.5;">
                        <div style="color: var(--text-muted); font-weight: 500;">Tiêu đề:</div>
                        <div style="font-weight: 600; color: var(--text-main);">${item.tieuDe}</div>
                        
                        <div style="color: var(--text-muted); font-weight: 500;">Nguồn:</div>
                        <div><span class="badge-status badge-success" style="background: rgba(29,78,216,0.05); color: var(--primary); border: 1px solid rgba(29,78,216,0.2);">${item.nguonThongTin}</span></div>

                            <th>Địa bàn</th>
                            <th>Ngày nhập</th>
                            <th>Mức độ ảnh hưởng</th>
                            <th>Trạng thái</th>
                            <th>TT Đồng bộ</th>
                            <th>Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rows.length ? rows : '<tr><td colspan="11" style="text-align: center; padding: 20px; color: var(--text-muted);">Chưa có dữ liệu thông tin</td></tr>'}
                    </tbody>
                </table>
            </div>

            ${window.renderPaginationUI(totalItems, window.thongTinPage, pageSize, 'window.changeThongTinPage')}
        `;
    }

    window.changeThongTinPage = function (p) {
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
                    <div class="form-grid">
                        <div class="form-group" style="grid-column: span 2;">
                            <label class="form-label">Tiêu đề thông tin <span style="color:red">*</span></label>
                            <input type="text" id="create-tt-tieuDe" class="form-control" placeholder="Tóm tắt ngắn gọn vấn đề..." value="${item ? item.tieuDe : ''}">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Nguồn thông tin</label>
                            <select id="create-tt-nguon" class="form-control">
                                <option ${item && item.nguonThongTin === 'Báo chí' ? 'selected' : ''}>Báo chí</option>
                                <option ${item && item.nguonThongTin === 'Phản ánh kiến nghị' ? 'selected' : ''}>Phản ánh kiến nghị</option>
                                <option ${item && item.nguonThongTin === 'Thanh tra, kiểm tra' ? 'selected' : ''}>Thanh tra, kiểm tra</option>
                                <option ${item && item.nguonThongTin === 'Yêu cầu báo cáo' ? 'selected' : ''}>Yêu cầu báo cáo</option>
                                <option ${item && item.nguonThongTin =
        }
        let modalHTML = `
            <div id="tt-detail-modal" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); z-index: 9999; display: flex; align-items: center; justify-co













                                ${vbOptions}
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Điều/Khoản liên quan</label>
                            <input type="text" id="create-tt-dieukhoan" class="form-control" placeholder="VD: Điều 14" value="${item && item.dieuKhoanLienQuan ? item.dieuKhoanLienQuan : ''}">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Địa bàn phát sinh</label>
                            <input type="text" id="create-tt-diaban" class="form-control" placeholder="VD: Hà Nội" value="${item ? item.diaBan : ''}">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Lĩnh vực theo dõi</label>
                            <select id="create-tt-linhvuc" class="form-control">
                                <option ${item && item.linhVuc === 'Đất đai' ? 'selected' : ''}>Đất đai</option>
                                <option ${item && item.linhVuc === 'An toàn thực phẩm' ? 'selected' : ''}>An toàn thực phẩm</option>
                                <option ${item && item.linhVuc === 'Thủy sản' ? 'selected' : ''}>Thủy sản</option>
                                <option ${item && item.linhVuc === 'Tài nguyên và Môi trường' ? 'selected' : ''}>Tài nguyên và Môi trường</option>
                                <option ${item && item.linhVuc === 'Khác' ? 'selected' : ''}>Khác</option>
                            </select>





















































































































            });
            ngayTaoDisplay.addEventListener('blur', (event) => {
                const parsed = parseDateInput(event.target.value);
                if (parsed && parsed.includes('/')) {
                    const parts = parsed.split('/');
                    if (parts.length === 3) {
                        ngayTaoInput.value = `${parts[2]}-${parts[1]}-${parts[0]}`;
                        ngayTaoDisplay.value = parsed;
                    }
                }
            });
        }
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
        const diaBan = document.getElementById('create-tt-diaban').value.trim() || 'TW';
        const linhVuc = document.getElementById('create-tt-linhvuc').value;
        const mucDoAnhHuong = document.getElementById('create-tt-mucdo').value;
        const trangThaiXuLy = document.getElementById('create-tt-trangthai').value;
        const ngayTao = document.getElementById('create-tt-ngayTao').value;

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

    // --- TAB 3: KÊNH 1: YÊU CẦU BÁO CÁO ---
    function renderTTKenh1(container) {
        const pageSize = 5;
        const totalItem
        renderThuThapTabContent();
    };

    // --- TAB 3: KÊNH 1: YÊU CẦU BÁO CÁO ---
    function renderTTKenh1(container) {
        const pageSize = 5;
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

    // --- TAB 3: KÊNH 1: YÊU CẦU BÁO CÁO ---
    function renderTTKenh1(container) {
















































































































































        });

        mockData.dotThuThapBaoCao.unshift({
            id: 'DTT' + String(mockData.dotThuThapBaoCao.length + 1).padStart(2, '0'),
            tenDot: ten,
            ngayTao: new Date().toISOString().split('T')[0],
            bieuMau: document.getElementById('dot-bieumau').value,
            danhSachDonVi: listDVs
        });

        alert('Đã khởi tạo đợt yêu cầu báo cáo và gửi thông báo thành công đến các đơn vị!');
        document.getElementById('create-dot-modal').remove();
        renderThuThapTabContent();
    };


        let rows = paginated.map((pa, idx) => {
            const stt = startIndex + idx + 1;
            let statusClass = pa.trangThai === 'Đã phản hồi' ? 'badge-success' : 'badge-warning';
            return `
                <tr>
                    <td>${stt}</td>
                    <td><strong>${pa.tieuDe}</strong></td>
                    <td style="max-width: 300px; white-space: normal;">${pa.noiDung}</td>
                    <td>${formatDate(pa.thoiGian)}</td>
                    <td>${pa.donViXuLy} (${pa.capXuLy})</td>
                    <td><span class="badge-status ${statusClass}">${pa.trangThai}</span></td>
                    <td>
                        <button class="btn btn-primary" style="padding: 4px 8px; font-size: 0.8rem;" onclick="syncFeedbackToCSDL('${pa.id}')"><i class="fa-solid fa-arrow-down-long"></i> Đồng bộ về CSDL</button>
                    </td>
                </tr>
            `;
        }).join('');

        container.innerHTML = `
            <div style="display:flex; justify-content: space-between; margin-bottom: 20px; align-items: center;">
                <p style="color: var(--text-muted); font-size: 0.88rem; margin: 0;">Đồng bộ trực tiếp dữ liệu phản ánh kiến nghị của người dân và doanh nghiệp liên quan đến văn bản quy phạm pháp luật.</p>
                <button class="btn btn-primary" onclick="syncAllFeedbacksSimulate(this)"><i class="fa-solid fa-rotate"></i> Đồng bộ nhanh từ hệ thống PAKN</button>
            </div>

            <div class="table-container">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th style="width: 50px;">STT</th>
                            <th>Tiêu đề phản ánh</th>
                            <th>Nội dung</th>
                            <th>Thời gian</th>
                            <th>Đơn vị tiếp nhận</th>
                            <th>Trạng thái nguồn</th>
                        mucDoAnhHuong: 'Trung bình',
                        noiDungChiTiet: pa.noiDung,
                        taiLieuDinhKem: 'pakn_he_thong_dong_bo.pdf',
                        trangThaiXuLy: 'Đang xử lý',
                        ngayTao: new Date().toISOString().split('T')[0]
                    });
                    count++;
                }
            });

            alert(`Đồng bộ hoàn tất! Đã thêm mới ${count} phản ánh kiến nghị vào CSDL thông tin theo dõi.`);
            renderThuThapTabContent();
        }, 1200);
    };

    // --- TAB 5: KÊNH 3: THU THẬP TỪ BÁO CHÍ ---
    function renderTTKenh3(container) {
        let listArticles = mockData.tinBaoChiNguon.map((art, idx) => {
            return `
                <div class="glass-card" style="padding: 16px; margin-top: 16px; border: 1px solid var(--border-color); background: #f8fafc;">
                    <div style="display:flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
                        <h4 style="margin: 0; color: var(--primary); font-size: 1rem; font-weight: 600;">${art.tieuDe}</h4>
                        <span class="badge-status badge-success" style="background: rgba(29,78,216,0.05); color: var(--primary);">${art.tenBao}</span>
                    </div>
                    <p style="font-size: 0.85rem; color: var(--text-muted); marg
                    <p style="font-size: 0.9rem; line-height: 1.4; color: var(--text-main); margin-top: 8px;">${art.tomTat}</p>
                    <div style="font-size: 0.85rem; margin-top: 12px; border-top: 1px solid #e2e8f0; padding-top: 8px; display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <span>Văn bản liên quan: <strong>${art.vanBanLienQuan} (Khoản/Điều: ${art.dieuKhoanLienQuan || 'N/A'})</strong></span>

            tieuDe: pa.tieuDe,
            nguonThongTin: 'Phản ánh kiến nghị',
            vanBanLienQuan: pa.tieuDe.includes('sổ đỏ') || pa.tieuDe.includes('đất') ? 'Luật Đất đai' : 'Luật An toàn thực phẩm',
            dieuKhoanLienQuan: '',
            diaBan: pa.donViXuLy.replace('UBND Tỉnh ', ''),
            linhVuc: pa.tieuDe.includes('sổ đỏ') || pa.tieuDe.includes('đất') ? 'Đất đai' : 'An toàn thực phẩm',
            mucDoAnhHuong: 'Trung bình',
            noiDungChiTiet: pa.noiDung,
            taiLieuDinhKem: 'pakn_he_thong_dong_bo.pdf',
            trangThaiXuLy: 'Đang xử lý',
            ngayTao: new Date().toISOString().split('T')[0]
        });

        alert('Đồng bộ dữ liệu thành công về CSDL thông tin theo dõi!');
        renderThuThapTabContent();
    };

    window.syncAllFeedbacksSimulate = function (btn) {
        let originalText = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Đang đồng bộ...';

        setTimeout(() => {
            btn.disabled = false;
            btn.innerHTML = originalText;

            // Sync all that don't exist
            let count = 0;
            mockData.phanAnhKienNghiNguon.forEach(pa => {
                let exists = mockData.thongTinTheoDoi.find(x => x.tieuDe === pa.tieuDe);
                if (!exists) {
                    mockData.thongTinTheoDoi.unshift({
                        id: 'TT' + String(mockData.thongTinTheoDoi.length + 1).padStart(2, '0'),
                        tieuDe: pa.tieuDe,
                        nguonThongTin: 'Phản ánh kiến nghị',
                        vanBanLienQuan: pa.tieuDe.includes('sổ đỏ') || pa.tieuDe.includes('đất') ? 'Luật Đất đai' : 'Luật An toàn thực phẩm',
                        dieuKhoanLienQuan: '',
                        diaBan: pa.donViXuLy.replace('UBND Tỉnh ', ''),
                        linhVuc: pa.tieuDe.includes('sổ đỏ') || pa.tieuDe.includes('đất') ? 'Đất đai' : 'An toàn thực phẩm',
                        mucDoAnhHuong: 'Trung bình',
                        noiDungChiTiet: pa.noiDung,
                        taiLieuDinhKem: 'pakn_he_thong_dong_bo.pdf',
                        trangThaiXuLy: 'Đang xử lý',
                        ngayTao: new Date().toISOString().split('T')[0]
                    });
                    count++;
                }
            });

            alert(`Đồng bộ hoàn tất! Đã thêm mới ${count} phản ánh kiến nghị vào CSDL thông tin theo dõi.`);
            renderThuThapTabContent();
        }, 1200);
    };

    // --- TAB 5: KÊNH 3: THU THẬP TỪ THÔNG TIN ĐẠI CHÚNG ---
    function renderTTKenh3(container) {
        let listArticles = mockData.tinBaoChiNguon.map((art, idx) => {
            return `
                <div class="glass-card" style="padding: 16px; margin-top: 16px; border: 1px solid var(--border-color); background: #f8fafc;">
                    <div style="display:flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
                        <h4 style="margin: 0; color: var(--primary); font-size: 1rem; font-weight: 600;">${art.tieuDe}</h4>
                        <option value="Trung ương" ${window.paFilters.capXuLy === 'Trung ương' ? 'selected' : ''}>Trung ương</option>
                        <option value="Địa phương" ${window.paFilters.capXuLy === 'Địa phương' ? 'selected' : ''}>Địa phương</option>
                    </select>

                    <select class="form-control" style="width: 160px;" id="filter-pa-donvi">
                        <option value="">Tất cả Đơn vị tiếp nhận</option>
                        ${uniqueDVs.map(dv => 
                        <h4 style="margin: 0; color: var(--primary); font-size: 1rem; font-weight: 600;">${art.tieuDe}</h4>
                        <div style="display: flex; gap: 6px;">
                            <span class="badge-status badge-success" style="background: rgba(29,78,216,0.05); color: var(--primary); font-weight: 600;">${art.kenhThongTin || 'Báo chí'}</span>
                            <span class="badge-status badge-success" style="background: rgba(16,185,129,0.05); color: #10b981; font-weight: 600;">${art.tenBao}</span>
                        </div>
                    </div>
                    <p style="font-size: 0.85rem; color: var(--text-muted); margin: 4px 0;"><i class="fa-regular fa-calendar"></i> Đăng ngày: ${formatDate(art.ngayDang)} | Lĩnh vực: ${art.linhVuc} | Địa bàn: ${art.diaBan}</p>
                    <p style="font-size: 0.9rem; line-height: 1.4; color: var(--text-main); margin-top: 8px;">${art.tomTat}</p>
                    <div style="font-size: 0.85rem; margin-top: 12px; border-top: 1px solid #e2e8f0; padding-top: 8px; display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <span>Văn bản liên quan: <strong>${art.vanBanLienQuan} (Khoản/Điều: ${art.dieuKhoanLienQuan || 'N/A'})</strong></span>
                            ${art.duongDan && art.duongDan !== 'Không có' && art.duongDan !== 'N/A' ? `<a href="${art.duongDan}" target="_blank" style="margin-left: 12px; color: var(--primary); text-decoration: none;"><i class="fa-solid fa-link"></i> Đường dẫn chi tiết</a>` : ''}
                        </div>
            </div>

            <div class="table-container">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th style="width: 50px;">STT</th>
                            <th>Tiêu đề phản ánh</th>
                            <th>Nội dung</th>
                            <th>Thời gian</th>
                            <th>Đơn vị tiếp nhận</th>
                            <th>Cấp xử lý</th>
                            <th>Trạng thái nguồn</th>
                            <th>Trạng thái xử lý</th>
                            <th>Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rows.length ? rows : '<tr><td colspan="9" style="text-align: center; padding: 20px; color: var(--text-muted);">Không tìm thấy dữ liệu phản ánh phù hợp</td></tr>'}
                    </tbody>
                </table>
            </div>
            ${window.renderPaginationUI(totalItems, window.phanAnhPage, pageSize, 'window.changePhanAnhPage')}
        `;
    }

    };

    window.syncPressArticleToCSDL = function (id) {
        let art = mockData.tinBaoChiNguon.find(x => x.id === id);
        if (!art) return;

        // Check if already in CSDL
        let exists = mockData.thongTinTheoDoi.find(x => x.tieuDe === art.tieuDe);
        if (exists) {
            alert('Thông tin này đã được đồng bộ về CSDL rồi!');
            return;
        }

        mockData.thongTinTheoDoi.unshift({
            id: 'TT' + String(mockData.thongTinTheoDoi.length + 1).padStart(2, '0'),
            tieuDe: art.tieuDe,
            nguonThongTin: 'Báo chí',
            vanBanLienQuan: art.vanBanLienQuan,
            dieuKhoanLienQuan: art.dieuKhoanLienQuan || '',
            diaBan: art.diaBan,
            linhVuc: art.linhVuc,
            mucDoAnhHuong: 'Cao',
            noiDungChiTiet: art.tomTat + `\n(Xem chi tiết tại: ${art.duongDan})`,
            taiLieuDinhKem: art.fileDinhKem || 'tin_bao_chi.pdf',
            trangThaiXuLy: 'Chưa xử lý',
            ngayTao: new Date().toISOString().split('T')[0],
            isManual: true
        });

        alert('Đã đưa bài báo về CSDL thông tin theo dõi thi hành pháp luật!');
        renderThuThapTabContent();
    };

    // --- TAB 6: KÊNH 4: THU THẬP TỪ HOẠT ĐỘNG KIỂM TRA ---
    function renderTTKenh4(container) {
        let rows = mockData.hoatDongKiemTraKenh.map((kt, idx) => {
            let isSynced = kt.trangThaiChuyen === 'Đã đồng bộ thành dữ liệu theo dõi';
            return `
                <tr>
                            <th>Đơn vị tiếp nhận</th>
                            <th>Cấp xử lý</th>
                            <th>Trạng thái nguồn</th>
                            <th>Trạng thái xử lý</th>
                    <td style="max-width: 250px; white-space: normal;">${kt.kienNghi}</td>
                    <td><span class="badge-status ${isSynced ? 'badge-success' : 'badge-warning'}">${kt.trangThaiChuyen}</span></td>
                    <td>
                        ${isSynced ? `<button class="btn btn-secondary" disabled style="padding: 4px 8px; font-size: 0.8rem;">Đã đồng bộ</button>` : `
                        <button class="btn btn-primary" style="padding: 4px 8px; font-size: 0.8rem;" onclick="syncKiemTraToCSDL('${kt.id}')"><i class="fa-solid fa-rotate"></i> Đồng bộ ngay</button>
                        `}
                    </td>
                </tr>
            `;
        }).join('');

        container.innerHTML = `
            <div class="glass-card" style="margin-bottom: 24px; padding: 20px; background: rgba(16,185,129,0.02); border: 1px solid var(--border-color);">
                <h3 style="font-size: 1.05rem; color: var(--primary); margin-top: 0; font-weight: 600;"><i class="fa-solid fa-clipboard-check"></i> Chuyển đổi tự động từ Hoạt động kiểm tra thi hành</h3>
                <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 0;">Khi các đoàn kiểm tra hoàn tất hoạt động kiểm tra thực địa, hệ thống sẽ tự động tổng hợp kết quả (Biên bản làm việc, Kết luận, Kiến nghị sửa đổi chính sách) để đồng bộ làm dữ liệu đầu vào phục vụ theo dõi thi hành pháp luật.</p>
            </div>

            <div class="table-container">
                <table class="data-table">
                    <thead>
                        <tr>
        // Check if already in CSDL
        let exists = mockData.thongTinTheoDoi.find(x => x.tieuDe === pa.tieuDe);
        if (exists) {
            pa.trangThaiXuLy = 'Đồng bộ';
            alert('Thông tin này đã được đồng bộ về CSDL rồi!');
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
            mucDoAnhHuong: 'Trung bình',
            noiDungChiTiet: pa.noiDung,
            taiLieuDinhKem: 'pakn_he_thong_dong_bo.pdf',
            trangThaiXuLy: 'Đang xử lý',
            trangThaiDongBo: 'Đồng bộ',
            ngayTao: new Date().toISOString().split('T')[0]
        });

        pa.trangThaiXuLy = 'Đồng bộ';
        alert('Đồng bộ dữ liệu thành công về CSDL thông tin theo dõi!');
        renderThuThapTabContent();
    };

    window.syncAllFeedbacksSimulate = function (btn) {
        let originalText = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Đang đồng bộ...';

        setTimeout(() => {
            btn.disabled = false;
            btn.innerHTML = originalText;

            // Sync all that don't exist
            let count = 0;
            mockData.phanAnhKienNghiNguon.forEach(pa => {
                pa.trangThaiXuLy = 'Đồng bộ';
                let exists = mockData.thongTinTheoDoi.find(x => x.tieuDe === pa.tieuDe);
                if (!exists) {
                    mockData.thongTinTheoDoi.unshift({
                        id: 'TT' + String(mockData.thongTinTheoDoi.length + 1).padStart(2, '0'),
                        tieuDe: pa.tieuDe,
                        nguonThongTin: 'Phản ánh kiến nghị',
                        vanBanLienQuan: pa.tieuDe.includes('sổ đỏ') || pa.tieuDe.includes('đất') ? 'Luật Đất đai' : 'Luật An toàn thực phẩm',











































































                            <label class="form-label">Văn bản liên quan <span style="color:red">*</span></label>
                            <select id="press-vanban" class="form-control">
                                <option value="">-- Chọn văn bản từ danh mục --</option>
                                ${vbOptions}
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Điều/Khoản liên quan</label>
                            <input type="text" id="press-dieukhoan" class="form-control" placeholder="VD: Điều 79">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Địa bàn phát sinh</label>
                            <input type="text" id="press-diaban" class="form-control" placeholder="VD: Hà Nội">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Lĩnh vực</label>
                            <select id="press-linhvuc" class="form-control">
                                <option>Đất đai</option>
                                <option>An toàn thực phẩm</option>
                                <option>Thủy sản</option>
                                <option>Tài nguyên và Môi trường</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Tài liệu đính kèm (File PDF bài viết)</label>
