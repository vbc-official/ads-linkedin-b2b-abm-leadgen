# Triển khai LinkedIn Ads B2B ABM nhắm cấp quản lý doanh nghiệp

> **Nhóm chuyên môn:** Quảng cáo Trả phí Đa kênh (Paid Ads & Growth) | **Kho độc lập:** `vbc-official/ads-linkedin-b2b-abm-leadgen` | **Giấy phép:** MIT

Thiết kế chiến dịch LinkedIn Ads B2B theo mô hình Account-Based Marketing (ABM) nhắm chính xác cấp ra quyết định (C-level, Director, Manager), sử dụng Lead Gen Forms và chiến lược đấu thầu kiểm soát CPL hiệu quả.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Triển khai LinkedIn Ads B2B ABM nhắm cấp quản lý doanh nghiệp** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Doanh nghiệp B2B (SaaS, phần mềm ERP/CRM, dịch vụ tư vấn, logistics, sản xuất OEM, đào tạo doanh nghiệp) có giá trị hợp đồng (ACV) cao cần tiếp cận đúng người ra quyết định.
- Chạy Meta/Google thu được nhiều Lead nhưng toàn là cá nhân/sinh viên, không đúng đối tượng quản lý doanh nghiệp.
- Cần nhắm trực tiếp vào danh sách các công ty mục tiêu (Target Account List) theo quy mô nhân sự và ngành nghề.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `ads-linkedin-b2b-abm-leadgen` để thực hiện: Triển khai LinkedIn Ads B2B ABM nhắm cấp quản lý doanh nghiệp."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Triển khai LinkedIn Ads B2B ABM nhắm cấp quản lý doanh nghiệp."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Triển khai LinkedIn Ads B2B ABM nhắm cấp quản lý doanh nghiệp."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Hệ thống nhắm mục tiêu LinkedIn Campaign Manager: Job Title, Job Function + Seniority, Company Size, Company Industry và Matched Audiences (Company List Upload).
- Cơ chế LinkedIn Lead Gen Forms (tự động điền sẵn thông tin từ hồ sơ LinkedIn giúp tăng tỷ lệ điền form gấp 2x-3x so với chuyển về website).
- Chiến lược đấu thầu Manual CPC vs Maximum Delivery trên LinkedIn (kiểm soát CPC đắt đỏ đặc thù của nền tảng B2B).

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Chân dung khách hàng B2B (ICP)** | Ngành nghề công ty mục tiêu, quy mô nhân sự (ví dụ: 51-200, 201-500), chức danh người ra quyết định & người ảnh hưởng. |
| **Danh sách công ty mục tiêu (ABM List)** | File CSV tên công ty và domain website (tối thiểu 300-1.000 công ty để đủ quy mô tệp phân phối). |
| **Lead Magnet / Ưu đãi chuyển đổi** | Tài liệu Whitepaper/Báo cáo ngành, bản Demo 1-1, hoặc gói dùng thử/kiểm toán miễn phí. |
| **Ngân sách & ACV (Giá trị hợp đồng năm)** | Ngân sách tháng (tối thiểu khuyến nghị từ $1.000-$1.500/tháng), ACV và tỷ lệ chuyển đổi từ Lead -> Deal. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Chân dung khách hàng B2B (ICP)": "<Ngành nghề công ty mục tiêu, quy mô nhân sự (ví >",
  "Danh sách công ty mục tiêu (ABM List)": "<File CSV tên công ty và domain website (tối thiể>",
  "Lead Magnet / Ưu đãi chuyển đổi": "<Tài liệu Whitepaper/Báo cáo ngành, bản Demo 1-1,>",
  "Ngân sách & ACV (Giá trị hợp đồng năm)": "<Ngân sách tháng (tối thiểu khuyến nghị từ $1.000>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Xây dựng tệp đối tượng ABM và lớp lọc loại trừ chặt chẽ
  - Tải lên danh sách công ty mục tiêu (Company List) qua Matched Audiences, hoặc lọc theo Company Industry + Company Size.
  - Kết hợp Job Function + Job Seniority (Manager, Director, VP, CXO) thay vì chỉ dùng Job Title đơn lẻ; tắt 'Enable Audience Expansion' và 'LinkedIn Audience Network' để không bị loãng tệp.

### Bước 2: Thiết kế phễu 2 tầng: Thought Leader / Value -> Lead Gen Form
  - Tầng 1 (Warm-up): Chạy Single Image / Document Ads / Thought Leader Ads (chạy từ profile cá nhân CEO/Founder) chia sẻ case study hoặc báo cáo thực tế để tạo nhận diện.
  - Tầng 2 (Capture): Chạy Lead Gen Form với tài liệu giá trị cao hoặc lời mời Demo 1-1 cho tệp ICP và tệp đã tương tác tầng 1.

### Bước 3: Cấu hình LinkedIn Lead Gen Form tối ưu chất lượng Lead
  - Giữ Form ngắn gọn (4-5 trường): First Name, Last Name, Work Email (ưu tiên trường Work Email), Company Name, Job Title và Phone Number.
  - Gắn nút CTA ở trang Thank You dẫn về trang đặt lịch họp (Calendly/HubSpot) hoặc trang tải tài liệu ngay lập tức.

### Bước 4: Kiểm soát chi phí bằng Manual Bidding thông minh
  - Với chiến dịch mới, tránh để Maximum Delivery (Automated) vì LinkedIn thường đẩy CPC/CPM lên rất cao; chọn Manual Bidding và đặt giá thầu thấp hơn mức gợi ý 15%-20% rồi tăng dần nếu không cắn tiền.
  - Đảm bảo quy mô tệp (Audience Size) nằm trong khoảng 20.000 - 80.000 người cho mỗi chiến dịch để đạt độ phủ tối ưu.

### Bước 5: Đồng bộ Lead về CRM và đo lường theo Pipeline Value
  - Kết nối LinkedIn Lead Gen Forms với HubSpot/Salesforce/Google Sheet để đội SDR liên hệ trong vòng 1 giờ.
  - Đo lường CPL (Cost per Lead), MQL Rate (tỷ lệ đúng ICP) và SQL/Pipeline ROI thay vì chỉ nhìn CTR.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Quy mô tệp LinkedIn Ads lý tưởng: 20.000 - 80.000 thành viên (tối thiểu 300 người để chạy Matched Audience).
- Mức ngân sách tối thiểu: >= $10/ngày/chiến dịch (nhưng thực tế B2B cần >= $30-$50/ngày để thu thập đủ dữ liệu tối ưu).
- Ngưỡng CTR chuẩn LinkedIn Sponsored Content: >= 0.45% - 0.65%; Tỷ lệ hoàn thành Lead Gen Form >= 10%.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Để bật mặc định 'Enable Audience Expansion' và 'LinkedIn Audience Network', khiến quảng cáo hiển thị sang các ứng dụng game/tin tức ngoài LinkedIn.
- [!] Chạy quảng cáo bán hàng trực tiếp ('Mua phần mềm ngay') cho khách hàng lạnh trên LinkedIn thay vì đi qua Lead Magnet/Case Study.
- [!] Không tách biệt chiến dịch theo cấp bậc hoặc khu vực địa lý (ví dụ gộp chung Việt Nam và Singapore làm giá thầu bị kéo theo thị trường đắt hơn).

### Checklist đầu ra bắt buộc
- [ ] Ma trận Targeting LinkedIn ABM (Company List/Size + Job Function + Seniority + Exclusions).
- [ ] Kịch bản nội dung 2 tầng (Thought Leader/Document Ads + Lead Gen Form Offer).
- [ ] Cấu trúc Lead Gen Form chuẩn thu Work Email và tích hợp CRM.
- [ ] Checklist kiểm tra tắt Audience Expansion, tắt Audience Network và thiết lập Manual Bidding.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/ads-linkedin-b2b-abm-leadgen.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\ads-linkedin-b2b-abm-leadgen` (Windows) hoặc `~/.gemini/config/plugins/ads-linkedin-b2b-abm-leadgen` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/ads-linkedin-b2b-abm-leadgen/` vào `.agents/skills/ads-linkedin-b2b-abm-leadgen` hoặc `.claude/skills/ads-linkedin-b2b-abm-leadgen`.

### Cấu trúc tệp trong Repository
```text
ads-linkedin-b2b-abm-leadgen/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/ads-linkedin-b2b-abm-leadgen/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
