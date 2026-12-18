#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
  "id": "138",
  "slug": "ads-linkedin-b2b-abm-leadgen",
  "title": "Triển khai LinkedIn Ads B2B ABM nhắm cấp quản lý doanh nghiệp",
  "description": "Thiết kế chiến dịch LinkedIn Ads B2B theo mô hình Account-Based Marketing (ABM) nhắm chính xác cấp ra quyết định (C-level, Director, Manager), sử dụng Lead Gen Forms và chiến lược đấu thầu kiểm soát CPL hiệu quả.",
  "category": "Quảng cáo Trả phí Đa kênh (Paid Ads & Growth)",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Chân dung khách hàng B2B (ICP)",
      "detail": "Ngành nghề công ty mục tiêu, quy mô nhân sự (ví dụ: 51-200, 201-500), chức danh người ra quyết định & người ảnh hưởng."
    },
    {
      "field": "Danh sách công ty mục tiêu (ABM List)",
      "detail": "File CSV tên công ty và domain website (tối thiểu 300-1.000 công ty để đủ quy mô tệp phân phối)."
    },
    {
      "field": "Lead Magnet / Ưu đãi chuyển đổi",
      "detail": "Tài liệu Whitepaper/Báo cáo ngành, bản Demo 1-1, hoặc gói dùng thử/kiểm toán miễn phí."
    },
    {
      "field": "Ngân sách & ACV (Giá trị hợp đồng năm)",
      "detail": "Ngân sách tháng (tối thiểu khuyến nghị từ $1.000-$1.500/tháng), ACV và tỷ lệ chuyển đổi từ Lead -> Deal."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Xây dựng tệp đối tượng ABM và lớp lọc loại trừ chặt chẽ",
      "actions": [
        "Tải lên danh sách công ty mục tiêu (Company List) qua Matched Audiences, hoặc lọc theo Company Industry + Company Size.",
        "Kết hợp Job Function + Job Seniority (Manager, Director, VP, CXO) thay vì chỉ dùng Job Title đơn lẻ; tắt 'Enable Audience Expansion' và 'LinkedIn Audience Network' để không bị loãng tệp."
      ]
    },
    {
      "stepTitle": "Thiết kế phễu 2 tầng: Thought Leader / Value -> Lead Gen Form",
      "actions": [
        "Tầng 1 (Warm-up): Chạy Single Image / Document Ads / Thought Leader Ads (chạy từ profile cá nhân CEO/Founder) chia sẻ case study hoặc báo cáo thực tế để tạo nhận diện.",
        "Tầng 2 (Capture): Chạy Lead Gen Form với tài liệu giá trị cao hoặc lời mời Demo 1-1 cho tệp ICP và tệp đã tương tác tầng 1."
      ]
    },
    {
      "stepTitle": "Cấu hình LinkedIn Lead Gen Form tối ưu chất lượng Lead",
      "actions": [
        "Giữ Form ngắn gọn (4-5 trường): First Name, Last Name, Work Email (ưu tiên trường Work Email), Company Name, Job Title và Phone Number.",
        "Gắn nút CTA ở trang Thank You dẫn về trang đặt lịch họp (Calendly/HubSpot) hoặc trang tải tài liệu ngay lập tức."
      ]
    },
    {
      "stepTitle": "Kiểm soát chi phí bằng Manual Bidding thông minh",
      "actions": [
        "Với chiến dịch mới, tránh để Maximum Delivery (Automated) vì LinkedIn thường đẩy CPC/CPM lên rất cao; chọn Manual Bidding và đặt giá thầu thấp hơn mức gợi ý 15%-20% rồi tăng dần nếu không cắn tiền.",
        "Đảm bảo quy mô tệp (Audience Size) nằm trong khoảng 20.000 - 80.000 người cho mỗi chiến dịch để đạt độ phủ tối ưu."
      ]
    },
    {
      "stepTitle": "Đồng bộ Lead về CRM và đo lường theo Pipeline Value",
      "actions": [
        "Kết nối LinkedIn Lead Gen Forms với HubSpot/Salesforce/Google Sheet để đội SDR liên hệ trong vòng 1 giờ.",
        "Đo lường CPL (Cost per Lead), MQL Rate (tỷ lệ đúng ICP) và SQL/Pipeline ROI thay vì chỉ nhìn CTR."
      ]
    }
  ],
  "rules": [
    "Quy mô tệp LinkedIn Ads lý tưởng: 20.000 - 80.000 thành viên (tối thiểu 300 người để chạy Matched Audience).",
    "Mức ngân sách tối thiểu: >= $10/ngày/chiến dịch (nhưng thực tế B2B cần >= $30-$50/ngày để thu thập đủ dữ liệu tối ưu).",
    "Ngưỡng CTR chuẩn LinkedIn Sponsored Content: >= 0.45% - 0.65%; Tỷ lệ hoàn thành Lead Gen Form >= 10%."
  ],
  "pitfalls": [
    "Để bật mặc định 'Enable Audience Expansion' và 'LinkedIn Audience Network', khiến quảng cáo hiển thị sang các ứng dụng game/tin tức ngoài LinkedIn.",
    "Chạy quảng cáo bán hàng trực tiếp ('Mua phần mềm ngay') cho khách hàng lạnh trên LinkedIn thay vì đi qua Lead Magnet/Case Study.",
    "Không tách biệt chiến dịch theo cấp bậc hoặc khu vực địa lý (ví dụ gộp chung Việt Nam và Singapore làm giá thầu bị kéo theo thị trường đắt hơn)."
  ],
  "checklist": [
    "Ma trận Targeting LinkedIn ABM (Company List/Size + Job Function + Seniority + Exclusions).",
    "Kịch bản nội dung 2 tầng (Thought Leader/Document Ads + Lead Gen Form Offer).",
    "Cấu trúc Lead Gen Form chuẩn thu Work Email và tích hợp CRM.",
    "Checklist kiểm tra tắt Audience Expansion, tắt Audience Network và thiết lập Manual Bidding."
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
