Created At: 2026-06-03T03:04:35Z
Completed At: 2026-06-03T03:04:35Z
File Path: `file:///c:/Users/huyenntm35/huyen-anti/testAgent/js/app.js`
Total Lines: 6843
Total Bytes: 416591
Showing lines 5780 to 5815
The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.
5780:         window.thongTinPage = p;
5781:         renderThuThapTabContent();
5782:     };
5783: 
5784:     window.deleteTTItem = function (id) {
5785:         if (confirm('XÃ¡c nháº­n xÃ³a báº£n ghi thÃ´ng tin theo dÃµi nÃ y?')) {
5786:             mockData.thongTinTheoDoi = mockData.thongTinTheoDoi.filter(x => x.id !== id);
5787:             renderThuThapTabContent();
5788:         }
5789:     };
5790: 
5791:     window.updateTTStatus = function (id, status) {
5792:         let item = mockData.thongTinTheoDoi.find(x => x.id === id);
5793:         if (item) {
5794:             item.trangThaiDongBo = status;
5795:             alert(`ÄÃ£ cáº­p nháº­t tráº¡ng thÃ¡i thÃ´ng tin thÃ nh: ${status}`);
5796:             renderThuThapTabContent();
5797:         }
5798:     };
5799: 
5800:     window.viewTTDetail = function (id) {
5801:         let item = mockData.thongTinTheoDoi.find(x => x.id === id);
5802:         if (!item) return;
5803: 
5804:         let badgeClass = item.mucDoAnhHuong === 'NghiÃªm trá»ng' || item.mucDoAnhHuong === 'Cao' ? 'badge-danger' : (item.mucDoAnhHuong === 'Trung bÃ¬nh' ? 'badge-warning' : 'badge-success');
5805:         let statusClass = item.trangThaiXuLy === 'ÄÃ£ xá»­ lÃ½' ? 'badge-success' : (item.trangThaiXuLy === 'Äang xá»­ lÃ½' ? 'badge-warning' : 'badge-danger');
5806: 
5807:         let syncStatus = item.trangThaiDongBo || 'ChÆ°a xá»­ lÃ½';
5808:         let syncStatusBadge = '';
5809:         if (syncStatus === 'Äá»“ng bá»™') {
5810:             syncStatusBadge = `<span class="badge-status badge-success" style="background: rgba(16,185,129,0.1); color: #10b981; border: 1px solid rgba(16,185,129,0.3);">Äá»“ng bá»™</span>`;
5811:         } else if (syncStatus === 'Loáº¡i bá»') {
5812:             syncStatusBadge = `<span class="badge-status badge-danger" style="background: rgba(239,68,68,0.1); color: #ef4444; border: 1px solid rgba(239,68,68,0.3);">Loáº¡i bá»</span>`;
5813:         } else {
5814:             syncStatusBadge = `<span class="badge-status badge-warning" style="background: rgba(245,158,11,0.1); color: #f59e0b; border: 1px solid rgba(245,158,11,0.3);">ChÆ°a xá»­ lÃ½</span>`;
5815:         }
The above content does NOT show the entire file contents. If you need to view any lines of the file which were not shown to complete your task, call this tool again to view those lines.

