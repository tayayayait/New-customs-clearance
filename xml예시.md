# 신규 통관대응 시스템 UI/UX 구현 상세서 (XML 예시)

아래는 `상세서.md`의 **구조를 누락 없이** 기계가 읽기 쉬운 형태로 재구성한 **XML 예시**입니다.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<UiUxImplementationDetailSpec lang="ko-KR">
  <metadata>
    <title>신규 통관대응 시스템 UI/UX 구현 상세서</title>
    <createdDate>2026-01-28</createdDate>
    <project>신규 통관대응 시스템 및 웹 포털 프론트엔드 구축</project>
    <device>Desktop Web Application</device>
    <stitchProject>
      <projectId>8882379661407309222</projectId>
    </stitchProject>
  </metadata>

  <tableOfContents>
    <item order="1" ref="designSystem">
      <title>디자인 시스템</title>
      <subItems>
        <item order="1.1" ref="designSystem.colorPalette">
          <title>색상 팔레트</title>
        </item>
        <item order="1.2" ref="designSystem.typography">
          <title>타이포그래피</title>
        </item>
        <item order="1.3" ref="designSystem.layoutSystem">
          <title>레이아웃 시스템</title>
        </item>
      </subItems>
    </item>
    <item order="2" ref="componentSpecifications">
      <title>컴포넌트 규격</title>
    </item>
    <item order="3" ref="screenSpecifications">
      <title>화면별 상세 명세</title>
    </item>
    <item order="4" ref="developmentGuidelines">
      <title>개발 가이드라인</title>
    </item>
  </tableOfContents>

  <designSystem id="designSystem">
    <colorPalette id="designSystem.colorPalette">
      <group name="Primary Colors" label="주색상">
        <description>통관 시스템의 핵심 브랜드 컬러로 버튼, 링크, 활성 상태 요소에 사용합니다.</description>
        <colors>
          <color name="Primary Blue" hex="#2563EB" rgb="37,99,235">
            <usage>주요 버튼, 활성 링크, 포커스 상태</usage>
          </color>
          <color name="Primary Blue Light" hex="#3B82F6" rgb="59,130,246">
            <usage>호버 상태, 보조 액센트</usage>
          </color>
          <color name="Primary Blue Dark" hex="#1D4ED8" rgb="29,78,216">
            <usage>버튼 눌림 상태, 텍스트 강조</usage>
          </color>
        </colors>
      </group>

      <group name="Secondary Colors" label="보조 색상">
        <description>자동화 및 고급 기능 표시에 사용합니다.</description>
        <colors>
          <color name="Purple Accent" hex="#8B5CF6" rgb="139,92,246">
            <usage>자동화 규칙, 특수 기능 표시</usage>
          </color>
          <color name="Purple Light" hex="#A78BFA" rgb="167,139,250">
            <usage>자동화 섹션 배경, 아이콘</usage>
          </color>
        </colors>
      </group>

      <group name="Neutral Colors" label="중립 색상">
        <description>배경, 테두리, 텍스트 등 인터페이스 전반에 사용합니다.</description>
        <colors>
          <color name="White" hex="#FFFFFF" rgb="255,255,255">
            <usage>카드 배경, 입력 필드 배경</usage>
          </color>
          <color name="Gray 50" hex="#F9FAFB" rgb="249,250,251">
            <usage>페이지 배경, 비활성 영역</usage>
          </color>
          <color name="Gray 100" hex="#F3F4F6" rgb="243,244,246">
            <usage>테이블 헤더, 패널 배경</usage>
          </color>
          <color name="Gray 200" hex="#E5E7EB" rgb="229,231,235">
            <usage>테두리, 구분선</usage>
          </color>
          <color name="Gray 400" hex="#9CA3AF" rgb="156,163,175">
            <usage>플레이스홀더, 보조 텍스트</usage>
          </color>
          <color name="Gray 600" hex="#4B5563" rgb="75,85,99">
            <usage>일반 텍스트, 아이콘</usage>
          </color>
          <color name="Gray 900" hex="#111827" rgb="17,24,39">
            <usage>제목, 헤더 텍스트</usage>
          </color>
        </colors>
      </group>

      <group name="Semantic Colors" label="시맨틱 색상">
        <description>상태 표시 및 사용자 피드백에 사용합니다.</description>
        <colors>
          <color name="Success Green" hex="#10B981" rgb="16,185,129">
            <usage>완료 상태, 승인 버튼, 성공 메시지</usage>
          </color>
          <color name="Success Light" hex="#D1FAE5" rgb="209,250,229">
            <usage>성공 배경</usage>
          </color>
          <color name="Warning Yellow" hex="#F59E0B" rgb="245,158,11">
            <usage>대기 상태, 주의 메시지</usage>
          </color>
          <color name="Warning Light" hex="#FEF3C7" rgb="254,243,199">
            <usage>경고 배경</usage>
          </color>
          <color name="Error Red" hex="#EF4444" rgb="239,68,68">
            <usage>오류 상태, 삭제 버튼, 에러 메시지</usage>
          </color>
          <color name="Error Light" hex="#FEE2E2" rgb="254,226,226">
            <usage>에러 배경</usage>
          </color>
          <color name="Info Blue" hex="#3B82F6" rgb="59,130,246">
            <usage>진행 중 상태, 안내 메시지</usage>
          </color>
          <color name="Info Light" hex="#DBEAFE" rgb="219,234,254">
            <usage>정보 배경</usage>
          </color>
        </colors>
      </group>
    </colorPalette>

    <typography id="designSystem.typography">
      <fontFamilies>
        <code language="css"><![CDATA[
/* Primary Font (영문, 숫자) */
font-family:
  "Inter",
  -apple-system,
  BlinkMacSystemFont,
  sans-serif;

/* Secondary Font (대안) */
font-family:
  "Public Sans",
  -apple-system,
  BlinkMacSystemFont,
  sans-serif;

/* Korean Font (한글) */
font-family:
  -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Pretendard",
  "Malgun Gothic", sans-serif;

/* System Font Stack (통합 권장) */
font-family:
  "Inter",
  -apple-system,
  BlinkMacSystemFont,
  "Apple SD Gothic Neo",
  "Pretendard",
  "Segoe UI",
  sans-serif;
        ]]></code>
      </fontFamilies>

      <fontScale>
        <item type="Display 1" sizePx="32" sizeRem="2" lineHeightPx="40" lineHeightRem="2.5" weight="700" weightName="Bold">
          <usage>페이지 타이틀</usage>
        </item>
        <item type="Display 2" sizePx="24" sizeRem="1.5" lineHeightPx="32" lineHeightRem="2" weight="600" weightName="SemiBold">
          <usage>섹션 제목</usage>
        </item>
        <item type="Heading 1" sizePx="20" sizeRem="1.25" lineHeightPx="28" lineHeightRem="1.75" weight="600" weightName="SemiBold">
          <usage>카드 제목, 모달 제목</usage>
        </item>
        <item type="Heading 2" sizePx="18" sizeRem="1.125" lineHeightPx="24" lineHeightRem="1.5" weight="600" weightName="SemiBold">
          <usage>서브섹션 제목</usage>
        </item>
        <item type="Body Large" sizePx="16" sizeRem="1" lineHeightPx="24" lineHeightRem="1.5" weight="400" weightName="Regular">
          <usage>본문 텍스트 (일반)</usage>
        </item>
        <item type="Body" sizePx="14" sizeRem="0.875" lineHeightPx="20" lineHeightRem="1.25" weight="400" weightName="Regular">
          <usage>테이블 본문, 설명 텍스트</usage>
        </item>
        <item type="Caption" sizePx="12" sizeRem="0.75" lineHeightPx="16" lineHeightRem="1" weight="400" weightName="Regular">
          <usage>보조 설명, 타임스탬프</usage>
        </item>
        <item type="Label" sizePx="14" sizeRem="0.875" lineHeightPx="20" lineHeightRem="1.25" weight="500" weightName="Medium">
          <usage>폼 레이블, 버튼 텍스트</usage>
        </item>
      </fontScale>

      <textColorRules>
        <code language="css"><![CDATA[
/* 주요 텍스트 */
.text-primary {
  color: #111827; /* Gray 900 */
}

/* 보조 텍스트 */
.text-secondary {
  color: #4b5563; /* Gray 600 */
}

/* 비활성/힌트 텍스트 */
.text-muted {
  color: #9ca3af; /* Gray 400 */
}

/* 링크 텍스트 */
.text-link {
  color: #2563eb; /* Primary Blue */
}
        ]]></code>
      </textColorRules>
    </typography>

    <layoutSystem id="designSystem.layoutSystem">
      <gridSystem columns="12">
        <containers>
          <container name="container-xl" maxWidthPx="1280">
            <description>대부분의 데스크탑 화면</description>
          </container>
          <container name="container-2xl" maxWidthPx="1536">
            <description>대형 모니터</description>
          </container>
        </containers>
        <gutters>
          <gutter gapPx="24">
            <description>기본 간격</description>
          </gutter>
          <gutter gapPx="16">
            <description>좁은 간격</description>
          </gutter>
        </gutters>
      </gridSystem>

      <breakpoints>
        <breakpoint name="xs" minWidthPx="0">
          <description>모바일 세로</description>
        </breakpoint>
        <breakpoint name="sm" minWidthPx="640">
          <description>모바일 가로</description>
        </breakpoint>
        <breakpoint name="md" minWidthPx="768">
          <description>태블릿</description>
        </breakpoint>
        <breakpoint name="lg" minWidthPx="1024">
          <description>노트북</description>
        </breakpoint>
        <breakpoint name="xl" minWidthPx="1280">
          <description>데스크탑 (기본 타겟)</description>
        </breakpoint>
        <breakpoint name="2xl" minWidthPx="1536">
          <description>대형 모니터</description>
        </breakpoint>
      </breakpoints>

      <notes>
        <note>
          중요: 본 시스템은 데스크탑 우선(Desktop-first)이나, 태블릿(md, lg) 해상도에서도 적절히 작동하도록 유연한 레이아웃을 유지합니다.
        </note>
      </notes>

      <spacingSystem basePx="8">
        <spacing name="xs" px="4" rem="0.25">
          <usage>아이콘-텍스트 간격</usage>
        </spacing>
        <spacing name="sm" px="8" rem="0.5">
          <usage>밀집된 요소 간격</usage>
        </spacing>
        <spacing name="md" px="12" rem="0.75">
          <usage>폼 필드 내부 패딩</usage>
        </spacing>
        <spacing name="base" px="16" rem="1">
          <usage>기본 요소 간격</usage>
        </spacing>
        <spacing name="lg" px="24" rem="1.5">
          <usage>섹션 내부 여백</usage>
        </spacing>
        <spacing name="xl" px="32" rem="2">
          <usage>카드 간격, 섹션 간격</usage>
        </spacing>
        <spacing name="2xl" px="48" rem="3">
          <usage>대형 섹션 구분</usage>
        </spacing>
      </spacingSystem>

      <borderRadiusSystem basePx="8">
        <radius name="sm" px="4">
          <usage>작은 버튼, 배지</usage>
        </radius>
        <radius name="md" px="8">
          <usage>버튼, 입력 필드, 카드 (기본값)</usage>
        </radius>
        <radius name="lg" px="12">
          <usage>모달, 대형 카드</usage>
        </radius>
        <radius name="full" px="9999">
          <usage>원형 아바타, 필 버튼</usage>
        </radius>
      </borderRadiusSystem>

      <shadowSystem>
        <code language="css"><![CDATA[
/* 카드, 패널 기본 그림자 */
box-shadow:
  0 1px 3px 0 rgba(0, 0, 0, 0.1),
  0 1px 2px 0 rgba(0, 0, 0, 0.06);

/* 호버 시 강조 그림자 */
box-shadow:
  0 4px 6px -1px rgba(0, 0, 0, 0.1),
  0 2px 4px -1px rgba(0, 0, 0, 0.06);

/* 모달, 드롭다운 그림자 */
box-shadow:
  0 10px 15px -3px rgba(0, 0, 0, 0.1),
  0 4px 6px -2px rgba(0, 0, 0, 0.05);
        ]]></code>
      </shadowSystem>
    </layoutSystem>
  </designSystem>

  <componentSpecifications id="componentSpecifications">
    <component type="Button" label="버튼">
      <sizes>
        <size name="Small" heightPx="32" paddingXpx="12" fontSizePx="14" iconSizePx="16" />
        <size name="Medium" label="기본" heightPx="40" paddingXpx="16" fontSizePx="14" iconSizePx="20" />
        <size name="Large" heightPx="48" paddingXpx="24" fontSizePx="16" iconSizePx="24" />
      </sizes>

      <variants>
        <variant name="Primary" label="주요 액션">
          <code language="css"><![CDATA[
background-color: #2563eb;
color: #ffffff;
border: none;
border-radius: 8px;
font-weight: 500;

/* Hover */
background-color: #1d4ed8;

/* Disabled */
background-color: #e5e7eb;
color: #9ca3af;
cursor: not-allowed;
          ]]></code>
        </variant>

        <variant name="Secondary" label="보조 액션">
          <code language="css"><![CDATA[
background-color: #ffffff;
color: #2563eb;
border: 1px solid #e5e7eb;
border-radius: 8px;
font-weight: 500;

/* Hover */
background-color: #f9fafb;
border-color: #2563eb;
          ]]></code>
        </variant>

        <variant name="Danger" label="삭제, 반려">
          <code language="css"><![CDATA[
background-color: #ef4444;
color: #ffffff;
border: none;
border-radius: 8px;
font-weight: 500;

/* Hover */
background-color: #dc2626;
          ]]></code>
        </variant>

        <variant name="Ghost" label="텍스트 버튼">
          <code language="css"><![CDATA[
background-color: transparent;
color: #2563eb;
border: none;
font-weight: 500;

/* Hover */
background-color: #f3f4f6;
          ]]></code>
        </variant>
      </variants>
    </component>

    <component type="Input" label="입력 필드">
      <styles>
        <style name="Base">
          <code language="css"><![CDATA[
height: 40px;
padding: 10px 12px;
font-size: 14px;
border: 1px solid #e5e7eb;
border-radius: 8px;
background-color: #ffffff;
color: #111827;

/* Focus */
border-color: #2563eb;
outline: 2px solid rgba(37, 99, 235, 0.2);
outline-offset: 0;

/* Error State */
border-color: #ef4444;
outline: 2px solid rgba(239, 68, 68, 0.2);

/* Disabled */
background-color: #f9fafb;
color: #9ca3af;
cursor: not-allowed;
          ]]></code>
        </style>

        <style name="Label">
          <code language="css"><![CDATA[
font-size: 14px;
font-weight: 500;
color: #111827;
margin-bottom: 6px;
display: block;
          ]]></code>
        </style>

        <style name="Placeholder">
          <code language="css"><![CDATA[
color: #9ca3af;
font-style: normal;
          ]]></code>
        </style>

        <style name="HelpOrErrorText" label="도움말/에러 텍스트">
          <code language="css"><![CDATA[
font-size: 12px;
color: #6b7280; /* 일반 도움말 */
color: #ef4444; /* 에러 메시지 */
margin-top: 4px;
          ]]></code>
        </style>
      </styles>
    </component>

    <component type="Card" label="카드">
      <styles>
        <style name="Base">
          <code language="css"><![CDATA[
background-color: #ffffff;
border: 1px solid #e5e7eb;
border-radius: 8px;
padding: 24px;
box-shadow:
  0 1px 3px 0 rgba(0, 0, 0, 0.1),
  0 1px 2px 0 rgba(0, 0, 0, 0.06);

/* Hover (인터랙티브 카드) */
box-shadow:
  0 4px 6px -1px rgba(0, 0, 0, 0.1),
  0 2px 4px -1px rgba(0,  0, 0, 0.06);
transform: translateY(-2px);
transition: all 0.2s ease;
          ]]></code>
        </style>

        <style name="KpiCard" label="KPI 카드 (메트릭 표시 카드)">
          <code language="css"><![CDATA[
/* 구조 */
.kpi-card {
  padding: 20px;
  border-radius: 8px;
  background: #ffffff;
}

.kpi-card__label {
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 8px;
}

.kpi-card__value {
  font-size: 32px;
  font-weight: 700;
  color: #111827;
  margin-bottom: 4px;
}

.kpi-card__change {
  font-size: 14px;
  font-weight: 500;
}

/* 증가 */
.kpi-card__change--positive {
  color: #10b981;
}

/* 감소 */
.kpi-card__change--negative {
  color: #ef4444;
}
          ]]></code>
        </style>
      </styles>
    </component>

    <component type="Table" label="테이블">
      <styles>
        <style name="BaseStructure">
          <code language="css"><![CDATA[
/* 테이블 컨테이너 */
.table-container {
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
}

/* 테이블 헤더 */
.table-header {
  background-color: #f9fafb;
  border-bottom: 1px solid #e5e7eb;
  padding: 12px 16px;
  font-size: 14px;
  font-weight: 600;
  color: #111827;
  text-align: left;
}

/* 테이블 행 */
.table-row {
  border-bottom: 1px solid #e5e7eb;
  padding: 16px;
  font-size: 14px;
  color: #4b5563;

  /* Hover */
  background-color: #f9fafb;
  cursor: pointer;
}

/* 테이블 셀 */
.table-cell {
  padding: 16px;
  vertical-align: middle;
}
          ]]></code>
        </style>

        <style name="StatusBadge" label="상태 배지">
          <code language="css"><![CDATA[
/* 기본 구조 */
.status-badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 500;
}

/* 완료 (Success) */
.status-badge--success {
  background-color: #d1fae5;
  color: #065f46;
}

/* 진행 중 (In Progress) */
.status-badge--info {
  background-color: #dbeafe;
  color: #1e40af;
}

/* 대기 중 (Pending) */
.status-badge--warning {
  background-color: #fef3c7;
  color: #92400e;
}

/* 오류 (Error) */
.status-badge--error {
  background-color: #fee2e2;
  color: #991b1b;
}
          ]]></code>
        </style>
      </styles>
    </component>

    <component type="Modal" label="모달">
      <structure>
        <code language="css"><![CDATA[
/* Overlay (배경 딤) */
.modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 50;
}

/* Modal Container */
.modal {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow:
    0 10px 15px -3px rgba(0, 0, 0, 0.1),
    0 4px 6px -2px rgba(0, 0, 0, 0.05);
  z-index: 51;
  max-width: 600px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
}

/* Modal Header */
.modal-header {
  padding: 24px;
  border-bottom: 1px solid #e5e7eb;
}

.modal-title {
  font-size: 20px;
  font-weight: 600;
  color: #111827;
}

/* Modal Body */
.modal-body {
  padding: 24px;
}

/* Modal Footer */
.modal-footer {
  padding: 16px 24px;
  border-top: 1px solid #e5e7eb;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
        ]]></code>
      </structure>
    </component>

    <component type="Drawer" label="사이드 패널">
      <structure>
        <code language="css"><![CDATA[
/* Drawer Container */
.drawer {
  position: fixed;
  top: 0;
  right: 0;
  height: 100vh;
  width: 480px;
  background-color: #ffffff;
  box-shadow: -4px 0 6px -1px rgba(0, 0, 0, 0.1);
  z-index: 51;
  transform: translateX(100%);
  transition: transform 0.3s ease;
}

.drawer--open {
  transform: translateX(0);
}

/* Drawer Header */
.drawer-header {
  padding: 24px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* Drawer Body */
.drawer-body {
  padding: 24px;
  overflow-y: auto;
  height: calc(100vh - 80px);
}
        ]]></code>
      </structure>
    </component>

    <component type="Chart" label="차트">
      <implementation note="Recharts 기준">
        <colorPalette>
          <code language="javascript"><![CDATA[
const chartColors = {
  primary: "#2563EB", // 주요 데이터
  secondary: "#3B82F6", // 보조 데이터
  success: "#10B981", // 성공/완료
  warning: "#F59E0B", // 경고/대기
  error: "#EF4444", // 오류
  neutral: "#6B7280", // 기타
};
          ]]></code>
        </colorPalette>

        <axisAndGridStyles>
          <code language="javascript"><![CDATA[
// X/Y 축
axisLine: { stroke: '#E5E7EB' }
tick: { fill: '#6B7280', fontSize: 12 }

// 그리드 라인
stroke: '#F3F4F6'
strokeDasharray: '3 3'
          ]]></code>
        </axisAndGridStyles>

        <tooltipStyle>
          <code language="css"><![CDATA[
.recharts-tooltip {
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}
          ]]></code>
        </tooltipStyle>
      </implementation>
    </component>

    <component type="NavigationBar" label="네비게이션 바">
      <topNavigation>
        <code language="css"><![CDATA[
.navbar {
  height: 64px;
  background-color: #ffffff;
  border-bottom: 1px solid #e5e7eb;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.navbar__logo {
  font-size: 20px;
  font-weight: 700;
  color: #2563eb;
}

.navbar__search {
  max-width: 400px;
  flex: 1;
  margin: 0 24px;
}

.navbar__user {
  display: flex;
  align-items: center;
  gap: 12px;
}
        ]]></code>
      </topNavigation>

      <sidebarNavigation>
        <code language="css"><![CDATA[
.sidebar {
  width: 240px;
  background-color: #f9fafb;
  border-right: 1px solid #e5e7eb;
  height: 100vh;
  padding: 16px 0;
}

.sidebar__item {
  padding: 12px 24px;
  font-size: 14px;
  color: #4b5563;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;

  /* Hover */
  background-color: #e5e7eb;
  color: #111827;
}

.sidebar__item--active {
  background-color: #dbeafe;
  color: #2563eb;
  font-weight: 500;
}
        ]]></code>
      </sidebarNavigation>
    </component>
  </componentSpecifications>

  <screenSpecifications id="screenSpecifications">
    <screen id="dashboard" name="통합 대시보드">
      <image alt="통합 대시보드">C:\Users\dbcdk.gemini\antigravity\mcp-cache\stitch\screen_e7e8eeff2a5f4276ab2af96cb483be49.png</image>

      <structure>
        <section order="1" name="상단 네비게이션">
          <item>로고 및 시스템명 ("통관 관리 시스템")</item>
          <item>전역 검색창</item>
          <item>알림 아이콘</item>
          <item>사용자 프로필</item>
        </section>

        <section order="2" name="KPI 메트릭 섹션">
          <layout>4개의 카드로 구성</layout>
          <cardContents>
            <item>아이콘 (컬러 원형 배경)</item>
            <item>레이블 (14px, Gray 600)</item>
            <item>주요 수치 (32px, Bold, Gray 900)</item>
            <item>변화율 (14px, 증감 표시)</item>
          </cardContents>
          <kpis>
            <kpi>일일 통관 건수</kpi>
            <kpi>월간 통과 건수</kpi>
            <kpi>평균 처리 시간</kpi>
            <kpi>통관 성공률</kpi>
          </kpis>
        </section>

        <section order="3" name="실시간 상태 보드">
          <layout>신호등 형태의 상태 표시</layout>
          <stateColors>
            <state name="대기 중" hex="#F59E0B" />
            <state name="진행 중" hex="#3B82F6" />
            <state name="완료" hex="#10B981" />
            <state name="오류 발생" hex="#EF4444" />
          </stateColors>
          <note>각 상태당 현재 건수 표시</note>
        </section>

        <section order="4" name="통관 현황 차트">
          <title>최근 30일 통관 현황</title>
          <chart>
            <type>Line Chart</type>
            <xAxis>날짜 (일별)</xAxis>
            <yAxis>처리 건수</yAxis>
            <lineColor hex="#2563EB" />
          </chart>
        </section>

        <section order="5" name="위젯 영역">
          <layout>3개 위젯</layout>

          <widget name="최근 오류 내역">
            <type>테이블</type>
            <columns>
              <column>일시</column>
              <column>통관 ID</column>
              <column>오류 메시지</column>
            </columns>
          </widget>

          <widget name="주요 수입사 (상위 5개)">
            <type>바 차트</type>
            <fields>
              <field>수입사명</field>
              <field>처리 건수</field>
            </fields>
          </widget>

          <widget name="시스템 일반 로그">
            <type>리스트</type>
            <description>최근 활동 로그 표시</description>
          </widget>
        </section>
      </structure>

      <responsiveRules>
        <rule>
          <target>데스크탑</target>
          <condition>1280px 이상</condition>
          <behavior>4-column KPI 카드</behavior>
        </rule>
        <rule>
          <target>태블릿</target>
          <condition>768px~1024px</condition>
          <behavior>2-column KPI 카드, 위젯 세로 배치</behavior>
        </rule>
      </responsiveRules>
    </screen>

    <screen id="clearanceManagement" name="통관 데이터 관리">
      <image alt="통관 데이터 관리">C:\Users\dbcdk.gemini\antigravity\mcp-cache\stitch\screen_985bb89dbe9f4ba499c33622ab52a0a0.png</image>

      <structure>
        <section order="1" name="필터링 영역">
          <layout>수평 배치</layout>
          <filters>
            <filter type="DateRangePicker" label="날짜 범위 선택" />
            <filter type="Dropdown" label="상태 드롭다운">
              <options>
                <option>완료</option>
                <option>진행 중</option>
                <option>대기</option>
                <option>오류</option>
              </options>
            </filter>
            <filter type="AutocompleteInput" label="수입사 검색" />
            <filter type="AutocompleteInput" label="관세사 검색" />
          </filters>
          <actions>
            <action type="Button" variant="Primary" colorHex="#2563EB">검색</action>
            <action type="Button" variant="Ghost">초기화</action>
          </actions>
        </section>

        <section order="2" name="데이터 테이블">
          <columns>
            <column type="Checkbox" label="[체크박스]" note="전체 선택 가능" />
            <column label="통관 ID" behavior="클릭 가능 링크" />
            <column label="수입사명" />
            <column label="관세사" />
            <column label="상태" type="Badge" />
            <column label="제출일" format="YYYY-MM-DD HH:mm" />
            <column label="처리 시간" example="2h 15m" />
          </columns>

          <features>
            <feature>컬럼별 정렬 (오름차순/내림차순)</feature>
            <feature>컬럼 크기 조절 (Resizable)</feature>
            <feature>컬럼 표시/숨김 토글</feature>
          </features>

          <pagination>
            <position>하단 중앙</position>
            <pageSizeOptions>
              <option>10</option>
              <option>25</option>
              <option>50</option>
              <option>100</option>
            </pageSizeOptions>
            <controls>
              <control>이전</control>
              <control>다음</control>
              <control>페이지 번호 표시</control>
            </controls>
          </pagination>
        </section>

        <section order="3" name="일괄 작업 툴바">
          <visibilityCondition>1개 이상 행 선택 시 표시</visibilityCondition>
          <position>테이블 상단</position>
          <actions>
            <action variant="Secondary">재시도</action>
            <action variant="Primary">승인</action>
            <action variant="Danger">반려</action>
            <action variant="Ghost">엑셀 내보내기</action>
          </actions>
        </section>

        <section order="4" name="상세 정보 패널" type="Drawer">
          <trigger>행 클릭 시 열림</trigger>
          <widthPx>480</widthPx>
          <sections>
            <subsection name="기본 정보">
              <fields>
                <field>통관 ID</field>
                <field>수입사</field>
                <field>관세사</field>
                <field>상태</field>
              </fields>
            </subsection>
            <subsection name="진행 이력" type="Timeline">
              <description>시간 순서대로 이벤트 표시</description>
              <items>
                <item>아이콘 + 타임스탬프 + 설명</item>
              </items>
            </subsection>
            <subsection name="첨부 서류">
              <items>
                <item>파일명 + 다운로드 버튼 리스트</item>
              </items>
            </subsection>
          </sections>
          <closeButton position="우측 상단">X</closeButton>
        </section>
      </structure>

      <tableOptimization>
        <item>가상 스크롤링 (Virtualization) 적용</item>
        <item>한 번에 렌더링: 20~50개 행</item>
        <item>전체 데이터: 서버 사이드 페이지네이션</item>
        <item>빠른 필터링: 디바운스 300ms 적용</item>
      </tableOptimization>
    </screen>

    <screen id="agentAndRules" name="에이전트 설정 및 자동화">
      <image alt="에이전트 설정">C:\Users\dbcdk.gemini\antigravity\mcp-cache\stitch\screen_5cda458fa067418ea2bd41bcb03ca7fb.png</image>

      <structure>
        <section order="1" name="좌측 사이드바 네비게이션">
          <items>
            <item>규칙 관리</item>
            <item>커넥터</item>
            <item>알림 설정</item>
            <item>활동 로그</item>
          </items>
        </section>

        <section order="2" name="메인 콘텐츠 영역">
          <subsection name="A. 자동화 규칙 빌더">
            <title>자동화 규칙 빌더</title>
            <topRightAction>규칙 생성</topRightAction>
            <builderInterface>
              <model>If-This-Then-That</model>
              <blocks>
                <block type="Condition" borderColor="blue">
                  <exampleText>조건: 상태가 오류인 경우</exampleText>
                  <draggable>true</draggable>
                </block>
                <block type="Action" borderColor="purple">
                  <exampleText>액션: 담당자에게 알림</exampleText>
                  <draggable>true</draggable>
                </block>
              </blocks>
              <connections>블록 간 연결선 표시</connections>
            </builderInterface>
            <bottomAction>규칙 테스트</bottomAction>
          </subsection>

          <subsection name="B. 활성화된 규칙 목록">
            <title>활성 규칙 목록</title>
            <ruleCard>
              <field>규칙명 (예: "자동 승인 규칙")</field>
              <field>활성화/비활성화 토글 스위치</field>
              <field>편집/삭제 아이콘 버튼</field>
            </ruleCard>
          </subsection>

          <subsection name="C. API 커넥터">
            <title>API 스토어</title>
            <connectorCard>
              <field>커넥터 이름</field>
              <field>연결 상태 표시 (연결됨/끊김)</field>
              <field>설정 버튼</field>
            </connectorCard>
          </subsection>

          <subsection name="D. 알림 설정">
            <title>알림 설정</title>
            <thresholdSettings>
              <ui>슬라이더 UI</ui>
              <example>처리 시간 임계값: 2시간</example>
            </thresholdSettings>
            <notificationChannels>
              <channel name="이메일 알림" ui="토글" />
              <channel name="SMS 알림" ui="토글" />
            </notificationChannels>
          </subsection>
        </section>

        <section order="3" name="최근 실행 로그" position="우측 패널">
          <type>테이블</type>
          <columns>
            <column>일시</column>
            <column>규칙명</column>
            <column>결과</column>
          </columns>
        </section>
      </structure>

      <keyInteractions>
        <interaction>규칙 블록 드래그 앤 드롭</interaction>
        <interaction>토글 스위치 즉시 반영</interaction>
        <interaction>임계값 슬라이더 실시간 업데이트</interaction>
      </keyInteractions>
    </screen>

    <screen id="adminAndUserManagement" name="시스템 관리">
      <image alt="시스템 관리">C:\Users\dbcdk.gemini\antigravity\mcp-cache\stitch\screen_33dd382b8f064dabb54ae29fd0b8bed0.png</image>

      <structure>
        <section order="1" name="상단 액션 바">
          <actions>
            <action variant="Primary" colorHex="#2563EB">사용자 초대</action>
            <action variant="Ghost">로그 내보내기</action>
          </actions>
        </section>

        <section order="2" name="좌측: 사용자 목록 테이블">
          <columns>
            <column type="Checkbox">[체크박스]</column>
            <column>사용자 (아바타 + 이름)</column>
            <column>이메일</column>
            <column>권한 (배지: 관리자/매니저/뷰어)</column>
            <column>최근 접속 (타임스탬프)</column>
            <column>상태 (활성/비활성)</column>
            <column>작업 (편집/삭제 아이콘)</column>
          </columns>
          <pagination>페이지네이션 하단 배치</pagination>
          <selectionInfo>선택된 사용자 수 표시</selectionInfo>
        </section>

        <section order="3" name="우측: 사용자 상세 정보 패널">
          <profileSection>
            <item>아바타 이미지</item>
            <item>사용자 이름</item>
            <item>권한 배지</item>
            <item>상태 토글 (활성/비활성)</item>
          </profileSection>

          <permissionMatrix>
            <type>체크박스 그리드</type>
            <rows label="시스템 모듈">
              <row>대시보드</row>
              <row>통관 관리</row>
              <row>에이전트</row>
              <row>관리자</row>
            </rows>
            <columns label="권한 유형">
              <column>읽기</column>
              <column>쓰기</column>
              <column>삭제</column>
              <column>관리</column>
            </columns>
            <bulkActions>
              <action>모두 선택</action>
              <action>해제</action>
            </bulkActions>
          </permissionMatrix>

          <saveAction>권한 저장</saveAction>
        </section>

        <section order="4" name="하단: 시스템 감사 로그">
          <layout>전체 너비 테이블</layout>
          <title>시스템 감사 로그</title>
          <columns>
            <column label="일시" format="YYYY-MM-DD HH:mm:ss" />
            <column label="사용자">이름</column>
            <column label="작업">로그인, 데이터 수정, 설정 변경 등</column>
            <column label="상세 내용">주요 변경 내역</column>
          </columns>
          <filters>
            <filter>사용자</filter>
            <filter>작업 유형</filter>
            <filter>날짜 범위</filter>
          </filters>
          <pagination>페이지네이션</pagination>
        </section>
      </structure>

      <rbac title="역할 기반 접근 제어 (RBAC)">
        <role name="관리자">모든 기능 접근, 사용자 관리, 시스템 설정 변경</role>
        <role name="매니저">데이터 조회, 수정, 일괄 작업, 리포트 내보내기</role>
        <role name="뷰어">데이터 조회만 가능 (읽기 전용)</role>
      </rbac>

      <keyFeatures>
        <feature name="사용자 초대">이메일 입력 + 역할 선택 → 초대 메일 발송</feature>
        <feature name="권한 매트릭스">체크박스로 세밀한 권한 조정</feature>
        <feature name="감사 로그">모든 중요 작업 기록 (수정 불가, 조회만 가능)</feature>
      </keyFeatures>
    </screen>
  </screenSpecifications>

  <developmentGuidelines id="developmentGuidelines">
    <recommendedStack>
      <item>Next.js 15 (App Router)</item>
      <item>TanStack Query (Server State)</item>
      <item>Zustand (Client State)</item>
      <item>TanStack Table + Virtualization</item>
      <item>Shadcn/ui</item>
      <item>TypeScript</item>
    </recommendedStack>

    <nextjsStructure title="Next.js 15 (App Router) 구조">
      <code language="text"><![CDATA[
src/
├── app/
│   ├── (dashboard)/
│   │   ├── layout.tsx          # 대시보드 공통 레이아웃
│   │   ├── page.tsx             # 통합 대시보드
│   │   ├── clearance/
│   │   │   └── page.tsx         # 통관 데이터 관리
│   │   ├── agents/
│   │   │   └── page.tsx         # 에이전트 설정
│   │   └── admin/
│   │       └── page.tsx         # 시스템 관리
│   ├── layout.tsx               # 루트 레이아웃
│   └── globals.css              # 전역 스타일
├── components/
│   ├── ui/                      # Shadcn/ui 컴포넌트
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   ├── table.tsx
│   │   ├── modal.tsx
│   │   └── drawer.tsx
│   ├── dashboard/               # 대시보드 컴포넌트
│   ├── clearance/               # 통관 관리 컴포넌트
│   ├── agents/                  # 에이전트 컴포넌트
│   └── admin/                   # 관리자 컴포넌트
├── lib/
│   ├── api/                     # API 클라이언트
│   ├── hooks/                   # Custom Hooks
│   ├── utils/                   # 유틸리티 함수
│   └── constants.ts             # 상수 정의
├── stores/                      # Zustand 스토어
│   ├── userStore.ts
│   └── uiStore.ts
└── types/                       # TypeScript 타입
    └── index.ts
      ]]></code>
    </nextjsStructure>

    <stateManagement>
      <tanstackQuery>
        <description>Server State</description>
        <code language="typescript"><![CDATA[
// 통관 데이터 조회 예시
export function useClearanceList(filters: FilterParams) {
  return useQuery({
    queryKey: ["clearance", "list", filters],
    queryFn: () => fetchClearanceList(filters),
    staleTime: 1000 * 60 * 5, // 5분
  });
}
        ]]></code>
      </tanstackQuery>

      <zustand>
        <description>Client State</description>
        <code language="typescript"><![CDATA[
// UI 상태 관리 예시
interface UIStore {
  sidebarOpen: boolean;
  drawerOpen: boolean;
  toggleSidebar: () => void;
  toggleDrawer: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  sidebarOpen: true,
  drawerOpen: false,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  toggleDrawer: () => set((state) => ({ drawerOpen: !state.drawerOpen })),
}));
        ]]></code>
      </zustand>
    </stateManagement>

    <tanstackTableVirtualization title="TanStack Table 구현 (가상화 포함)">
      <code language="typescript"><![CDATA[
import { useVirtualizer } from '@tanstack/react-virtual';
import { flexRender, getCoreRowModel, useReactTable } from '@tanstack/react-table';

export function ClearanceTable({ data, columns }: TableProps) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const { rows } = table.getRowModel();
  const parentRef = useRef<HTMLDivElement>(null);

  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 64, // 행 높이
    overscan: 10,
  });

  return (
    <div ref={parentRef} className="h-[600px] overflow-auto">
      {rowVirtualizer.getVirtualItems().map((virtualRow) => {
        const row = rows[virtualRow.index];
        return (
          <div key={row.id} className="table-row">
            {row.getVisibleCells().map((cell) => (
              <div key={cell.id} className="table-cell">
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
      ]]></code>
    </tanstackTableVirtualization>

    <shadcnUiSetup title="Shadcn/ui 컴포넌트 설정">
      <initCommand>
        <code language="bash"><![CDATA[
npx shadcn-ui@latest init
        ]]></code>
      </initCommand>

      <tailwindConfig>
        <code language="typescript"><![CDATA[
export default {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2563EB",
          light: "#3B82F6",
          dark: "#1D4ED8",
        },
        success: "#10B981",
        warning: "#F59E0B",
        error: "#EF4444",
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "8px",
      },
    },
  },
};
        ]]></code>
      </tailwindConfig>
    </shadcnUiSetup>

    <typeDefinitions title="TypeScript 타입 정의">
      <code language="typescript"><![CDATA[
// types/clearance.ts
export interface Clearance {
  id: string;
  importerName: string;
  customsBroker: string;
  status: "pending" | "in_progress" | "completed" | "error";
  submittedAt: string;
  processingTime: number; // 분 단위
}

export type ClearanceStatus = Clearance["status"];

export interface FilterParams {
  dateRange?: [Date, Date];
  status?: ClearanceStatus[];
  importer?: string;
  broker?: string;
}
      ]]></code>
    </typeDefinitions>

    <apiIntegrationPattern title="API 연동 패턴">
      <code language="typescript"><![CDATA[
// lib/api/clearance.ts
import { FilterParams, Clearance } from "@/types/clearance";

export async function fetchClearanceList(
  filters: FilterParams,
): Promise<{ data: Clearance[]; total: number }> {
  const params = new URLSearchParams();

  if (filters.dateRange) {
    params.append("startDate", filters.dateRange[0].toISOString());
    params.append("endDate", filters.dateRange[1].toISOString());
  }

  if (filters.status?.length) {
    params.append("status", filters.status.join(","));
  }

  const response = await fetch(`/api/clearance?${params}`);

  if (!response.ok) throw new Error("Failed to fetch clearance data");

  return response.json();
}
      ]]></code>
    </apiIntegrationPattern>

    <performanceOptimizationChecklist title="성능 최적화 체크리스트">
      <item>이미지 최적화: Next.js &lt;Image&gt; 컴포넌트 사용, WebP 포맷, Lazy Loading</item>
      <item>코드 분할: 차트 라이브러리는 next/dynamic 사용, 라우트별 자동 분할</item>
      <item>데이터 페칭: 서버 사이드 페이지네이션, 디바운스 적용 (검색 300ms, 필터 500ms)</item>
      <item>캐싱 전략: TanStack Query staleTime 5분, Static Generation 활용</item>
      <item>번들 크기 최적화: Tree Shaking, Bundle Analyzer 분석</item>
    </performanceOptimizationChecklist>
  </developmentGuidelines>

  <references id="references">
    <designResources title="디자인 리소스">
      <link href="https://tailwindcss.com/docs">Tailwind CSS</link>
      <link href="https://ui.shadcn.com">Shadcn/ui</link>
      <link href="https://www.radix-ui.com">Radix UI Primitives</link>
    </designResources>

    <developmentTools title="개발 도구">
      <link href="https://nextjs.org/docs">Next.js 15</link>
      <link href="https://tanstack.com/table/latest">TanStack Table</link>
      <link href="https://tanstack.com/query/latest">TanStack Query</link>
      <link href="https://github.com/pmndrs/zustand">Zustand</link>
    </developmentTools>

    <iconsAndCharts title="아이콘 및 차트">
      <link href="https://lucide.dev">Lucide Icons</link>
      <link href="https://recharts.org">Recharts</link>
      <link href="https://www.tremor.so">Tremor</link>
    </iconsAndCharts>
  </references>
</UiUxImplementationDetailSpec>
```
