import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
