<#
.SYNOPSIS
PowerShell runner for standalone skill repository ads-linkedin-b2b-abm-leadgen.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/ads-linkedin-b2b-abm-leadgen'
)

$ErrorActionPreference = 'Stop'
$SkillId = '138'
$SkillSlug = 'ads-linkedin-b2b-abm-leadgen'
$RepoUrl = 'https://github.com/vbc-official/ads-linkedin-b2b-abm-leadgen.git'

$RequiredInputs = @(
    @{ Field = 'Chân dung khách hàng B2B (ICP)'; Detail = 'Ngành nghề công ty mục tiêu, quy mô nhân sự (ví dụ: 51-200, 201-500), chức danh người ra quyết định & người ảnh hưởng.' },
    @{ Field = 'Danh sách công ty mục tiêu (ABM List)'; Detail = 'File CSV tên công ty và domain website (tối thiểu 300-1.000 công ty để đủ quy mô tệp phân phối).' },
    @{ Field = 'Lead Magnet / Ưu đãi chuyển đổi'; Detail = 'Tài liệu Whitepaper/Báo cáo ngành, bản Demo 1-1, hoặc gói dùng thử/kiểm toán miễn phí.' },
    @{ Field = 'Ngân sách & ACV (Giá trị hợp đồng năm)'; Detail = 'Ngân sách tháng (tối thiểu khuyến nghị từ $1.000-$1.500/tháng), ACV và tỷ lệ chuyển đổi từ Lead -> Deal.' }
)
$Checklist = @(
    'Ma trận Targeting LinkedIn ABM (Company List/Size + Job Function + Seniority + Exclusions).',
    'Kịch bản nội dung 2 tầng (Thought Leader/Document Ads + Lead Gen Form Offer).',
    'Cấu trúc Lead Gen Form chuẩn thu Work Email và tích hợp CRM.',
    'Checklist kiểm tra tắt Audience Expansion, tắt Audience Network và thiết lập Manual Bidding.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Triển khai LinkedIn Ads B2B ABM nhắm cấp quản lý doanh nghiệp'
            Category = 'Quảng cáo Trả phí Đa kênh (Paid Ads & Growth)'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
