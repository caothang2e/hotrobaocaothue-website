const laborProvinces = [
  'An Giang', 'Bắc Ninh', 'Cà Mau', 'Cần Thơ', 'Cao Bằng', 'Đà Nẵng',
  'Đắk Lắk', 'Điện Biên', 'Đồng Nai', 'Đồng Tháp', 'Gia Lai', 'Hà Nội',
  'Hà Tĩnh', 'Hải Phòng', 'Hồ Chí Minh', 'Huế', 'Hưng Yên', 'Khánh Hòa',
  'Lai Châu', 'Lạng Sơn', 'Lào Cai', 'Lâm Đồng', 'Nghệ An', 'Ninh Bình',
  'Phú Thọ', 'Quảng Ngãi', 'Quảng Ninh', 'Quảng Trị', 'Sơn La', 'Tây Ninh',
  'Thái Nguyên', 'Thanh Hóa', 'Tuyên Quang', 'Vĩnh Long'
];

// Địa chỉ liên hệ của Sở Nội vụ. Kênh nhận báo cáo theo kỳ nằm trong laborEntries.
const laborContacts = {
  'An Giang': [['09 Mạc Đĩnh Chi, phường Rạch Giá', '0297.386.6398']],
  'Bắc Ninh': [['Tầng 2–5, nhà A, Khu liên cơ quan tỉnh, Quảng trường 3/2, phường Bắc Giang', '0204.385.4350']],
  'Cà Mau': [['91–93 Lý Thường Kiệt, phường Tân Thành', '0290.383.1603']],
  'Cần Thơ': [['288 đường 30/4, phường Ninh Kiều', '0292.382.0715']],
  'Cao Bằng': [['Tầng 7–9, tòa B, trụ sở làm việc các sở, ban, ngành, khu đô thị mới, phường Thục Phán', '0206.385.2422']],
  'Đà Nẵng': [['Tầng 9, 10 và 19, Trung tâm Hành chính thành phố, 24 Trần Phú', '0236.382.1253']],
  'Đắk Lắk': [['23 Trường Chinh, phường Buôn Ma Thuột', '0262.855.5553']],
  'Điện Biên': [['Thôn Thanh Xuân, xã Thanh Nưa', '0215.383.0783']],
  'Đồng Nai': [['108 Hà Huy Giáp, phường Trấn Biên', '0251.384.6993']],
  'Đồng Tháp': [['375–379 Hùng Vương, phường Đạo Thạnh', '0273.387.3110']],
  'Gia Lai': [['180 Tăng Bạt Hổ, phường Quy Nhơn', '0256.382.2603']],
  'Hà Nội': [['18B Lê Thánh Tông, phường Cửa Nam', '024.3933.5176']],
  'Hà Tĩnh': [['187 Nguyễn Huy Tự, phường Thành Sen', '0239.385.6628']],
  'Hải Phòng': [['Tòa J-5 và tòa I-6, Trung tâm Chính trị – Hành chính, Khu đô thị Bắc sông Cấm, phường Thủy Nguyên', '080.31289']],
  'Hồ Chí Minh': [
    ['Trụ sở 1 · 159 Pasteur, phường Xuân Hòa', '028.3822.2409', '028.3829.1302'],
    ['Trụ sở 2 · Đường Lê Lợi, phường Bình Dương', '0274.382.8946'],
    ['Trụ sở 3 · 01 Phạm Văn Đồng, phường Bà Rịa', '0254.385.2151']
  ],
  'Huế': [['18 Nguyễn Sinh Sắc, phường Vỹ Dạ', '0234.384.8018']],
  'Hưng Yên': [
    ['Trụ sở chính · 06 Chùa Chuông, phường Phố Hiến', '0221.386.3434'],
    ['Cơ sở 2 · 08 Lê Lợi, phường Thái Bình'],
    ['Cơ sở 3 · 19 Lê Lợi, phường Thái Bình']
  ],
  'Khánh Hòa': [['05 Pasteur, Nha Trang', '0258.382.7095', '0258.381.2463']],
  'Lai Châu': [['Tầng 1–2, nhà D, Trung tâm Hành chính – Chính trị tỉnh, phường Tân Phong', '0213.379.8983']],
  'Lạng Sơn': [['04 Quang Trung, phường Lương Văn Tri', '0205.381.2110']],
  'Lào Cai': [['159 Đinh Tiên Hoàng, phường Yên Bái', '0216.385.2415']],
  'Lâm Đồng': [['Tầng 7, Trung tâm Hành chính tỉnh, 36 Trần Phú, phường Xuân Hương – Đà Lạt', '0263.382.2393']],
  'Nghệ An': [['30 Phan Đăng Lưu, phường Trường Vinh', '0238.384.3197']],
  'Ninh Bình': [['Số 02A Phạm Hồng Thái, phường Hoa Lư (theo Công văn 11492 ngày 25/11/2026)', '0229.387.1155']],
  'Phú Thọ': [['370 Nguyễn Tất Thành, phường Việt Trì', '0210.384.6594']],
  'Quảng Ngãi': [['255 Nguyễn Nghiêm, phường Cẩm Thành', '0255.382.2864']],
  'Quảng Ninh': [['Tầng 3, Trụ sở Liên cơ quan số 2, phường Hạ Long', '0203.383.5141']],
  'Quảng Trị': [['72 Ngô Quyền, phường Đồng Hới', '0232.382.2321']],
  'Sơn La': [['Tầng 4, tòa nhà 9 tầng, Khu trụ sở HĐND – UBND – UBMTTQVN tỉnh, phường Chiềng Cơi', '0212.375.2630']],
  'Tây Ninh': [['19 Trần Hưng Đạo, phường Long An', '0272.382.6353']],
  'Thái Nguyên': [['17 Đội Cấn, phường Phan Đình Phùng', '0208.385.6474']],
  'Thanh Hóa': [['44 Đại lộ Lê Lợi, phường Hạc Thành', '0237.375.3739']],
  'Tuyên Quang': [['Đường Lý Thánh Tông, phường Minh Xuân', '0207.382.2432']],
  'Vĩnh Long': [['42 Nguyễn Huệ, phường Long Châu', '0270.382.2233']]
};

// Hộp thư liên hệ của Sở, cần xác nhận trước khi gửi hồ sơ.
const laborEmails = {
  'An Giang': 'sonoivu@angiang.gov.vn',
  'Bắc Ninh': 'snv@bacninh.gov.vn',
  'Cà Mau': 'snv.bbt@camau.gov.vn',
  'Cần Thơ': 'sonv@cantho.gov.vn',
  'Cao Bằng': 'sonoivu@caobang.gov.vn',
  'Đà Nẵng': 'snv@danang.gov.vn',
  'Đắk Lắk': 'sonoivu@noivu.daklak.gov.vn',
  'Điện Biên': 'snv@dienbien.gov.vn',
  'Đồng Nai': 'sonoivu@dongnai.gov.vn',
  'Đồng Tháp': 'snv@dongthap.gov.vn',
  'Gia Lai': 'sonoivu@snv.gialai.gov.vn',
  'Hà Nội': 'vanthu_sonv@hanoi.gov.vn',
  'Hà Tĩnh': 'sonoivu@hatinh.gov.vn',
  'Hải Phòng': 'sonoivu@haiphong.gov.vn',
  'Hồ Chí Minh': 'snv@tphcm.gov.vn',
  'Huế': 'snv@hue.gov.vn',
  'Hưng Yên': 'sonv@hungyen.gov.vn',
  'Khánh Hòa': 'snv@khanhhoa.gov.vn',
  'Lai Châu': 'sonoivu@laichau.gov.vn',
  'Lạng Sơn': 'sonoivu@langson.gov.vn',
  'Lào Cai': 'contact-snv@laocai.gov.vn',
  'Lâm Đồng': 'snv@lamdong.gov.vn',
  'Nghệ An': 'nv@nghean.gov.vn',
  'Ninh Bình': 'snv@ninhbinh.gov.vn',
  'Phú Thọ': 'sonv@phutho.gov.vn',
  'Quảng Ngãi': 'snv@quangngai.gov.vn',
  'Quảng Ninh': 'snv@quangninh.gov.vn',
  'Quảng Trị': 'snv@quangtri.gov.vn',
  'Sơn La': 'snv@sonla.gov.vn',
  'Tây Ninh': 'snv@tayninh.gov.vn',
  'Thái Nguyên': 'sonoivu@thainguyen.gov.vn',
  'Thanh Hóa': 'snv@thanhhoa.gov.vn',
  'Tuyên Quang': 'noivu@tuyenquang.gov.vn',
  'Vĩnh Long': 'snoivu@vinhlong.gov.vn'
};

const laborCities = ['Cần Thơ', 'Đà Nẵng', 'Đồng Nai', 'Hà Nội', 'Hải Phòng', 'Hồ Chí Minh', 'Huế'];

const laborEntries = {
  "Quảng Ninh": [
  {
    "name": "Sở Nội vụ Quảng Ninh · Công văn 6504/SNV-CSLĐ",
    "deadline": "Báo cáo hằng năm: trước ngày 05/12; chưa xác minh được thông báo gia hạn năm 2026.",
    "skipPaperInstruction": true,
    "note": "Công văn 6504/SNV-CSLĐ ngày 30/11/2026: áp dụng cơ quan, tổ chức, doanh nghiệp, hợp tác xã, hộ gia đình, cá nhân sử dụng lao động có trụ sở, địa điểm hoạt động ngoài khu công nghiệp. Nếu nộp theo kênh Sở, thực hiện đồng thời: gửi bản điện tử Mẫu 01/PLI có dấu đến csld.qni@gmail.com, lưu bản gốc tại đơn vị; và kê khai Google Form. Đã đọc đủ PDF 2 trang có số/ngày, chữ ký, con dấu được Thư Viện Pháp Luật đăng lại. Link forms.gle/8nvHVPNZDV7zmYhU8 trong công văn dẫn đúng biểu mẫu dài người dùng cung cấp; biểu mẫu mở được, có lựa chọn 6 tháng đầu năm/Cả năm và ngày chốt số liệu. Chưa gửi thử. Chưa tìm được bản công bố trực tiếp trên cổng Sở; giữ nguyên tên cơ quan theo tài liệu đăng lại, không coi việc mở được biểu mẫu là xác nhận đã tiếp nhận hồ sơ. Hỗ trợ: ông Lê Mạnh Hùng, Phòng Chính sách lao động, 090.8728.688.",
    "links": [
      [
        "Mở biểu mẫu Quảng Ninh theo Công văn 6504",
        "https://forms.gle/8nvHVPNZDV7zmYhU8",
        "submit"
      ],
      [
        "Công văn 6504/SNV-CSLĐ ngày 30/11/2026 (PDF 2 trang, bản đăng lại)",
        "assets/bao-cao-lao-dong-2026/quang-ninh-6504.pdf"
      ],
      [
        "Email gửi bản điện tử có dấu theo công văn",
        "mailto:csld.qni@gmail.com"
      ],
      [
        "Nguồn bản công văn Quảng Ninh (PDF đăng lại)",
        "https://cdn.thuvienphapluat.vn/uploads/tvpldatanew/hoi-dap-phap-luat/leminhthy/2026-12-04/CV-6504-SNV.pdf"
      ]
    ]
  }
],
  "Hưng Yên": [
  {
    "name": "Ban Quản lý các KCN tỉnh Hưng Yên · Hướng dẫn định kỳ cho doanh nghiệp KCN",
    "deadline": "Trang hướng dẫn định kỳ ghi báo cáo cả năm trước 25/11 hằng năm; mốc năm 2026 đã qua. Chưa xác minh được thông báo gia hạn riêng.",
    "skipPaperInstruction": true,
    "note": "Mục 2 – Quản lý nhà nước về lao động trên cổng Ban Quản lý hướng dẫn báo cáo thay đổi lao động 6 tháng và cuối năm theo Mẫu 01/PLI, áp dụng doanh nghiệp trong các KCN tỉnh. Đây là hướng dẫn định kỳ, không phải công văn riêng ban hành cuối năm 2026; không áp dụng cho doanh nghiệp ngoài KCN. Khi không báo cáo được qua cổng, trang cho phép gửi bản giấy nhưng chưa nêu riêng bộ phận, địa chỉ nhận hồ sơ này; liên hệ Ban xác nhận trước khi gửi. Danh bạ trên cổng: 613 Nguyễn Văn Linh, phường Mỹ Hào; 0221.3942.862; bqlkcn@hungyen.gov.vn (email liên hệ, chưa được chỉ định nhận báo cáo). Tệp DOCX được trang dẫn đúng Mẫu 01/PLI, đường dẫn lưu từ 2021: mẫu dùng chung, không có sẵn kỳ năm 2026. Không nhầm hạn 20/12 của báo cáo cho thuê lại lao động hoặc hạn báo cáo đầu tư với hạn báo cáo này.",
    "links": [
      [
        "Hướng dẫn định kỳ trên cổng Ban Quản lý KCN Hưng Yên",
        "https://banqlkcn.hungyen.gov.vn/bao-cao-thong-ke-dinh-ky-c2597.html"
      ],
      [
        "Tải Mẫu 01/PLI do Ban dẫn (Word, mẫu dùng chung)",
        "https://banqlkcn.hungyen.gov.vn/portal/VanBan/2021-06/7f276ed056259f8dM%E1%BA%ABu%20s%E1%BB%91%2001.docx"
      ]
    ]
  }
],
  "Thái Nguyên": [
  {
    "name": "Sở Nội vụ tỉnh Thái Nguyên",
    "deadline": "Trước ngày 05/12/2026",
    "skipPaperInstruction": true,
    "note": "Công văn 10062/SNV-LĐVL ngày 17/11/2026: sử dụng Mẫu 01/PLI. Trường hợp nộp bản giấy, gửi đến Sở Nội vụ tại số 17 đường Đội Cấn, phường Phan Đình Phùng; đồng thời nhập số liệu qua biểu mẫu được công văn dẫn, đính kèm PDF đã ký số hoặc bản scan có ký tên, đóng dấu và file Excel (.xls, .xlsx). Thông báo cho cơ quan BHXH nơi đặt trụ sở, chi nhánh, văn phòng đại diện. Đơn vị trong KCN còn phải gửi Ban Quản lý KCN theo mục 2. Sở ghi không tiếp nhận sau hạn. Đã đối chiếu số/ngày, chữ ký, con dấu và link trong PDF 3 trang được Thư Viện Pháp Luật đăng lại. Rà ngày 05/12/2026: link rút gọn trong công văn dẫn đúng link dài người dùng cung cấp; hiện đọc được biểu mẫu công khai có tiêu đề báo cáo năm 2026 và các chỉ tiêu lao động. Không gửi thử. Công văn không chỉ định email tiếp nhận báo cáo.",
    "links": [
      [
        "Xem Công văn 10062/SNV-LĐVL ngày 17/11/2026 (PDF)",
        "assets/bao-cao-lao-dong-2026/thai-nguyen-10062.pdf"
      ],
      [
        "Mở biểu mẫu theo công văn (cần đăng nhập/quyền truy cập)",
        "https://forms.gle/xNtbbFq4KZvs1EHb7",
        "submit"
      ],
      [
        "Nguồn bản công văn Thái Nguyên (PDF đăng lại)",
        "https://cdn.thuvienphapluat.vn/uploads/tvpldatanew/phap-luat-doanh-nghiep/ngothituyetnhi/2026-11-28/Cong-van-10062.pdf"
      ]
    ]
  }
],
  "Phú Thọ": [
  {
    "name": "Sở Nội vụ tỉnh Phú Thọ · Hướng dẫn định kỳ",
    "deadline": "Báo cáo cả năm: trước ngày 05/12/2026 theo hướng dẫn định kỳ",
    "skipPaperInstruction": true,
    "note": "Công văn 5023/SNV-LĐVL ngày 10/06/2026 hướng dẫn cả báo cáo 6 tháng đầu năm và báo cáo cả năm theo Mẫu 01/PLI. Khi nộp bản giấy, gửi trực tiếp đến Sở Nội vụ, số 370 đường Nguyễn Tất Thành, phường Việt Trì, tỉnh Phú Thọ. Doanh nghiệp trong KCN gửi báo cáo về Ban Quản lý các KCN tỉnh theo mục 3. Văn bản nhắc đồng thời thông báo đến cơ quan BHXH. Đã đối chiếu số/ngày, địa chỉ, phạm vi và hạn cả năm trong PDF 2 trang có chữ ký, con dấu được Thư Viện Pháp Luật đăng lại. Đây là văn bản ban hành tháng 6 có hướng dẫn báo cáo năm, không phải công văn mới tháng 11. Chưa có biểu mẫu nộp trực tuyến riêng hoặc email tiếp nhận được chỉ định trong tài liệu này.",
    "links": [
      [
        "Xem Công văn 5023/SNV-LĐVL ngày 10/06/2026 (PDF)",
        "assets/bao-cao-lao-dong-2026/phu-tho-5023.pdf"
      ],
      [
        "Nguồn bản công văn Phú Thọ (PDF đăng lại)",
        "https://cdn.thuvienphapluat.vn/uploads/tvpldatanew/hoi-dap-phap-luat/tathanhthao/2026-11-30/Huong-dan-nop-bao-cao-tinh-hinh-su-dung-lao-dong.pdf"
      ]
    ]
  }
],

  'Cần Thơ': [{
    name: 'Sở Nội vụ TP. Cần Thơ',
    deadline: 'Báo cáo năm: trước ngày 05/12/2026',
    skipPaperInstruction: true,
    note: 'Công văn 2341/SNV-LĐVL về triển khai định kỳ báo cáo tình hình thay đổi về lao động ban hành tháng 4/2026, quy định cả đợt 6 tháng và hằng năm. Theo mục 2.2, nếu không báo cáo được qua cổng, gửi bản giấy Mẫu 01/PLI về Sở Nội vụ, qua Phòng Lao động – Việc làm, số 288 đường 30/4, phường Ninh Kiều; hoặc báo cáo qua Google Form được công văn dẫn. Biểu mẫu công khai có tiêu đề báo cáo sử dụng lao động năm 2026; trang đầu yêu cầu email, tên, địa chỉ đơn vị và chọn trong/ngoài khu công nghiệp. Đã đối chiếu đúng đường dẫn trong PDF; chưa kiểm tra các bước sau trang đầu và không gửi thử. Đơn vị đồng thời thông báo cơ quan BHXH; doanh nghiệp trong KCX, KCN gửi thêm một bản cho Ban Quản lý để theo dõi. Đây là hướng dẫn định kỳ có áp dụng báo cáo năm, không phải công văn mới ban hành tháng 11.',
    links: [
      ['Mở bảng khai trực tuyến Cần Thơ', 'https://docs.google.com/forms/d/e/1FAIpQLScL15mpftBZECqlZbCa2hEslJUqu0O1OEYX0iQUnTJARjuEYg/viewform', 'submit'],
      ['Xem Công văn 2341/SNV-LĐVL và mã QR (PDF)', 'https://cdn.thuvienphapluat.vn/uploads/khoinghiep/2026/11/23/CV-2341.pdf'],
      ['Nguồn đăng lại công văn Cần Thơ', 'https://thuvienphapluat.vn/lao-dong-tien-luong/cong-van-2341snv-ldvl-bao-cao-tinh-hinh-su-dung-lao-dong-nam-2026-tai-tp-can-tho-cu-the-ra-sao-69041.html']
    ]
  }],
  'Ninh Bình': [{
  "name": "Sở Nội vụ tỉnh Ninh Bình · Công văn 11492/SNV-VL ngày 25/11/2026",
  "deadline": "Báo cáo sử dụng lao động: trước ngày 05/12/2026",
  "skipPaperInstruction": true,
  "note": "Công văn 11492/SNV-VL ngày 25/11/2026, áp dụng các doanh nghiệp, tổ chức, cơ sở sản xuất kinh doanh trên địa bàn tỉnh. Khi không thể nộp qua cổng, gửi bản giấy Mẫu 01/PLI đến Sở Nội vụ (Phòng Việc làm), số 02A Phạm Hồng Thái, phường Hoa Lư, đồng thời gửi file mềm đến pvlninhbinh2026@gmail.com và thông báo cơ quan BHXH nơi đặt trụ sở, chi nhánh, văn phòng đại diện. Doanh nghiệp trong KCN còn phải báo cáo Ban Quản lý KKT và các KCN. Đã đối chiếu PDF 2 trang có chữ ký, con dấu được Thư Viện Pháp Luật đăng lại; chưa tìm thấy đường dẫn công bố trực tiếp của công văn này trên cổng Sở. Công văn không kèm Mẫu 01/PLI trong file tải được và không chỉ định link nộp riêng của tỉnh. Mốc trước 10/01/2027 ở mục 2 chỉ dành cho báo cáo ATVSLĐ và tai nạn lao động, không áp dụng báo cáo sử dụng lao động.",
  "links": [
    [
      "Công văn 11492/SNV-VL ngày 25/11/2026 (PDF 2 trang)",
      "assets/bao-cao-lao-dong-2026/ninh-binh-11492.pdf"
    ],
    [
      "Email gửi file mềm theo Công văn 11492",
      "mailto:pvlninhbinh2026@gmail.com"
    ],
    [
      "Nguồn bản công văn Ninh Bình (PDF đăng lại)",
      "https://cdn.thuvienphapluat.vn/uploads/tvpldatanew/hoi-dap-phap-luat/macduyvan/2026-11-30/cv-11492.pdf"
    ]
  ]
}, {
    name: 'Ban Quản lý KKT và các KCN Ninh Bình · Hướng dẫn định kỳ tháng 6',
    deadline: 'Báo cáo năm: trước ngày 05/12/2026',
    skipPaperInstruction: true,
    note: 'Tham khảo hướng dẫn định kỳ cho doanh nghiệp KKT, KCN; báo cáo năm 2026 cần đối chiếu thêm Công văn 11492 ngày 25/11/2026 của Sở Nội vụ ở mục trên. Hướng dẫn doanh nghiệp nộp báo cáo định kỳ đăng ngày 15/6/2026, trang 3, mục II.1: từ 01/7/2026 áp dụng nộp báo cáo tình hình thay đổi lao động theo Mẫu 01/PLI trên Nền tảng hợp đồng lao động điện tử của Bộ Nội vụ. Mở nền tảng → chọn Bắt đầu sử dụng → đăng nhập tài khoản người sử dụng lao động. Đây là nền tảng dùng chung, không phải Google Form riêng của tỉnh. Hướng dẫn của Ban Quản lý dành cho doanh nghiệp thuộc phạm vi quản lý KKT, KCN; đồng thời gửi bản giấy hoặc file điện tử về Ban Quản lý qua pdnld.bqlktcn@ninhbinh.gov.vn để theo dõi. Tài liệu là hướng dẫn định kỳ, không phải công văn riêng ban hành cuối năm. Đã kiểm tra trang công khai và màn hình đăng nhập; chức năng báo cáo bên trong yêu cầu tài khoản.',
    links: [
      ['Mở nền tảng nộp báo cáo (cần đăng nhập)', 'https://hopdonglaodong.moha.gov.vn/landing-page', 'submit'],
      ['Hướng dẫn nộp báo cáo định kỳ Ninh Bình (PDF, xem trang 3)', 'https://iza.ninhbinh.gov.vn/public/files/Pho%20truong%20Ban%20trinh%20the%20manh/2026/PHTGS%20Hu%E1%BB%9Bng%20d%E1%BA%ABn%20DN%20n%E1%BB%99p%20bao%20cao%20d%E1%BB%8Bnh%20ky.pdf'],
      ['Trang công bố hướng dẫn của Ban Quản lý', 'https://iza.ninhbinh.gov.vn/van-ban/chitietvb-294.html'],
      ['Email gửi bổ sung cho Ban Quản lý KKT, KCN', 'mailto:pdnld.bqlktcn@ninhbinh.gov.vn']
    ]
  }],
"Đồng Tháp": [
  {
    "name": "Sở Nội vụ tỉnh Đồng Tháp",
    "deadline": "Trước ngày 05/12/2026",
    "skipPaperInstruction": true,
    "note": "Thông báo trên cổng Sở Nội vụ đăng ngày 19/11/2026: báo cáo sử dụng lao động theo Mẫu 01/PLI. Trường hợp không gửi được qua cổng, có thể chọn gửi văn bản giấy đến Sở Nội vụ, số 375–379 Hùng Vương, phường Đạo Thạnh, hoặc gửi email laodongvieclamdongthap@gmail.com. Tệp gửi email phải có ký, đóng dấu hoặc chữ ký số. Đây là kênh email nhận báo cáo; nút Excel bên dưới chỉ tải mẫu, không phải link nộp trực tuyến.",
    "links": [
      [
        "Email nhận báo cáo lao động Đồng Tháp",
        "mailto:laodongvieclamdongthap@gmail.com"
      ],
      [
        "Tải Mẫu 01/PLI (Excel) của Sở Nội vụ",
        "https://snv.dongthap.gov.vn/documents/d/snvdt/mau-bao-cao-su-dung-lao-dong-01-pli-xlsx"
      ],
      [
        "Thông báo ngày 19/11/2026 trên cổng Sở Nội vụ",
        "https://snv.dongthap.gov.vn/web/snvdt/tin-tuc/chi-tiet?id=12157002"
      ]
    ]
  }
],
"Lào Cai": [
  {
    "name": "Sở Nội vụ tỉnh Lào Cai",
    "deadline": "Trước ngày 05/12/2026",
    "skipPaperInstruction": true,
    "note": "Công văn 4730/SNV-LĐVL ngày 15/11/2026: lập Mẫu 01/PLI, số liệu lao động tại thời điểm 15/11/2026. Gửi bản giấy qua bưu chính hoặc nộp trực tiếp tại Văn thư Sở Nội vụ, số 159 Đinh Tiên Hoàng, phường Yên Bái; đồng thời gửi file Excel đến tranthikimngan@laocai.gov.vn, đặt tên tendoanhnghiep.xls hoặc tendoanhnghiep.xlsx. Không dùng hộp thư danh bạ cũ thay cho email tiếp nhận này. Hỗ trợ: Trần Thị Kim Ngân, 0985.256.650. Đã đối chiếu nội dung file công văn trên cổng Sở Nội vụ.",
    "links": [
      [
        "Xem công văn 4730/SNV-LĐVL (PDF gốc)",
        "https://storage-vnportal.vnpt.vn/lci-ubnd-responsive/2324/Lao%20%C4%91%E1%BB%99ng%20vi%E1%BB%87c%20l%C3%A0m/Nam%202026/0CvguiDNycbaocaodinhkyvelaodongdakysovanthuky_rZgmhNK7Rw8.pdf"
      ],
      [
        "Email gửi file Excel theo công văn",
        "mailto:tranthikimngan@laocai.gov.vn"
      ],
      [
        "Công văn trên cổng Sở Nội vụ Lào Cai",
        "https://snv.laocai.gov.vn/linh-vuc-lao-dong-viec-lam/bao-cao-dinh-ky-trong-linh-vuc-lao-dong-1629236"
      ]
    ]
  }
],

"Khánh Hòa": [
  {
    "name": "Sở Nội vụ tỉnh Khánh Hòa",
    "deadline": "Trước ngày 05/12/2026",
    "skipPaperInstruction": true,
    "note": "Công văn 11059/SNV-LĐVL ngày 17/11/2026: lập Mẫu 01/PLI, nhập thông tin chung trên Google Form và đính kèm bản scan PDF có ký tên, đóng dấu đỏ. Link đã đối chiếu với bản công văn được LuatVietnam đăng lại; Google yêu cầu đăng nhập nên chưa đọc được câu hỏi bên trong. Hỗ trợ Phòng Lao động, Việc làm: 0258.3822493.",
    "links": [
      ["Xem công văn 11059/SNV-LĐVL (PDF)", "https://mcdn.thuvienphapluat.vn/uploads/Hoidapphapluat/2026/LNMT/Thang_11/261119/CV-11059-2026.pdf"],
      [
        "Mở biểu mẫu Khánh Hòa (cần đăng nhập Google)",
        "https://forms.gle/BoT8kGDERWWWFFic8",
        "submit"
      ],
      [
        "Xem công văn 11059 và mẫu kèm theo (bản đăng lại)",
        "https://luatvietnam.vn/lao-dong/cong-van-11059-snv-ldvl-khanh-hoa-2026-huong-dan-bao-cao-tinh-hinh-su-dung-lao-dong-456994-d2.html"
      ]
    ]
  }
],
"Đắk Lắk": [
  {
    "name": "Sở Nội vụ tỉnh Đắk Lắk",
    "deadline": "Công văn ghi trước 06/12/2026; nên hoàn thành trước 05/12/2026 theo hạn chung",
    "skipPaperInstruction": true,
    "note": "Công văn 7864/SNV-LĐVL ngày 18/11/2026 yêu cầu báo cáo theo Mẫu 01/PLI và đồng thời nhập số liệu qua Google Form. Mốc trước 06/12 trong công văn khác hạn chung trước 05/12; liên hệ Nguyễn Thị Bích Trâm, Phòng Lao động việc làm: 0909.128312 để xác nhận. Link đối chiếu theo nội dung công văn được LuatVietnam đăng lại; Google yêu cầu đăng nhập nên chưa đọc được câu hỏi bên trong.",
    "links": [
      ["Xem công văn 7864/SNV-LĐVL (PDF)", "https://mcdn.thuvienphapluat.vn/uploads/Hoidapphapluat/2026/MDV/19-11/CV-7864.pdf"],
      [
        "Mở biểu mẫu Đắk Lắk (cần đăng nhập Google)",
        "https://forms.gle/6jvEbqKQ447NdQ82A",
        "submit"
      ],
      [
        "Xem công văn 7864 (bản đăng lại; tải PDF cần đăng nhập)",
        "https://luatvietnam.vn/lao-dong/cong-van-7864-snv-ldvl-dak-lak-2026-bao-cao-dinh-ky-tinh-hinh-su-dung-lao-dong-457023-d2.html"
      ]
    ]
  }
],
"Hải Phòng": [
  {
    "name": "Ban Quản lý Khu kinh tế Hải Phòng · Chỉ doanh nghiệp trong KCN, KKT",
    "deadline": "Báo cáo sử dụng lao động: trước ngày 05/12/2026",
    "skipPaperInstruction": true,
    "note": "Công văn 7507/BQL-QLLĐ ngày 12/11/2026: dùng Phụ lục 1 cho lao động Việt Nam và Phụ lục 2 cho lao động nước ngoài. Chọn nộp qua hệ thống eHEZA đã được cấp tài khoản hoặc email Phòng Quản lý Lao động: quanlylaodong.kkthaiphong@gmail.com. Thư mục Drive bên dưới là nơi tải mẫu, không phải nơi nộp báo cáo. Hướng dẫn này áp dụng cho doanh nghiệp trong khu công nghiệp, khu kinh tế; không áp dụng thay cho hướng dẫn Sở Nội vụ đối với đơn vị ngoài khu.",
    "links": [
      ["Xem công văn 7507 và danh sách chuyên viên hỗ trợ (PDF, không cần đăng nhập)", "https://mcdn.thuvienphapluat.vn/uploads/khoinghiep/2026/11/19/HAI-PHONG.pdf"],
      [
        "Tải biểu mẫu kèm công văn (Google Drive)",
        "https://drive.google.com/drive/folders/1NqD--bCnAC8XWKrRJLEoYWxGKeAz9VxC?usp=sharing"
      ],
      [
        "Email nhận báo cáo của Ban Quản lý",
        "mailto:quanlylaodong.kkthaiphong@gmail.com"
      ],
      [
        "Xem công văn 7507 và danh sách hỗ trợ (bản đăng lại; tải PDF cần đăng nhập)",
        "https://luatvietnam.vn/lao-dong/cong-van-7507-bql-qlld-hai-phong-2026-bao-cao-tinh-hinh-lao-dong-tien-luong-no-luong-457040-d2.html"
      ]
    ]
  }
],
"Lạng Sơn": [
  {
    "name": "Sở Nội vụ tỉnh Lạng Sơn",
    "deadline": "Trước ngày 05/12/2026",
    "skipPaperInstruction": true,
    "note": "Công văn 4093/SNV-LĐVL ngày 11/11/2026, mục 3.1: lập báo cáo theo Phụ lục 03, gửi PDF có ký xác nhận và đóng dấu đến vlatld.solaodonglangson@gmail.com; đồng thời cập nhật số liệu trên bảng khai trực tuyến. Bảng có cả phần lao động, tiền lương, tiền thưởng và quan hệ lao động năm 2026; đây là bảng được công văn chỉ định. Hỗ trợ tổng hợp lao động: Đinh Thị Lan Hương, 0394.806.906.",
    "links": [
      ["Xem công văn 4093/SNV-LĐVL (PDF gốc)", "https://sonv.langson.gov.vn/upload/105373/20261119/Vv_de_nghi_bao_cao_tinh_hinh_su_dung_lao_dong__tien_luong__tien_thuong__quan_he_lao_dong__an_toan__ve_sinh_lao_dong__tai_nan_lao_dong__su_dung_nguoi_lao_dong_nuoc_ngoai_nam_2026_46413.pdf"],
      [
        "Mở bảng khai trực tuyến Lạng Sơn",
        "https://docs.google.com/spreadsheets/d/1rCIrJzePF_r43AOXFRAgMpbDJ0q3G1st/edit?gid=432615136#gid=432615136",
        "submit"
      ],
      [
        "Email nhận PDF báo cáo",
        "mailto:vlatld.solaodonglangson@gmail.com"
      ],
      [
        "Tải Phụ lục 03 báo cáo sử dụng lao động",
        "https://sonv.langson.gov.vn/upload/105373/20261119/Phu_luc_03__Bao_cao_tinh_hinh_su_dung_lao_dong_c205f.doc"
      ],
      [
        "Công văn 4093/SNV-LĐVL và các phụ lục trên cổng Sở Nội vụ",
        "https://sonv.langson.gov.vn/thong-bao/v-v-de-nghi-bao-cao-dinh-ky-tinh-hinh-su-dung-lao-dong-tien-luong-tien-thuong-quan-he-lao-dong-an-toan-ve-sinh-lao-dong-.html"
      ]
    ]
  }
],

  'Đà Nẵng': [
    {
      name: 'Sở Nội vụ TP. Đà Nẵng',
      deadline: 'Trước ngày 05/12/2026',
      note: 'Công văn 11017/SNV-LĐVL ngày 19/11/2026: lập Mẫu 01/PLI, chốt số liệu đến 15/11/2026 theo mẫu kèm công văn. Khi gửi qua Google Form, kê khai thông tin chung, đính kèm PDF đã ký tên, đóng dấu và bản Excel (.xlsx hoặc .xls). Biểu mẫu yêu cầu đăng nhập Google; chưa kiểm tra được câu hỏi bên trong. Sở không tiếp nhận báo cáo sau thời hạn. Hỗ trợ Phòng Lao động, việc làm: tầng 19 Trung tâm Hành chính, 24 Trần Phú; điện thoại 0236.382.2124.',
      links: [
        ['Xem công văn 11017/SNV-LĐVL và Mẫu 01/PLI (PDF)', 'https://mcdn.thuvienphapluat.vn/uploads/Hoidapphapluat/2026/TTTT/261120/CV-11017-snv-ldvl.pdf'],
        ['Mở biểu mẫu Đà Nẵng (cần đăng nhập Google)', 'https://forms.gle/pQiv6myidcR9L3hDA', 'submit'],
        ['Hướng dẫn và nguồn công văn 11017 (Thư Viện Pháp Luật)', 'https://thuvienphapluat.vn/phap-luat-doanh-nghiep/bai-viet/link-bao-cao-tinh-hinh-su-dung-lao-dong-nam-2026-tai-da-nang-theo-cong-van-11017-snv-ldvl-24557.html']
      ]
    }
  ],
  'Hà Nội': [
    {
      name: 'Kênh chuyên trách Hà Nội · hces.vn · đăng ký/đăng nhập theo hệ thống',
      deadline: 'Kỳ báo cáo 6 tháng cuối năm 2026 · Đến hết ngày 05/12/2026 theo Công văn 8865/SNV-VLATLĐ',
      note: 'Rà soát ngày 02/12/2026: hces.vn hiện có luồng Đăng nhập/Đăng ký bằng mã số thuế và email, không dùng mật khẩu; thực hiện các bước xác minh hệ thống hiển thị, có thể yêu cầu email và số điện thoại đơn vị đã khai. Hướng dẫn cũ “không phải đăng ký tài khoản” không còn phù hợp với phiên bản hiện hành. Truy cập hces.vn → nhập MST → đăng ký hoặc đăng nhập theo màn hình → kiểm tra thông tin đơn vị, chọn đúng Doanh nghiệp/Tổ chức/Hợp tác xã → chọn đúng báo cáo tình hình sử dụng lao động và kỳ 6 tháng cuối năm 2026 → điền thông tin, tải báo cáo đã ký số hoặc scan có ký, đóng dấu theo yêu cầu → nộp và lưu thông báo/email xác nhận. Hệ thống có nhiều loại báo cáo; không chọn nhầm báo cáo lần đầu, biến động hằng tháng hay ATVSLĐ. Đã kiểm tra nội dung công khai của phiên bản hiện hành; chưa đăng nhập, chưa kiểm tra các bước bên trong và không gửi thử. Nếu cần hỗ trợ, liên hệ Fanpage Cổng thông tin việc làm Hà Nội bên dưới.',
      links: [
        ['Mở kênh Hà Nội (đăng ký/đăng nhập theo hệ thống)', 'https://hces.vn/', 'submit'],
        ['Kênh hces.vn và hướng dẫn cập nhật ngày 02/12 (Thư Viện Pháp Luật)', 'https://thuvienphapluat.vn/phap-luat/ho-tro-phap-luat/hces-vn-duong-link-nop-bao-cao-tinh-hinh-su-dung-lao-dong-6-thang-cuoi-nam-2026-tai-ha-noi-ra-sao-305095.html'],
        ['Hướng dẫn thao tác trên hces.vn (Thư Viện Pháp Luật)', 'https://thuvienphapluat.vn/phap-luat/ho-tro-phap-luat/huong-dan-nop-bao-cao-tinh-hinh-su-dung-lao-dong-ha-noi-tren-httpshcesvn-6-thang-cuoi-nam-2026-the-303363.html'],
        ['Fanpage hỗ trợ Cổng thông tin việc làm Hà Nội', 'https://www.facebook.com/profile.php?id=61584342332490']
      ]
    },
    {
      name: 'Sở Nội vụ TP. Hà Nội · Kênh cần đăng nhập',
      deadline: 'Đến hết ngày 05/12/2026 theo Công văn 8865/SNV-VLATLĐ',
      note: 'Dùng Mẫu 01/PLI, tổng hợp số liệu đến thời điểm báo cáo. Đăng nhập Cổng thông tin việc làm TP. Hà Nội và tải PDF ký số hoặc bản scan đã ký, đóng dấu nếu có. Sau khi bấm Lưu, chụp màn hình xác nhận. Trạng thái nộp thành công trên cổng này xác nhận đơn vị đã hoàn tất việc nộp cho Sở Nội vụ Hà Nội và được miễn gửi thêm bản giấy. Có thể sửa và lưu lại trước khi hết hạn, hệ thống ghi nhận bản cuối cùng. Đơn vị đã nộp qua Cổng Dịch vụ công Quốc gia được đề nghị cập nhật dữ liệu lên Cổng thông tin việc làm Hà Nội. Nếu đã liên hệ hỗ trợ kỹ thuật mà vẫn không nộp được do lỗi hệ thống, gửi bản giấy qua bưu chính về Phòng Việc làm và An toàn lao động, Sở Nội vụ Hà Nội, số 62 Trần Quốc Toản, phường Cửa Nam. Hạn bản giấy tính theo dấu bưu điện nơi gửi.',
      links: [
        ['Cổng thông tin việc làm TP. Hà Nội (cần đăng nhập)', 'https://congvieclam.hanoi.gov.vn/', 'submit'],
        ['Hướng dẫn thao tác của Hà Nội', 'https://docs.google.com/document/d/1GmMvOIneTiB2Hl8FZyQpDfIiW-GstEjzxYXGhMuEOtg/edit'],
        ['Nhóm Zalo hỗ trợ của Hỗ Trợ Báo Cáo Thuế', 'https://zalo.me/g/okalvetw1do7qclfml84'],
        ['Công văn 8865/SNV-VLATLĐ ngày 17/11/2026', 'https://cdn.thuvienphapluat.vn/phap-luat/2022-2/TTKP/CV-8865.pdf']
      ]
    }
  ],
  'Hồ Chí Minh': [
    {
      name: 'Sở Nội vụ TP. Hồ Chí Minh',
      deadline: 'Trước ngày 05/12/2026',
      note: 'Chốt số liệu đến 15/11/2026 theo Mẫu 01/PLI đính kèm Công văn 28771. Khi dùng Google Form của Sở Nội vụ, kê khai thông tin chung, đính kèm bản scan PDF đã ký tên, đóng dấu và bản Excel (.xls hoặc .xlsx). Google Form yêu cầu đăng nhập.',
      links: [
        ['Nộp qua Google Form của Sở Nội vụ', 'https://forms.gle/hwY2iJwc3PQ984Ns9', 'submit'],
        ['Công văn 28771/SNV-VLATLĐ', 'https://cdn.thuvienphapluat.vn/uploads/mst/images/MinhThu/12-11-2026/28771.pdf']
      ]
    }
  ],
  'Tây Ninh': [
    {
      name: 'Sở Nội vụ tỉnh Tây Ninh',
      deadline: 'Trước ngày 05/12/2026',
      note: 'Chốt số liệu đến 15/11/2026. Kê khai qua biểu mẫu của Sở, đính kèm PDF Mẫu 01/PLI đã ký, đóng dấu. Sở khuyến khích gửi kèm Excel và đặt tên tệp theo dạng Tên đơn vị_MST_BC lao dong nam 2026. Google Form yêu cầu đăng nhập.',
      links: [
        ['Nộp qua Google Form của Sở Nội vụ', 'https://byvn.net/eL3s', 'submit'],
        ['Công văn 12090/SNV-LĐVL và Mẫu 01/PLI', 'https://cdn.thuvienphapluat.vn/uploads/mst/images/HaiYen/t11-2026/CV-12090-SNV-LDVL.pdf']
      ]
    }
  ],
  'Đồng Nai': [
    {
      name: 'Sở Nội vụ TP. Đồng Nai',
      deadline: 'Trước ngày 05/12/2026',
      note: 'Khai theo hướng dẫn tại Công văn 9881/SNV-LĐ. Kỳ số liệu từ 01/12/2025 đến 30/11/2026. Biểu mẫu có phần tình hình sử dụng lao động, tiền lương năm 2026 và dự kiến tuyển dụng năm 2027. Đã đối chiếu link biểu mẫu với bản scan công văn: link rút gọn 9W2GRfNR59Q8DLA6A dẫn tới cùng biểu mẫu bên dưới. Doanh nghiệp ngoài khu công nghiệp thực hiện hướng dẫn này; doanh nghiệp trong khu công nghiệp thực hiện theo văn bản của Ban Quản lý các KCN, KKT. Hỗ trợ theo công văn: 0251.3941320.',
      links: [
        ['Mở biểu mẫu nộp trực tuyến', 'https://docs.google.com/forms/d/e/1FAIpQLSdLUtOIVpDFGHUOZSjXy19XA4Yz9Y5TtfbVGWzQMjxtKLlnpw/viewform', 'submit'],
        ['Xem Công văn 9881/SNV-LĐ ngày 13/11/2026 (PDF bản scan)', 'https://cdn.thuvienphapluat.vn/phap-luat/2022-2/DTML/131126/9881.pdf'],
        ['Công văn 9881/SNV-LĐ trên cổng việc làm Đồng Nai', 'https://vieclamdongnai.gov.vn/thong-bao-va-ket-qua-phien-gdvl/cong-van-so-9881-snv-ld-ngay-13-thang-11-nam-2026-cua-cua-so-noi-vu-thanh-pho-dong-nai-ve-viec-de-nghi-bao-cao-tinh-hinh-thuc-hien-phap-luat-lao-dong-luat-an-toan-ve-sinh-lao-dong-nam-2026-21683.html'],
        ['Hướng dẫn và kỳ số liệu theo công văn', 'https://thuvienphapluat.vn/ma-so-thue/phap-luat-thue/link-bao-cao-tinh-hinh-su-dung-lao-dong-cuoi-nam-2026-tai-tp-dong-nai-quy-dinh-o-dau-236524.html']
      ]
    }
  ],
  'Lâm Đồng': [
    {
      name: 'Sở Nội vụ tỉnh Lâm Đồng',
      deadline: 'Mốc chung trước 05/12/2026 · Xác nhận hạn với Sở Nội vụ',
      note: 'Biểu mẫu của Sở có mục BC 2 dành cho báo cáo sử dụng lao động năm 2026. Phần báo cáo sử dụng lao động trong bản Công văn 6955 còn ghi năm 2025 ở mục kỳ báo cáo và hạn nộp. Liên hệ 0263 383 4226 để xác nhận mốc áp dụng.',
      links: [
        ['Mở biểu mẫu của Sở Nội vụ (mục BC 2)', 'https://forms.gle/avmZVBbykL7kAWSc7', 'submit'],
        ['Công văn 6955/SNV-LĐVL&TN', 'https://cdn.thuvienphapluat.vn/uploads/DanLuat-BanAn/2026/11/cong-van-6955-snv-ldvltl-2026-lam-dong.pdf']
      ]
    }
  ],
  'Thanh Hóa': [
    {
      name: 'UBND xã Thiệu Trung',
      deadline: 'Trước ngày 05/12/2026',
      note: 'Hướng dẫn này áp dụng cho đơn vị trên địa bàn xã Thiệu Trung. Xem công văn để sử dụng biểu mẫu trực tuyến do Sở Nội vụ công bố. Sau khi nộp, báo Phòng Văn hóa – Xã hội của xã để tổng hợp. Google Form yêu cầu đăng nhập.',
      links: [
        ['Mở biểu mẫu được xã Thiệu Trung hướng dẫn', 'https://docs.google.com/forms/d/e/1FAIpQLSf4-fqZi__NA4-BDWesoKv-UNeL7SOfb3a3p330YYYyuLMOLg/viewform', 'submit'],
        ['Công văn 2664/UBND-VHXH', 'https://cdn.thuvienphapluat.vn/phap-luat/2022-2/DTTM/12-11-2026/2664-UBNDVHXH.pdf']
      ]
    }
  ]
};
