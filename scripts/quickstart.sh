#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="138"
SKILL_SLUG="ads-linkedin-b2b-abm-leadgen"
REPO_URL="https://github.com/vbc-official/ads-linkedin-b2b-abm-leadgen.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Chân dung khách hàng B2B (ICP)" "Ngành nghề công ty mục tiêu, quy mô nhân sự (ví dụ: 51-200, 201-500), chức danh người ra quyết định & người ảnh hưởng."
  printf '  - %s: %s\n' "Danh sách công ty mục tiêu (ABM List)" "File CSV tên công ty và domain website (tối thiểu 300-1.000 công ty để đủ quy mô tệp phân phối)."
  printf '  - %s: %s\n' "Lead Magnet / Ưu đãi chuyển đổi" "Tài liệu Whitepaper/Báo cáo ngành, bản Demo 1-1, hoặc gói dùng thử/kiểm toán miễn phí."
  printf '  - %s: %s\n' "Ngân sách & ACV (Giá trị hợp đồng năm)" "Ngân sách tháng (tối thiểu khuyến nghị từ $1.000-$1.500/tháng), ACV và tỷ lệ chuyển đổi từ Lead -> Deal."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Ma trận Targeting LinkedIn ABM (Company List/Size + Job Function + Seniority + Exclusions)."
  printf '%s\n' "2. [ ] Kịch bản nội dung 2 tầng (Thought Leader/Document Ads + Lead Gen Form Offer)."
  printf '%s\n' "3. [ ] Cấu trúc Lead Gen Form chuẩn thu Work Email và tích hợp CRM."
  printf '%s\n' "4. [ ] Checklist kiểm tra tắt Audience Expansion, tắt Audience Network và thiết lập Manual Bidding."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
