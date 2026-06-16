Created At: 2026-06-03T02:33:10Z
Completed At: 2026-06-03T02:33:10Z
File Path: `file:///c:/Users/huyenntm35/huyen-anti/testAgent/js/app.js`
Total Lines: 6588
Total Bytes: 400894
Showing lines 5740 to 5800
The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.
5740:     window.viewTTDetail = function (id) {
5741:         let item = mockData.thongTinTheoDoi.find(x => x.id === id);
5742:         if (!item) return;
5743: 
5744:         let badgeClass = item.mucDoAnhHuong === 'NghiÃªm trá»ng' || item.mucDoAnhHuong === 'Cao' ? 'badge-danger' : (item.mucDoAnhHuong === 'Trung bÃ¬nh' ? 'badge-warning' : 'badge-success');
5745:         let statusClass = item.trangThaiXuLy === 'ÄÃ£ xá»­ lÃ½' ? 'badge-success' : (item.trangThaiXuLy === 'Äang xá»­ lÃ½' ? 'badge-warning' : 'badge-danger');
5746: 
5747:         let modalHTML = `
5748:             <div id="tt-detail-modal" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); z-index: 9999; display: flex; align-items: center; justify-content: center;">
5749:                 <div class="glass-card" style="width: 750px; background: white; padding: 24px; box-shadow: 0 10px 25px rgba(0,0,0,0.2);">
5750:                     <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">
5751:                         <h3 style="font-size: 1.15rem; font-weight: 600; color: var(--primary); margin: 0;">Chi tiáº¿t ThÃ´ng tin theo dÃµi THPL</h3>
5752:                         <button class="icon-btn" onclick="document.getElementById('tt-detail-modal').remove()" style="font-size: 1.5rem; line-height: 1;">&times;</button>
5753:                     </div>
5754:                     <div style="display: grid; grid-template-columns: 140px 1fr; gap
<truncated 2449 bytes>
p: 24px; border-top: 1px solid var(--border-color); padding-top: 16px;">
5780:                         <button class="btn btn-secondary" onclick="document.getElementById('tt-detail-modal').remove()">ÄÃ³ng</button>
5781:                     </div>
5782:                 </div>
5783:             </div>
5784:         `;
5785:         document.body.insertAdjacentHTML('beforeend', modalHTML);
5786:     };
5787: 
5788:     window.openCreateTTModal = function (id = null) {
5789:         let item = id ? mockData.thongTinTheoDoi.find(x => x.id === id) : null;
5790:         let vbOptions = mockData.csdlQuocGia.map(v => {
5791:             let isSel = item && item.vanBanLienQuan === v.ten ? 'selected' : '';
5792:             return `<option value="${v.ten}" ${isSel}>${v.ten} (${v.soHieu})</option>`;
5793:         }).join('');
5794: 
5795:         let modalHTML = `
5796:             <div id="create-tt-modal" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.5); z-index: 9999; display: flex; align-items: center; justify-content: center;">
5797:                 <div class="glass-card" style="width: 700px; background: white; padding: 24px; box-shadow: 0 10px 25px rgba(0,0,0,0.2); max-height: 90vh; overflow-y: auto;">
5798:                     <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">
5799:                         <h3 style="font-size: 1.15rem; font-weight: 600; color: var(--primary); margin: 0;">${item ? 'Cáº­p nháº­t' : 'Nháº­p'} thÃ´ng tin theo dÃµi thi hÃ nh phÃ¡p luáº­t</h3>
5800:                         <button class="icon-btn" onclick="document.getElementById('create-tt-modal').remove()" style="font-size: 1.5rem; line-height: 1;">&times;</button>
The above content does NOT show the entire file contents. If you need to view any lines of the file which were not shown to complete your task, call this tool again to view those lines.

