// js/data.js - Mock Data for the Application

const mockData = {
    // Module 1: Kế hoạch triển khai
    vanBanQPPL: [
        { id: 'VB01', soHieu: '78/2025/NĐ-CP', ten: 'Nghị định quy định chi tiết một số điều và biện pháp để tổ chức, hướng dẫn thi hành Luật Ban hành văn bản quy phạm pháp luật được sửa đổi, bổ sung bởi Nghị định số 187/2025/NĐ-CP', hanTrienKhai: '2026-06-30', trangThai: 'Đang triển khai' },
        { id: 'VB02', soHieu: '15/2026/QĐ-TTg', ten: 'Quyết định về chuyển đổi số quốc gia', hanTrienKhai: '2026-05-15', trangThai: 'Đã hoàn thành' },
        { id: 'VB03', soHieu: '05/2026/TT-BTP', ten: 'Thông tư hướng dẫn nghiệp vụ theo dõi thi hành PL', hanTrienKhai: '2026-07-01', trangThai: 'Mới ban hành' },
        { id: 'VB04', soHieu: '02/2026/QH16', ten: 'Luật Thủ đô', hanTrienKhai: '2026-07-15', trangThai: 'Áp dụng' },
        { id: 'VB05', soHieu: '41/2024/QH15', ten: 'Luật Bảo hiểm xã hội', hanTrienKhai: '2024-12-31', trangThai: 'Áp dụng' },
        { id: 'VB06', soHieu: '31/2024/QH15', ten: 'Luật Đất đai', hanTrienKhai: '2024-11-30', trangThai: 'Áp dụng' },
        { id: 'VB07', soHieu: '84/2015/QH13', ten: 'Luật An toàn, vệ sinh lao động', hanTrienKhai: '2015-12-31', trangThai: 'Áp dụng' }
    ],

    keHoachTrienKhai: [
        { 
            id: 'KH01', 
            soHieu: '123/KH-UBND', 
            trichYeu: 'Kế hoạch triển khai Nghị định 12/2026 về Đất đai', 
            coQuan: 'UBND TP Hà Nội', 
            ngayBanHanh: '2026-06-15', 
            hanQuyDinh: '2026-06-30', 
            trangThai: 'Đang áp dụng', 
            vanBanDich: ['VB01'], 
            versionHistory: ['KH01_v1'], 
            file: 'kh_trienkhai_hn_v2.pdf', 
            loaiVanBan: 'Kế hoạch', 
            parentKeHoachId: null,
            danhSachCongViec: [
                { id: 'CV_M1_01', tenCongViec: 'Tổ chức tập huấn thi hành Luật Đất đai', donViChuTri: 'Bộ Tài nguyên và Môi trường', donViPhoiHop: 'Cục Kiểm tra văn bản & TCTHPL', thoiGian: '2026-07-10' },
                { id: 'CV_M1_02', tenCongViec: 'Rà soát văn bản quy định chi tiết', donViChuTri: 'Sở Tư pháp Hà Nội', donViPhoiHop: 'Bộ Tài nguyên và Môi trường', thoiGian: '2026-08-15' },
                { id: 'CV_M1_03', tenCongViec: 'Xây dựng phương án bồi thường hỗ trợ', donViChuTri: 'UBND TP Hà Nội', donViPhoiHop: 'UBND Tỉnh Bắc Ninh', thoiGian: '2026-09-01' }
            ],
            congViecGoc: [
                {
                    id: 'CVG_01',
                    tenCongViec: 'Ban hành văn bản quy định chi tiết, hướng dẫn thi hành Luật Tiếp cận thông tin',
                    nhiemVu: [
                        { donVi: 'UBND Tỉnh Bắc Ninh', trangThai: 'Đã thực hiện', minhChung: 'Bao_cao_HD_BaoNinh.pdf' },
                        { donVi: 'UBND Tỉnh Nghệ An', trangThai: 'Đang thực hiện', minhChung: '' },
                        { donVi: 'UBND Tỉnh Thái Nguyên', trangThai: 'Quá hạn', minhChung: '' }
                    ]
                },
                {
                    id: 'CVG_02',
                    tenCongViec: 'Rà soát công tác tập huấn, phổ biến pháp luật',
                    nhiemVu: [
                        { donVi: 'UBND Tỉnh Bắc Ninh', trangThai: 'Chưa thực hiện', minhChung: '' },
                        { donVi: 'UBND Tỉnh Nghệ An', trangThai: 'Đã thực hiện', minhChung: 'File_TapHuan_NA.pdf' }
                    ]
                }
            ]
        },
        { 
            id: 'KH01_v1', 
            soHieu: '45/KH-UBND', 
            trichYeu: 'Kế hoạch cũ (Bị thay thế)', 
            coQuan: 'UBND TP Hà Nội', 
            ngayBanHanh: '2026-01-10', 
            hanQuyDinh: '2026-06-30', 
            trangThai: 'Hết hiệu lực', 
            vanBanDich: ['VB01'], 
            versionHistory: [], 
            file: 'kh_trienkhai_hn_v1.pdf', 
            lyDoThayThe: 'Thay đổi căn cứ pháp lý theo luật mới', 
            loaiVanBan: 'Kế hoạch', 
            parentKeHoachId: null,
            danhSachCongViec: []
        },
        { 
            id: 'KH02', 
            soHieu: '89/KH-UBND', 
            trichYeu: 'Kế hoạch triển khai số hóa quốc gia', 
            coQuan: 'UBND Tỉnh Bắc Ninh', 
            ngayBanHanh: '2026-07-05', 
            hanQuyDinh: '2026-06-30', 
            trangThai: 'Đang áp dụng', 
            vanBanDich: ['VB01', 'VB02'], 
            versionHistory: [], 
            file: 'kh_trienkhai_bn.pdf', 
            loaiVanBan: 'Kế hoạch', 
            parentKeHoachId: null,
            danhSachCongViec: [
                { id: 'CV_M1_04', tenCongViec: 'Tuyên truyền cải cách thủ tục hành chính', donViChuTri: 'Sở Tư pháp - Tỉnh Bắc Ninh', donViPhoiHop: 'Cục Kiểm tra văn bản & TCTHPL', thoiGian: '2026-07-20' },
                { id: 'CV_M1_05', tenCongViec: 'Số hóa cơ sở dữ liệu đất đai tỉnh', donViChuTri: 'Bộ Tư pháp', donViPhoiHop: 'UBND Tỉnh Bắc Ninh', thoiGian: '2026-08-10' }
            ],
            congViecGoc: [
                {
                    id: 'CVG_03',
                    tenCongViec: 'Số hóa cơ sở dữ liệu đất đai cấp huyện',
                    nhiemVu: [
                        { donVi: 'UBND Tỉnh Bắc Ninh', trangThai: 'Đang thực hiện', minhChung: '' },
                        { donVi: 'UBND TP Hà Nội', trangThai: 'Đã thực hiện', minhChung: 'BaoCao_SoHoa.pdf' }
                    ]
                }
            ]
        }
    ],

    nhatKyTrienKhai: [
        { id: 'NK01', vanBanId: 'VB01', coQuan: 'UBND TP Hà Nội', thoiGian: '2026-06-15', hanhDong: 'Ban hành Kế hoạch', nhomLinhVuc: 'Đất đai', chiTiet: 'Ban hành Kế hoạch số 123/KH-UBND triển khai Nghị định 12/2026/NĐ-CP' },
        { id: 'NK02', vanBanId: 'VB01', coQuan: 'Bộ Tài nguyên và Môi trường', thoiGian: '2026-06-10', hanhDong: 'Tổ chức hội nghị tập huấn', nhomLinhVuc: 'Đất đai', chiTiet: 'Tổ chức hội nghị trực tuyến toàn quốc quán triệt Luật Đất đai' },
        { id: 'NK03', vanBanId: 'VB02', coQuan: 'UBND Tỉnh Bắc Ninh', thoiGian: '2026-07-05', hanhDong: 'Ban hành Kế hoạch', nhomLinhVuc: 'Công nghệ thông tin', chiTiet: 'Ban hành Kế hoạch số 89/KH-UBND về chuyển đổi số quốc gia' },
        { id: 'NK04', vanBanId: 'VB01', coQuan: 'UBND TP Hà Nội', thoiGian: '2026-01-10', hanhDong: 'Ban hành Kế hoạch', nhomLinhVuc: 'Đất đai', chiTiet: 'Ban hành Kế hoạch số 45/KH-UBND (hiện đã bị thay thế)' },
        { id: 'NK05', vanBanId: 'VB04', coQuan: 'Bộ Tư pháp', thoiGian: '2026-07-20', hanhDong: 'Rà soát văn bản', nhomLinhVuc: 'Hành chính - Tư pháp', chiTiet: 'Thực hiện rà soát các văn bản quy phạm pháp luật liên quan đến Luật Thủ đô' }
    ],

    // Module 2: Theo dõi triển khai
    linhVucTrongTam: [
        { id: 'LV01', ten: 'Đất đai', nam: 2026, moTa: 'Trọng tâm theo Kế hoạch 46/KH-TTg' },
        { id: 'LV02', ten: 'Công tác chính sách', nam: 2026, moTa: 'Trọng tâm theo Kế hoạch 46/KH-TTg' },
        { id: 'LV03', ten: 'An toàn thực phẩm', nam: 2025, moTa: 'Trọng tâm theo Kế hoạch 789/KH-TTg' },
        { id: 'LV04', ten: 'Phòng cháy chữa cháy', nam: 2026, moTa: '' },
        { id: 'LV05', ten: 'Tài nguyên khoáng sản', nam: 2026, moTa: '' },
        { id: 'LV06', ten: 'Tài nguyên và Môi trường', nam: 2026, moTa: '' },
        { id: 'LV07', ten: 'Lâm nghiệp', nam: 2026, moTa: '' }
    ],

    csdlQuocGia: [
        { id: 'CSDL01', soHieu: '12/2026/NĐ-CP', ten: 'Nghị định quy định chi tiết thi hành Luật Đất đai', linhVuc: 'Đất đai', coQuanBanHanh: 'Chính phủ', hieuLuc: 'Đang có hiệu lực', parentDocId: 'CSDL06' },
        { id: 'CSDL02', soHieu: '15/2026/QĐ-TTg', ten: 'Quyết định về chuyển đổi số quốc gia', linhVuc: 'Công nghệ thông tin', coQuanBanHanh: 'Thủ tướng Chính phủ', hieuLuc: 'Đang có hiệu lực' },
        { id: 'CSDL03', soHieu: '05/2026/TT-BTP', ten: 'Thông tư hướng dẫn nghiệp vụ theo dõi thi hành PL', linhVuc: 'Hành chính - Tư pháp', coQuanBanHanh: 'Bộ Tư pháp', hieuLuc: 'Sắp có hiệu lực' },
        { id: 'CSDL04', soHieu: '02/2026/QH16', ten: 'Luật Thủ đô', linhVuc: 'Hành chính - Tư pháp', coQuanBanHanh: 'Quốc hội', hieuLuc: 'Đang có hiệu lực' },
        { id: 'CSDL05', soHieu: '41/2024/QH15', ten: 'Luật Bảo hiểm xã hội', linhVuc: 'Lao động - Thương binh và Xã hội', coQuanBanHanh: 'Quốc hội', hieuLuc: 'Đang có hiệu lực' },
        { id: 'CSDL06', soHieu: '31/2024/QH15', ten: 'Luật Đất đai', linhVuc: 'Tài nguyên và Môi trường', coQuanBanHanh: 'Quốc hội', hieuLuc: 'Đang có hiệu lực', noiDungLienQuan: 'Về cấp Giấy chứng nhận quyền sử dụng đất, quyền sở hữu tài sản gắn liền với đất', noiDungGiaoChiTiet: 'Khoản 2 Điều 134; khoản 7 Điều 135; khoản 10 Điều 138; khoản 6 Điều 139; khoản 7 Điều 140; khoản 3 Điều 142' },
        { id: 'CSDL07', soHieu: '84/2015/QH13', ten: 'Luật An toàn, vệ sinh lao động', linhVuc: 'Lao động - Thương binh và Xã hội', coQuanBanHanh: 'Quốc hội', hieuLuc: 'Đang có hiệu lực' },
        { id: 'CSDL08', soHieu: '79/2025/NĐ-CP', ten: 'Nghị định hướng dẫn Luật Bảo hiểm xã hội', linhVuc: 'Lao động - Thương binh và Xã hội', coQuanBanHanh: 'Chính phủ', hieuLuc: 'Sắp có hiệu lực', parentDocId: 'CSDL05' },
        { id: 'CSDL09', soHieu: '11/2026/TT-BTNMT', ten: 'Thông tư quy định về bản đồ địa chính', linhVuc: 'Tài nguyên và Môi trường', coQuanBanHanh: 'Bộ Tài nguyên và Môi trường', hieuLuc: 'Chưa có hiệu lực', parentDocId: 'CSDL06' },
        { id: 'CSDL10', soHieu: '55/2025/QĐ-UBND', ten: 'Quyết định ban hành đơn giá bồi thường', linhVuc: 'Tài nguyên và Môi trường', coQuanBanHanh: 'UBND TP Hà Nội', hieuLuc: 'Đang có hiệu lực', parentDocId: 'CSDL06' },
        { id: 'CSDL11', soHieu: '55/2010/QH12', ten: 'Luật An toàn thực phẩm', linhVuc: 'An toàn thực phẩm', coQuanBanHanh: 'Quốc hội', hieuLuc: 'Đang có hiệu lực', noiDungLienQuan: 'Điều 14. Điều kiện an toàn đối với thực phẩm chức năng.', noiDungGiaoChiTiet: 'Khoản 4 Điều 14: “Bộ trưởng Bộ Y tế quy định cụ thể về quản lý thực phẩm chức năng.”' },
        { id: 'CSDL12', soHieu: '15/2018/NĐ-CP', ten: 'Nghị định quy định chi tiết thi hành một số điều của Luật An toàn thực phẩm', linhVuc: 'An toàn thực phẩm', coQuanBanHanh: 'Chính phủ', hieuLuc: 'Đang có hiệu lực', parentDocId: 'CSDL11', ngayBanHanh: '02/02/2018', labelFull: 'Nghị định số 15/2018/NĐ-CP ngày 02/02/2018 của Chính phủ quy định chi tiết thi hành một số điều của Luật An toàn thực phẩm.' },
        { id: 'CSDL13', soHieu: '18/2017/QH14', ten: 'Luật Thủy sản', linhVuc: 'Thủy sản', coQuanBanHanh: 'Quốc hội', hieuLuc: 'Đang có hiệu lực' },
        { id: 'CSDL14', soHieu: '26/2019/NĐ-CP', ten: 'Nghị định chi tiết thi hành Luật Thủy sản', linhVuc: 'Thủy sản', coQuanBanHanh: 'Chính phủ', hieuLuc: 'Đang có hiệu lực', parentDocId: 'CSDL13' },
        { id: 'CSDL15', soHieu: '72/2020/QH14', ten: 'Luật Bảo vệ môi trường', linhVuc: 'Tài nguyên và Môi trường', coQuanBanHanh: 'Quốc hội', hieuLuc: 'Đang có hiệu lực' },
        { id: 'CSDL16', soHieu: '08/2022/NĐ-CP', ten: 'Nghị định chi tiết thi hành Luật Bảo vệ môi trường', linhVuc: 'Tài nguyên và Môi trường', coQuanBanHanh: 'Chính phủ', hieuLuc: 'Đang có hiệu lực', parentDocId: 'CSDL15' },
        { id: 'CSDL17', soHieu: '43/2014/TT-BYT', ten: 'Thông tư quy định về quản lý thực phẩm chức năng (được sửa đổi, bổ sung bởi Thông tư số 17/2023/TT-BYT)', linhVuc: 'An toàn thực phẩm', coQuanBanHanh: 'Bộ Y tế', hieuLuc: 'Đang có hiệu lực', parentDocId: 'CSDL11', ngayBanHanh: '24/11/2014', labelFull: 'Thông tư số 43/2014/TT-BYT ngày 24/11/2014 của Bộ trưởng Bộ Y tế quy định về quản lý thực phẩm chức năng (được sửa đổi, bổ sung bởi Thông tư số 17/2023/TT-BYT).' },

        { id: 'CSDL_ND88', soHieu: '88/2024/NĐ-CP', ten: 'Nghị định quy định về bồi thường, hỗ trợ, tái định cư khi Nhà nước thu hồi đất', linhVuc: 'Tài nguyên và Môi trường', coQuanBanHanh: 'Chính phủ', hieuLuc: 'Đang có hiệu lực', parentDocId: 'CSDL06', ngayBanHanh: '15/07/2024', labelFull: 'Nghị định số 88/2024/NĐ-CP ngày 15/7/2024 của Chính phủ quy định về bồi thường, hỗ trợ, tái định cư khi Nhà nước thu hồi đất.' },
        { id: 'CSDL_ND101', soHieu: '101/2024/NĐ-CP', ten: 'Nghị định quy định về điều tra cơ bản đất đai; đăng ký, cấp Giấy chứng nhận quyền sử dụng đất, quyền sở hữu tài sản gắn liền với đất và Hệ thống thông tin đất đai', linhVuc: 'Tài nguyên và Môi trường', coQuanBanHanh: 'Chính phủ', hieuLuc: 'Đang có hiệu lực', parentDocId: 'CSDL06', ngayBanHanh: '29/07/2024', labelFull: 'Nghị định số 101/2024/NĐ-CP ngày 29/7/2024 của Chính phủ quy định về điều tra cơ bản đất đai; đăng ký, cấp Giấy chứng nhận quyền sử dụng đất, quyền sở hữu tài sản gắn liền với đất và Hệ thống thông tin đất đai.', noiDungLienQuan: 'Toàn bộ nội dung Nghị định', noiDungGiaoChiTiet: 'Điểm b khoản 1 Điều 9' },
        { id: 'CSDL_TT10', soHieu: '10/2024/TT-BTNMT', ten: 'Thông tư quy định về hồ sơ địa chính, Giấy chứng nhận quyền sử dụng đất, quyền sở hữu tài sản gắn liền với đất', linhVuc: 'Tài nguyên và Môi trường', coQuanBanHanh: 'Bộ Tài nguyên và Môi trường', hieuLuc: 'Đang có hiệu lực', parentDocId: 'CSDL06', ngayBanHanh: '31/07/2024', labelFull: 'Thông tư số 10/2024/TT-BTNMT ngày 31/7/2024 của Bộ trưởng Bộ Tài nguyên và Môi trường quy định về hồ sơ địa chính, Giấy chứng nhận quyền sử dụng đất, quyền sở hữu tài sản gắn liền với đất.' },
        { id: 'CSDL_TT26', soHieu: '26/2024/TT-BTNMT', ten: 'Thông tư quy định kỹ thuật về đo đạc lập bản đồ địa chính', linhVuc: 'Tài nguyên và Môi trường', coQuanBanHanh: 'Bộ Tài nguyên và Môi trường', hieuLuc: 'Đang có hiệu lực', parentDocId: 'CSDL_ND101', ngayBanHanh: '26/11/2025', labelFull: 'Thông tư số 26/2024/TT-BTNMT ngày 26/11/2025 của Bộ trưởng Bộ Tài nguyên và Môi trường quy định kỹ thuật về đo đạc lập bản đồ địa chính.' },
        { id: 'CSDL_LN16', soHieu: '16/2017/QH14', ten: 'Luật Lâm nghiệp', linhVuc: 'Lâm nghiệp', coQuanBanHanh: 'Quốc hội', hieuLuc: 'Đang có hiệu lực', noiDungLienQuan: 'Giao rừng, chuyển mục đích sử dụng rừng', noiDungGiaoChiTiet: 'Khoản 5 Điều 21; khoản 4 Điều 23' },
        { id: 'CSDL_ND156', soHieu: '156/2018/NĐ-CP', ten: 'Nghị định quy định chi tiết thi hành một số điều của Luật Lâm nghiệp', linhVuc: 'Lâm nghiệp', coQuanBanHanh: 'Chính phủ', hieuLuc: 'Đang có hiệu lực', parentDocId: 'CSDL_LN16', ngayBanHanh: '16/11/2018', labelFull: 'Nghị định số 156/2018/NĐ-CP ngày 16/11/2018 của Chính phủ quy định chi tiết thi hành một số điều của Luật Lâm nghiệp.' },
        { id: 'CSDL_ND27', soHieu: '27/2024/NĐ-CP', ten: 'Nghị định sửa đổi, bổ sung một số điều của Nghị định số 156/2018/NĐ-CP ngày 16/11/2018 của Chính phủ quy định chi tiết thi hành một số điều của Luật Lâm nghiệp', linhVuc: 'Lâm nghiệp', coQuanBanHanh: 'Chính phủ', hieuLuc: 'Đang có hiệu lực', parentDocId: 'CSDL_LN16', ngayBanHanh: '06/03/2024', labelFull: 'Nghị định số 27/2024/NĐ-CP ngày 06/3/2024 của Chính phủ sửa đổi, bổ sung một số điều của Nghị định số 156/2018/NĐ-CP ngày 16/11/2018 của Chính phủ quy định chi tiết thi hành một số điều của Luật Lâm nghiệp.' },
        { id: 'CSDL_ND91', soHieu: '91/2024/NĐ-CP', ten: 'Nghị định sửa đổi, bổ sung một số điều của Nghị định số 156/2018/NĐ-CP ngày 16/11/2018 của Chính phủ quy định chi tiết thi hành một số điều của Luật Lâm nghiệp', linhVuc: 'Lâm nghiệp', coQuanBanHanh: 'Chính phủ', hieuLuc: 'Đang có hiệu lực', parentDocId: 'CSDL_LN16', ngayBanHanh: '18/07/2024', labelFull: 'Nghị định số 91/2024/NĐ-CP ngày 18/7/2024 của Chính phủ sửa đổi, bổ sung một số điều của Nghị định số 156/2018/NĐ-CP ngày 16/11/2018 của Chính phủ quy định chi tiết thi hành một số điều của Luật Lâm nghiệp.' }
    ],

    danhMucTheoDoi: [
        { id: 'DM01', soHieu: '01/DM-BTP', moTa: 'Danh mục văn bản theo dõi Quý I/2026', ngayLap: '2026-01-10', trangThai: 'Đã ban hành', coQuan: 'Bộ Tư pháp', vanBanList: ['CSDL03', 'CSDL04'] },
        { id: 'DM02', soHieu: '15/DM-UBND', moTa: 'Danh mục văn bản pháp luật Đất đai', ngayLap: '2026-02-15', trangThai: 'Đã ban hành', coQuan: 'UBND TP Hà Nội', vanBanList: ['CSDL01', 'CSDL06'] },
        { id: 'DM03', soHieu: '02/DM-BTNMT', moTa: 'Danh mục văn bản mới về Tài nguyên', ngayLap: '2026-03-01', trangThai: 'Nháp', coQuan: 'Bộ Tài nguyên và Môi trường', vanBanList: ['CSDL09'] },
        { id: 'DM04', soHieu: '03/DM-BTNMT', moTa: 'Danh mục văn bản trọng tâm Tài nguyên và Môi trường', ngayLap: '2026-04-10', trangThai: 'Đã ban hành', coQuan: 'Bộ Tài nguyên và Môi trường', vanBanList: ['CSDL15', 'CSDL16'] },
        { id: 'DM05', soHieu: '04/DM-UBND', moTa: 'Danh mục văn bản An toàn thực phẩm và Thủy sản địa phương', ngayLap: '2026-04-20', trangThai: 'Đã ban hành', coQuan: 'UBND TP Hà Nội', vanBanList: ['CSDL11', 'CSDL12', 'CSDL13', 'CSDL14', 'CSDL17'] },
        { id: 'DM06', soHieu: '05/DM-BTNMT', moTa: 'Danh mục văn bản Tài nguyên Môi trường & Lâm nghiệp năm 2026', ngayLap: '2026-05-12', trangThai: 'Đã ban hành', coQuan: 'Bộ Tài nguyên và Môi trường', vanBanList: ['CSDL06', 'CSDL_ND88', 'CSDL_ND101', 'CSDL_TT10', 'CSDL_TT26', 'CSDL_LN16', 'CSDL_ND156', 'CSDL_ND27', 'CSDL_ND91'] }
    ],

    keHoachTheoDoi: [
        { 
            id: 'KHTD01', 
            ten: 'Kế hoạch theo dõi thi hành pháp luật Đất đai năm 2026', 
            soHieu: '12/KH-UBND', 
            coQuan: 'UBND TP Hà Nội', 
            diaPhuong: 'Hà Nội', 
            nam: 2026, 
            ngayBanHanh: '2026-03-01', 
            file: 'kh_theodoi_datdai_hn.pdf', 
            linhVucId: 'LV01',
            danhSachCongViec: [
                { id: 'CV_M2_01', tenCongViec: 'Theo dõi tình hình thi hành pháp luật về đất đai', donViChuTri: 'Bộ Tài nguyên và Môi trường', donViPhoiHop: 'Cục Kiểm tra văn bản & TCTHPL', thoiGian: '2026-07-10' },
                { id: 'CV_M2_02', tenCongViec: 'Phối hợp báo cáo tổng hợp rà soát', donViChuTri: 'Sở Tư pháp Hà Nội', donViPhoiHop: 'UBND Tỉnh Bắc Ninh', thoiGian: '2026-08-15' }
            ]
        },
        { 
            id: 'KHTD02', 
            ten: 'Kế hoạch theo dõi liên ngành về Chuyển đổi số', 
            soHieu: '45/KH-BTP', 
            coQuan: 'Bộ Tư pháp', 
            diaPhuong: 'TW', 
            nam: 2026, 
            ngayBanHanh: '2026-02-15', 
            file: 'kh_theodoi_cds_btp.pdf', 
            linhVucId: 'LV02',
            danhSachCongViec: [
                { id: 'CV_M2_03', tenCongViec: 'Chuyển đổi số công tác kiểm tra theo dõi thi hành', donViChuTri: 'Bộ Tư pháp', donViPhoiHop: 'UBND Tỉnh Bắc Ninh', thoiGian: '2026-08-10' }
            ]
        },
        { id: 'KHTD03', ten: 'Kế hoạch theo dõi thi hành pháp luật An toàn thực phẩm', soHieu: '78/KH-UBND', coQuan: 'UBND Tỉnh Bắc Ninh', diaPhuong: 'Bắc Ninh', nam: 2025, ngayBanHanh: '2025-11-20', file: 'kh_theodoi_attp_bn.pdf', linhVucId: 'LV03', danhSachCongViec: [] },
        { id: 'KHTD04', ten: 'Kế hoạch kiểm tra giám sát công tác Giáo dục & Đào tạo', soHieu: '102/KH-SGDDT', coQuan: 'UBND TP Hà Nội', diaPhuong: 'Hà Nội', nam: 2026, ngayBanHanh: '2026-04-10', file: 'kh_theodoi_giaoduc.pdf', linhVucId: 'Giáo dục', danhSachCongViec: [] },
        { id: 'KHTD05', ten: 'Kế hoạch theo dõi thi hành pháp luật về Y tế dự phòng', soHieu: '88/KH-BYT', coQuan: 'Bộ Y tế', diaPhuong: 'TW', nam: 2026, ngayBanHanh: '2026-05-12', file: 'kh_theodoi_yte.pdf', linhVucId: 'Y tế', danhSachCongViec: [] }
    ],

    // Module 2: Tree-structure Kế hoạch theo dõi hàng năm
    treeData: {
        id: 'T0',
        name: 'Kế hoạch năm 2026 của Thủ tướng Chính phủ',
        type: 'TW',
        status: 'green',
        date: '2025-12-25',
        children: [
            {
                id: 'T1',
                name: 'Bộ Tư pháp',
                type: 'Bo',
                status: 'green',
                date: '2026-01-10',
                children: [
                    { id: 'T1-1', name: 'Cục QLXLVPHC & TDTHPL', type: 'Cuc', status: 'green', date: '2026-01-15', children: [] }
                ]
            },
            {
                id: 'T2',
                name: 'UBND TP Hà Nội',
                type: 'Tinh',
                status: 'yellow', // Đã ban hành - Quá hạn
                date: '2026-02-05',
                children: [
                    {
                        id: 'T2-1', name: 'UBND Quận Hoàn Kiếm', type: 'Huyen', status: 'green', date: '2026-02-15',
                        children: [
                            { id: 'T2-1-1', name: 'UBND Phường Hàng Bài', type: 'Xa', status: 'green', date: '2026-02-20', children: [] },
                            { id: 'T2-1-2', name: 'UBND Phường Tràng Tiền', type: 'Xa', status: 'red', date: null, children: [] } // Chưa ban hành
                        ]
                    },
                    { id: 'T2-2', name: 'UBND Quận Đống Đa', type: 'Huyen', status: 'yellow', date: '2026-03-01', children: [] }
                ]
            },
            {
                id: 'T3',
                name: 'UBND TP Hồ Chí Minh',
                type: 'Tinh',
                status: 'green',
                date: '2026-01-20',
                children: []
            }
        ]
    },

    // Module 3: Luồng hỏi đáp
    faqData: [
        {
            id: 'Q1',
            vanBanList: ['VB01'],
            noiDung: 'Vướng mắc trong quy trình thu hồi đất theo Nghị định 12/2026/NĐ-CP của Chính phủ.',
            coQuanDeNghi: 'Sở TNMT Hà Nội',
            coQuanHuongDan: 'Bộ Tài nguyên và Môi trường',
            trangThai: 'Đã ban hành hướng dẫn',
            date: '2026-05-10',
            loaiDeNghi: 'Trường hợp thông thường',
            ngayTiepNhan: '2026-05-11',
            thoiHanXuly: '2026-05-31',
            noiDungXuLy: 'Đã hướng dẫn cụ thể quy trình thu hồi đất tại Công văn số 456/BTNMT-TCQLĐĐ.',
            fileDinhKem: 'de_nghi_thu_hoi_dat.pdf',
            fileDinhKemXuLy: 'huong_dan_thu_hoi_dat.pdf',
            lichSuChuyen: [],
            danhGia: 'Hài lòng'
        },
        {
            id: 'Q2',
            vanBanList: ['VB01'],
            noiDung: 'Mức đền bù chưa rõ ràng ở điều 5 về phương thức tính giá đất cụ thể.',
            coQuanDeNghi: 'UBND Quận 1',
            coQuanHuongDan: 'Bộ Tài nguyên và Môi trường',
            trangThai: 'Đang xử lý (Phức tạp)',
            date: '2026-05-15',
            loaiDeNghi: 'Trường hợp phức tạp',
            ngayTiepNhan: '2026-05-16',
            thoiHanXuly: '2026-06-15',
            noiDungXuLy: '',
            fileDinhKem: '',
            fileDinhKemXuLy: '',
            lichSuChuyen: ['Bộ Tư pháp'],
            danhGia: null
        },
        {
            id: 'Q7',
            vanBanList: ['VB01'],
            noiDung: 'Yêu cầu hướng dẫn khẩn cấp về phương án bồi thường hỗ trợ tái định cư dự án nhóm A.',
            coQuanDeNghi: 'Sở TNMT Hà Nội',
            coQuanHuongDan: 'Bộ Tài nguyên và Môi trường',
            trangThai: 'Đang xử lý (Thông thường)',
            date: '2026-05-12',
            loaiDeNghi: 'Trường hợp thông thường',
            ngayTiepNhan: '2026-05-13',
            thoiHanXuly: '2026-06-04',
            noiDungXuLy: '',
            fileDinhKem: '',
            fileDinhKemXuLy: '',
            lichSuChuyen: [],
            danhGia: null
        },
        {
            id: 'Q3',
            vanBanList: ['VB03'],
            noiDung: 'Thời hạn giải quyết tranh chấp đất đai theo quy trình mới tại Thông tư 05/2026/TT-BTP.',
            coQuanDeNghi: 'Sở Tư pháp Đà Nẵng',
            coQuanHuongDan: 'Bộ Tư pháp',
            trangThai: 'Chờ tiếp nhận',
            date: '2026-05-17',
            loaiDeNghi: '',
            ngayTiepNhan: '',
            thoiHanXuly: '',
            noiDungXuLy: '',
            fileDinhKem: 'yeu_cau_giai_quyet_tc.pdf',
            fileDinhKemXuLy: '',
            lichSuChuyen: [],
            danhGia: null
        },
        {
            id: 'Q4',
            vanBanList: ['VB01'],
            noiDung: 'Hướng dẫn cụ thể về thu hồi đất nông nghiệp và chuyển đổi mục đích sử dụng.',
            coQuanDeNghi: 'UBND Tỉnh A',
            coQuanHuongDan: 'Bộ Tài nguyên và Môi trường',
            trangThai: 'Chờ tiếp nhận',
            date: '2026-05-17',
            loaiDeNghi: '',
            ngayTiepNhan: '',
            thoiHanXuly: '',
            noiDungXuLy: '',
            fileDinhKem: '',
            fileDinhKemXuLy: '',
            lichSuChuyen: [],
            danhGia: null
        },
        {
            id: 'Q5',
            vanBanList: ['VB01'],
            noiDung: 'Vướng mắc về đền bù tái định cư khi nhà nước thu hồi đất quốc phòng.',
            coQuanDeNghi: 'UBND Tỉnh B',
            coQuanHuongDan: 'Bộ Tài nguyên và Môi trường',
            trangThai: 'Chờ tiếp nhận',
            date: '2026-05-17',
            loaiDeNghi: '',
            ngayTiepNhan: '',
            thoiHanXuly: '',
            noiDungXuLy: '',
            fileDinhKem: '',
            fileDinhKemXuLy: '',
            lichSuChuyen: [],
            danhGia: null
        },
        {
            id: 'Q6',
            vanBanList: ['VB01'],
            noiDung: 'Xác định giá đất khởi điểm để đấu giá quyền sử dụng đất.',
            coQuanDeNghi: 'UBND Tỉnh C',
            coQuanHuongDan: 'Bộ Tài nguyên và Môi trường',
            trangThai: 'Chờ tiếp nhận',
            date: '2026-05-18',
            loaiDeNghi: '',
            ngayTiepNhan: '',
            thoiHanXuly: '',
            noiDungXuLy: '',
            fileDinhKem: '',
            fileDinhKemXuLy: '',
            lichSuChuyen: [],
            danhGia: null
        }
    ],

    // Module 5: Kiểm tra thi hành
    users: [
        { id: 'u0', name: 'Nguyễn Văn A', role: 'Cục trưởng', agency: 'Cục Kiểm tra văn bản & TCTHPL', level: 0, levelName: 'Cục Kiểm tra VB&TCTHPL (Cấp 0)' },
        { id: 'u1', name: 'Trần Thanh B', role: 'Trưởng phòng Thanh tra', agency: 'Bộ Tài nguyên và Môi trường', level: 1, levelName: 'Bộ Tài nguyên và Môi trường (Cấp 1)' },
        { id: 'u2', name: 'Lê Hoàng C', role: 'Chủ tịch UBND', agency: 'UBND Tỉnh Bắc Ninh', level: 2, levelName: 'UBND Tỉnh Bắc Ninh (Cấp 2)' },
        { id: 'u3', name: 'Phạm Văn D', role: 'Chủ tịch UBND', agency: 'UBND Phường Hàng Bài', level: 3, levelName: 'UBND Phường Hàng Bài (Cấp 3)' },
        { id: 'u4', name: 'Trần Văn E', role: 'Chủ tịch UBND', agency: 'UBND TP Hà Nội', level: 2, levelName: 'UBND TP Hà Nội (Cấp 2)' },
        { id: 'u5', name: 'Nguyễn Thị F', role: 'Lãnh đạo Bộ', agency: 'Bộ Tư pháp', level: 1, levelName: 'Bộ Tư pháp (Cấp 1)' },
        { id: 'u6', name: 'Hoàng Văn G', role: 'Giám đốc Sở', agency: 'Sở Tư pháp Đà Nẵng', level: 2, levelName: 'Sở Tư pháp Đà Nẵng (Cấp 2)' }
    ],
    currentUser: { id: 'u0', name: 'Nguyễn Văn A', role: 'Cục trưởng', agency: 'Cục Kiểm tra văn bản & TCTHPL', level: 0, levelName: 'Cục Kiểm tra VB&TCTHPL (Cấp 0)' },

    cuNguoiLienNganh: [
        { id: 'CN01', doanKiemTraId: 'ĐKT01', donViCu: 'Bộ Tư pháp', hoTen: 'Nguyễn Hải Đăng', chucVu: 'Phó Trưởng phòng', soDienThoai: '0912345678', email: 'dangnh@moj.gov.vn', fileCu: 'cong_van_cu_nguoi_btp.pdf' },
        { id: 'CN02', doanKiemTraId: 'ĐKT01', donViCu: 'Bộ Xây dựng', hoTen: 'Trần Quốc Bảo', chucVu: 'Chuyên viên chính', soDienThoai: '0987654321', email: 'baotq@moc.gov.vn', fileCu: 'cong_van_cu_nguoi_bxd.pdf' }
    ],

    dotKiemTra: [
        {
            id: 'DKT01',
            tenDot: 'Đợt kiểm tra việc thi hành pháp luật về Đất đai tại Bắc Ninh',
            trangThai: 1, // 1: Tiến hành kiểm tra, 2: Dự thảo kết luận, 3: Kết luận chính thức & Khắc phục, 4: Đã hoàn thành
            coQuanChuTri: 'Bộ Tài nguyên và Môi trường',
            doiTuongKiemTra: 'UBND Tỉnh Bắc Ninh',
            doanKiemTraId: 'ĐKT01',
            tenDoan: 'Đoàn kiểm tra liên ngành thi hành Luật Đất đai năm 2026',
            cacDotNho: [
                { id: 'N01', tieuDe: 'Kiểm tra thực tế tại Văn phòng Đăng ký đất đai Tỉnh', thoiGian: '2026-06-02', noiDung: 'Kiểm tra hồ sơ thực tế và cơ sở dữ liệu một cửa.' },
                { id: 'N02', tieuDe: 'Làm việc với UBND Huyện Tiên Du', thoiGian: '2026-06-04', noiDung: 'Kiểm tra hồ sơ đền bù giải phóng mặt bằng dự án khu công nghiệp.' },
                { id: 'N03', tieuDe: 'Họp thông qua kết quả làm việc sơ bộ', thoiGian: '2026-06-09', noiDung: 'Thông qua biên bản làm việc sơ bộ với các đơn vị.' }
            ],
            danhSachThanhVien: [
                { hoTen: 'Trần Thanh B', chucVu: 'Trưởng phòng Thanh tra', donVi: 'Bộ Tài nguyên và Môi trường', vaiTro: 'Trưởng đoàn' },
                { hoTen: 'Nguyễn Hải Đăng', chucVu: 'Phó Trưởng phòng', donVi: 'Bộ Tư pháp', vaiTro: 'Thành viên' }
            ],
            ngayKetThucDot: '2026-06-10',
            ngayGuiDuThao: '2026-06-12',
            fileDuThaoKetLuan: 'du_thao_ket_luan_dat_dai_bn.pdf',
            ngayDoiTuongPhanHoi: '2026-06-16',
            noiDungPhanHoi: 'Thống nhất với dự thảo kết luận kiểm tra. Đề nghị giải trình thêm mục II.2 về thời hạn cấp sổ đỏ.',
            fileYkien: 'van_ban_giai_trinh_y_kien_bn.pdf',
            ngayBanHanhKetLuanChinhThuc: '2026-06-20',
            fileKetLuan: 'ket_luan_kiem_tra_chinh_thuc_90_BTNMT.pdf',
            danhSachCongViecKetLuan: [
                { id: 'CV01', tenCongViec: 'Chấn chỉnh thời gian tiếp nhận giải quyết thủ tục đất đai tại Tiên Du', hanHoanThanh: '2026-08-30', trangThai: 'Đang thực hiện' },
                { id: 'CV02', tenCongViec: 'Cập nhật đơn giá bồi thường và hoàn thiện phương án tái định cư', hanHoanThanh: '2026-09-15', trangThai: 'Đang thực hiện' }
            ],
            ngayGuiThongBaoKetQua: '',
            fileThongBaoKetQua: ''
        },
        {
            id: 'DKT02',
            tenDot: 'Kiểm tra công tác ban hành VBQPPL tại Bộ Y tế (Đợt 1)',
            trangThai: 1,
            coQuanChuTri: 'Bộ Tư pháp',
            doiTuongKiemTra: 'Bộ Y tế',
            doanKiemTraId: 'ĐKT02',
            tenDoan: 'Đoàn kiểm tra ban hành văn bản quy phạm pháp luật năm 2026',
            cacDotNho: [],
            danhSachThanhVien: [
                { hoTen: 'Nguyễn Văn A', chucVu: 'Cục trưởng', donVi: 'Bộ Tư pháp', vaiTro: 'Trưởng đoàn' }
            ],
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
            fileThongBaoKetQua: ''
        }
    ],

    doanKiemTra: [
        {
            id: 'ĐKT01',
            tenDoan: 'Đoàn kiểm tra liên ngành thi hành Luật Đất đai năm 2026',
            coQuanChuTri: 'Bộ Tài nguyên và Môi trường',
            coQuanPhoiHop: ['Bộ Tư pháp', 'Bộ Xây dựng'],
            doiTuongKiemTra: ['UBND Tỉnh Bắc Ninh'],
            fileQuyetDinh: 'qd_thanh_lap_doan_15_BTNMT.pdf',
            ngayKiemTraTu: '2026-04-10',
            ngayKiemTraDen: '2026-10-25',
            fileCongVanPhoiHop: 'cv_yeu_cau_phoi_hop_cu_nguoi_datdai.pdf',
            fileThongBao: 'thong_bao_kiem_tra_bn_2026.pdf',
            fileDeCuong: 'de_cuong_bao_cao_dat_dai.docx',
            dauMucCongViec: [
                { id: 'DM01', tenCongViec: 'Báo cáo việc giao đất, cho thuê đất nông nghiệp', chotTu: '2026-01-01', chotDen: '2026-05-01', hanNop: '2026-05-20 17:00', coQuanThucHien: ['UBND Tỉnh Bắc Ninh'], fileBieuMau: 'bieu_mau_dat_nong_nghiep.docx' },
                { id: 'DM02', tenCongViec: 'Báo cáo công tác bồi thường hỗ trợ tái định cư', chotTu: '2026-01-01', chotDen: '2026-05-01', hanNop: '2026-05-20 17:00', coQuanThucHien: ['UBND Tỉnh Bắc Ninh'], fileBieuMau: 'bieu_mau_boi_thuong.docx' },
                { id: 'DM03', tenCongViec: 'Rà soát thủ tục hành chính đất đai cấp huyện', chotTu: '2026-01-01', chotDen: '2026-05-01', hanNop: '2026-05-20 17:00', coQuanThucHien: ['UBND Tỉnh Bắc Ninh'], fileBieuMau: 'huong_dan_ra_soat_tthc.docx' }
            ],
            thoiGianChotTu: '2026-01-01',
            thoiGianChotDen: '2026-05-01',
            hanNopBaoCao: '2026-05-20',
            baoCaoKiemTra: {
                soBaoCao: '150/BC-UBND',
                ngayNop: '2026-05-18',
                fileBaoCao: 'bao_cao_thuc_hien_luat_dat_dai_bn.pdf',
                taiLieuKemTheo: [
                    { dauMucId: 'DM01', tenTaiLieu: 'Phụ lục 1_giao_dat.xlsx', file: 'pl1_giao_dat.xlsx' },
                    { dauMucId: 'DM02', tenTaiLieu: 'Phụ lục 2_boi_thuong.xlsx', file: 'pl2_boi_thuong.xlsx' },
                    { dauMucId: 'DM03', tenTaiLieu: 'Bản thống kê TTHC huyện.pdf', file: 'tthc_huyen.pdf' }
                ]
            },
            danhSachThanhVien: [
                { hoTen: 'Trần Thanh B', chucVu: 'Trưởng phòng Thanh tra', donVi: 'Bộ Tài nguyên và Môi trường', vaiTro: 'Trưởng đoàn' },
                { hoTen: 'Nguyễn Hải Đăng', chucVu: 'Phó Trưởng phòng', donVi: 'Bộ Tư pháp', vaiTro: 'Thành viên' },
                { hoTen: 'Trần Quốc Bảo', chucVu: 'Chuyên viên chính', donVi: 'Bộ Xây dựng', vaiTro: 'Thành viên' }
            ]
        },
        {
            id: 'ĐKT02',
            tenDoan: 'Đoàn kiểm tra liên ngành năm 2026',
            coQuanChuTri: 'Bộ Tư pháp',
            coQuanPhoiHop: ['Bộ Nội vụ', 'Văn phòng Chính phủ'],
            doiTuongKiemTra: ['Bộ Y tế'],
            fileQuyetDinh: 'quyet_dinh_doan_lien_nganh.pdf',
            ngayKiemTraTu: '2026-05-15',
            ngayKiemTraDen: '2026-11-20',
            fileCongVanPhoiHop: 'cv_yeu_cau_phoi_hop_vanban.pdf',
            fileThongBao: 'thong_bao_byt.pdf',
            fileDeCuong: 'de_cuong_huong_dan_ap_dung.docx',
            dauMucCongViec: [
                { id: 'DM11', tenCongViec: 'Báo cáo danh mục thông tư ban hành trong năm 2025', chotTu: '2025-01-01', chotDen: '2025-12-31', hanNop: '2026-06-20 17:00', coQuanThucHien: ['Bộ Y tế'], fileBieuMau: 'bieu_mau_byt_tt.docx' }
            ],
            thoiGianChotTu: '2025-01-01',
            thoiGianChotDen: '2025-12-31',
            hanNopBaoCao: '2026-06-20',
            baoCaoKiemTra: null,
            danhSachThanhVien: [
                { hoTen: 'Nguyễn Văn A', chucVu: 'Cục trưởng', donVi: 'Bộ Tư pháp', vaiTro: 'Trưởng đoàn' },
                { hoTen: 'Phạm Thanh Bình', chucVu: 'Chuyên viên', donVi: 'Bộ Nội vụ', vaiTro: 'Thành viên' }
            ]
        }
    ],

    // Module Phân quyền (RBAC)
    rbac: {
        roles: [
            { id: 'R1', name: 'Quản trị viên Hệ thống', level: 'TW', group: 'Admin', domains: ['Tất cả'] },
            { id: 'R2', name: 'Lãnh đạo Bộ', level: 'TW', group: 'Lãnh đạo', domains: ['Tư pháp', 'Đất đai'] },
            { id: 'R3', name: 'Chuyên viên xử lý', level: 'Tinh', group: 'Chuyên viên', domains: ['Đất đai'] },
            { id: 'R4', name: 'Cán bộ Thanh tra', level: 'Huyen', group: 'Thanh tra', domains: ['Xây dựng'] }
        ],
        permissions: [
            { id: 'P1', action: 'Duyệt câu hỏi', requiredGroup: 'Lãnh đạo', requiredLevel: 'TW' },
            { id: 'P2', action: 'Tạo đợt kiểm tra', requiredGroup: 'Thanh tra', requiredLevel: 'Tinh' },
            { id: 'P3', action: 'Khai báo Kế hoạch', requiredGroup: 'Chuyên viên', requiredLevel: 'Bất kỳ' }
        ]
    },

    // Module Workflow Configuration
    workflows: {
        steps: [
            { id: 'W1', name: 'Mới tiếp nhận', actor: 'Cán bộ Địa phương', isStart: true, isEnd: false },
            { id: 'W2', name: 'Dự thảo Hướng dẫn', actor: 'Chuyên viên thụ lý (TW/Tỉnh)', isStart: false, isEnd: false },
            { id: 'W3', name: 'Chờ phê duyệt', actor: 'Lãnh đạo', isStart: false, isEnd: false },
            { id: 'W4', name: 'Đã ban hành', actor: 'Hệ thống tự động', isStart: false, isEnd: true }
        ],
        transitions: [
            { from: 'W1', to: 'W2', condition: 'Phân công' },
            { from: 'W2', to: 'W3', condition: 'Trình duyệt' },
            { from: 'W3', to: 'W4', condition: 'Ký số' },
            { from: 'W3', to: 'W2', condition: 'Từ chối (Yêu cầu làm lại)' }
        ]
    },

    // Module 4: Hướng dẫn áp dụng
    huongDanApDung: [
        { id: 'HD01', soHieu: '01/HD-BTP', trichYeu: 'Hướng dẫn áp dụng', noiDung: 'Luật Đất đai', ngayBanHanh: '2026-06-15', coQuan: 'Bộ Tư pháp', vanBanDich: ['VB01', 'VB06'], file: 'huong_dan_01.pdf', trangThai: 'Ban hành' },
        { id: 'HD02', soHieu: '02/HD-UBND', trichYeu: 'Về việc hướng dẫn áp dụng', noiDung: 'khoản 1 Điều 42 của Nghị định số 78/2025/NĐ-CP quy định chi tiết một số điều và biện pháp để tổ chức, hướng dẫn thi hành Luật Ban hành văn bản quy phạm pháp luật được sửa đổi, bổ sung bởi Nghị định số 187/2025/NĐ-CP', ngayBanHanh: '2026-07-01', coQuan: 'UBND TP Hà Nội', vanBanDich: ['VB01'], file: 'huong_dan_02.pdf', trangThai: 'Nháp' }
    ],
    // Module Thu thập thông tin
    thongTinTheoDoi: [
        { id: 'TT01', tieuDe: 'Vướng mắc bồi thường giải phóng mặt bằng Dự án X', nguonThongTin: 'Thông tin đại chúng', vanBanLienQuan: 'Luật Đất đai', dieuKhoanLienQuan: 'Điều 79', diaBan: 'Hà Nội', linhVuc: 'Đất đai', phanLoai: 'Thông tin chính', noiDungChiTiet: 'Người dân khiếu nại về phương án bồi thường chưa thoả đáng, giá đền bù thấp hơn giá thị trường thực tế.', taiLieuDinhKem: 'bao_cao_khao_sat.pdf', trangThaiXuLy: 'Đang xử lý', ngayTao: '2026-05-10', isManual: true },
        { id: 'TT02', tieuDe: 'Bất cập về thời hạn cấp phép thực phẩm chức năng nhập khẩu', nguonThongTin: 'Phản ánh kiến nghị', vanBanLienQuan: 'Luật An toàn thực phẩm', dieuKhoanLienQuan: 'Điều 14', diaBan: 'TP. Hồ Chí Minh', linhVuc: 'An toàn thực phẩm', phanLoai: 'Có giá trị', noiDungChiTiet: 'Doanh nghiệp phản ánh thủ tục công bố sản phẩm thực phẩm chức năng kéo dài quá thời gian quy định tại Nghị định 15/2018/NĐ-CP.', taiLieuDinhKem: 'phong_van_dn.docx', trangThaiXuLy: 'Chưa xử lý', ngayTao: '2026-05-15' },
        { id: 'TT03', tieuDe: 'Trùng lặp về thẩm quyền đăng ký tàu cá công suất nhỏ', nguonThongTin: 'Thanh tra, kiểm tra', vanBanLienQuan: 'Luật Thủy sản', dieuKhoanLienQuan: 'Điều 67', diaBan: 'Quảng Ninh', linhVuc: 'Thủy sản', phanLoai: 'Hỗ trợ', noiDungChiTiet: 'Biên bản kiểm tra ghi nhận sự chồng chéo thẩm quyền giữa Sở NN&PTNT và UBND cấp huyện trong việc đăng ký, đăng kiểm tàu cá dưới 12 mét.', taiLieuDinhKem: 'bien_ban_thanh_tra.pdf', trangThaiXuLy: 'Đã xử lý', ngayTao: '2026-05-18' },
        { id: 'TT04', tieuDe: 'Tỷ lệ hồ sơ bị trả lại tăng đột biến ở UBND Quận Cầu Giấy', nguonThongTin: 'Kết nối hệ thống nguồn', vanBanLienQuan: 'Luật Đất đai', dieuKhoanLienQuan: 'Khoản 2 Điều 188', diaBan: 'Hà Nội', linhVuc: 'Đất đai', phanLoai: 'Có giá trị', noiDungChiTiet: 'Cảnh báo từ Hệ thống TTHC Một cửa ghi nhận tỷ lệ hồ sơ đăng ký biến động đất đai bị trả lại bổ sung hồ sơ tăng 42% sau khi áp dụng đơn giá bồi thường mới.', taiLieuDinhKem: 'bao_cao_he_thong.xlsx', trangThaiXuLy: 'Đang xử lý', ngayTao: '2026-05-20' },
        { id: 'TT05', tieuDe: 'Khó khăn trong xác định hạn mức giao đất nông nghiệp cho hộ gia đình', nguonThongTin: 'Yêu cầu báo cáo', vanBanLienQuan: 'Luật Đất đai', dieuKhoanLienQuan: 'Điều 129', diaBan: 'Bắc Ninh', linhVuc: 'Đất đai', phanLoai: 'Ít giá trị', noiDungChiTiet: 'Báo cáo từ Sở Tài nguyên và Môi trường Bắc Ninh chỉ ra khó khăn trong việc áp dụng quy định hạn mức nhận chuyển quyền sử dụng đất nông nghiệp.', taiLieuDinhKem: 'bao_cao_attp_bn.pdf', trangThaiXuLy: 'Đã xử lý', ngayTao: '2026-05-22' }
    ],

    dotThuThapBaoCao: [
        {
            id: 'DTT01', tenDot: 'Thu thập thông tin thi hành Luật Đất đai 2024', ngayTao: '2026-05-01', bieuMau: 'Biểu mẫu rà soát khó khăn vướng mắc (E-Form)', danhSachDonVi: [
                { donVi: 'Sở Tài nguyên và Môi trường Hà Nội', trangThai: 'Đã gửi báo cáo' },
                { donVi: 'Sở Tài nguyên và Môi trường Bắc Ninh', trangThai: 'Đã gửi báo cáo' },
                { donVi: 'Sở Tài nguyên và Môi trường Đà Nẵng', trangThai: 'Chưa gửi' },
                { donVi: 'Sở Tài nguyên và Môi trường TP.HCM', trangThai: 'Quá hạn' }
            ]
        },
        {
            id: 'DTT02', tenDot: 'Khảo sát tình hình thi hành Luật An toàn thực phẩm', ngayTao: '2026-05-10', bieuMau: 'Phiếu khảo sát cơ sở sản xuất kinh doanh (PDF)', danhSachDonVi: [
                { donVi: 'Sở Y tế Hà Nội', trangThai: 'Chưa gửi' },
                { donVi: 'Sở Y tế TP.HCM', trangThai: 'Đã gửi báo cáo' },
                { donVi: 'Sở Công Thương Bắc Ninh', trangThai: 'Chưa gửi' }
            ]
        }
    ],

    phanAnhKienNghiNguon: [
        { id: 'PA01', tieuDe: 'Cấp sổ đỏ lần đầu quá phức tạp và mất nhiều thời gian', noiDung: 'Thủ tục hành chính yêu cầu quá nhiều loại giấy tờ xác minh nguồn gốc đất trước năm 1993, gây khó khăn cho người dân ở vùng nông thôn.', thoiGian: '2026-05-12', capXuLy: 'Địa phương', donViXuLy: 'UBND Tỉnh Bắc Ninh', trangThai: 'Đã phản hồi' },
        { id: 'PA02', tieuDe: 'Trùng lặp quy định về ghi nhãn phụ thực phẩm chức năng nhập khẩu', noiDung: 'Nghị định 15/2018/NĐ-CP and Nghị định 111/2021/NĐ-CP có quy định chưa thống nhất về nội dung bắt buộc ghi trên nhãn phụ.', thoiGian: '2026-05-18', capXuLy: 'Trung ương', donViXuLy: 'Cục An toàn thực phẩm - Bộ Y tế', trangThai: 'Đang xử lý' }
    ],

    tinBaoChiNguon: [
        { id: 'BC01', tieuDe: 'Hàng loạt hộ dân mòn mỏi chờ đền bù giải phóng mặt bằng dự án đường vành đai', kenhThongTin: 'Báo điện tử', tenBao: 'Báo Dân Trí', ngayDang: '2026-05-09', duongDan: 'https://dantri.com.vn/xa-hoi/den-bu-vanh-dai-2026.htm', tomTat: 'Dự án chậm tiến độ do giá đất đền bù tính theo bảng giá cũ thấp hơn nhiều so với giá đất thực tế chuyển nhượng.', vanBanLienQuan: 'Luật Đất đai', dieuKhoanLienQuan: 'Điều 79', diaBan: 'Hà Nội', linhVuc: 'Đất đai', fileDinhKem: 'tin_bao_chi_dantri.pdf' }
    ],

    heThongNguonKetNoi: [
        { id: 'KN01', heThongNguon: 'Hệ thống TTHC Một cửa', chiSoCanhBao: 'Tỷ lệ hồ sơ bị trả lại tăng đột biến (42%) tại chi nhánh Văn phòng đăng ký đất đai Quận Cầu Giấy', trangThaiCanhBao: 'Cảnh báo đỏ', vanBanLienQuan: 'Luật Đất đai' },
        { id: 'KN02', heThongNguon: 'Cổng Phản ánh kiến nghị Quốc gia', chiSoCanhBao: 'Phát sinh 15 phản ánh có cùng nội dung bất cập về thủ tục hải quan nhập khẩu thủy sản đông lạnh', trangThaiCanhBao: 'Cảnh báo vàng', vanBanLienQuan: 'Luật Thủy sản' },
        { id: 'KN03', heThongNguon: 'Cơ sở dữ liệu Khiếu nại tố cáo', chiSoCanhBao: 'Phát sinh nhiều khiếu nại liên quan đến phương án bồi thường tái định cư tại huyện Tiên Du', trangThaiCanhBao: 'Cảnh báo đỏ', vanBanLienQuan: 'Luật Đất đai' }
    ],

    hoatDongKiemTraKenh: [
        { id: 'KT01', doanKiemTra: 'Đoàn kiểm tra liên ngành năm 2026 của Bộ Tư pháp', bienBan: 'Biên bản làm việc ngày 12/04/2026', ketLuan: 'Kết luận số 12/KL-ĐKT về việc thực hiện Luật Đất đai tại Bắc Ninh', kienNghi: 'Kiến nghị sửa đổi đơn giá đất đền bù để sát với giá thị trường', trangThaiChuyen: 'Chưa đồng bộ' }
    ],
    // Danh sách chủ đề thu thập thông tin
    chuDeList: [
        { id: 'CD01', ten: 'Bồi thường giải phóng mặt bằng & Đất đai', moTa: 'Các nội dung vướng mắc về bồi thường, hỗ trợ tái định cư và thủ tục đất đai' },
        { id: 'CD02', ten: 'An toàn thực phẩm nhập khẩu', moTa: 'Các bất cập liên quan đến thời hạn cấp phép, kiểm tra ATTP đối với thực phẩm nhập khẩu' },
        { id: 'CD03', ten: 'Quản lý, đăng kiểm tàu cá', moTa: 'Các trùng lặp, chồng chéo về thẩm quyền đăng kiểm tàu cá công suất nhỏ' }
    ]
};
