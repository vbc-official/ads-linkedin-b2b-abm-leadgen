#!/usr/bin/env python3
"""Python runner and input validator for ads-linkedin-b2b-abm-leadgen."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
