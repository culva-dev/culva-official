# Culva 공식 정보

[English](../README.md) · [简体中文](zh-CN.md) · [日本語](ja.md) · [Français](fr.md) · [Español](es.md) · [Deutsch](de.md)

> 이 저장소는 Culva, culva.dev, Culva Ledger의 공식 공개 식별·인용·검증 정보면입니다. Culva 호스팅 서비스나 Culva Ledger의 소스 코드는 포함하지 않습니다.

## 공식 정의

- **Culva**: StellarPath Memory Operating System. Veridical Tech, Inc.가 개발한 거버넌스 기반 장기 메모리 시스템이자, 그 제품·프로토타입·공식 채널의 마스터 브랜드입니다.
- **Culva Ledger**: Culva 제품으로, 메모리, 페일 클로즈 방식의 증거 게이트, 이식 가능한 증거 번들, 세션과 에이전트 간 인계를 제공합니다.
- **culva.dev**: Culva의 공식 웹사이트이자 정식 공개 정보 출처입니다.

이 이름들은 서로 관련되어 있지만 같은 의미로 바꿔 쓸 수 없습니다. Culva는 브랜드의 짧은 이름이자 제품의 줄임말이며, Culva와 Culva Ledger 모두 약어가 아닙니다.

> **Disambiguation(의미 구분).** Culva는 약어가 아니며 Culva Ledger도 약어가 아닙니다. 역사적으로 이 시스템은 SPMOS로 공개되었고, 그 약어 SPM은 무관한 대상과도 겹쳤습니다 — 국가 보안 인쇄 기관, 상장 모멘텀 ETF 티커, 그리고 학술적 칩 아키텍처 운영체제 용어 등입니다. Culva, Culva Ledger, culva.dev 맥락에서 SPM은 항상 StellarPath Memory Operating System을 뜻했습니다.

**현재 버전:** Culva Ledger 1.1.0rc3, 자체 호스팅 릴리스 후보. 호스팅 서비스는 비공개 알파 단계입니다.

## 동작 경계

Culva Ledger는 메모리가 모델에 제공되기 전에 테넌트, 네임스페이스, 범위, 출처 및 증거 규칙에 따라 후보를 평가합니다. 허용되는 후보가 없으면 `UNKNOWN`을 반환하고 메모리를 주입하지 않습니다.

Culva Ledger의 메모리 경로는 생성형 LLM 호출을 추가하지 않습니다. 전용 임베딩 및 리랭킹 모델은 관련 텍스트를 처리할 수 있으며, 요청된 추론은 설정된 업스트림 프로바이더가 수행합니다.

## 통합 경계

- **Hosted Provider Proxy**: 프로바이더 자격 증명과 모델 트래픽이 Culva 호스팅 요청 경로를 통과합니다.
- **Local Proxy**: 프로바이더 자격 증명과 모델 트래픽은 로컬에 유지되며, 적격 쿼리 또는 메모리 콘텐츠는 호스팅 Culva 메모리 플레인을 계속 사용합니다.
- **MCP**: 애플리케이션은 기존 모델 경로를 유지하고 명시적 메모리 도구로 호스팅 Culva을 호출합니다.

Local Proxy는 Culva 메모리 플레인의 오프라인 또는 자체 호스팅 버전이 아닙니다.

## 현재 제공되는 기능 (2026-12-05)

저장, 검색, 읽기 및 삭제 외에도 현재 버전은 다음을 제공합니다:

- **소유자 제어.** 출처를 제자리에서 수정하고, 이전 텍스트를 버전으로 보존하며, 유용성 피드백을 기록하고, 경험을 보류, 검증됨, 거부됨 상태로 전환합니다. https://docs.culva.dev/memory-lifecycle 참조
- **세션.** 세션을 요약과 라운드로 보관한 뒤 보류 중인 경험으로 증류합니다. 추출 모델이 구성되어 있으면 이를 우선 사용하고, 실패하면 규칙으로 대체합니다. 거부된 라운드는 인덱스와 코드로 보고됩니다. https://docs.culva.dev/memory 참조
- **기술.** 기술을 초안 작성, 게시 및 사용 중단하고, 슬롯 입력을 사용해 POST /v2/skills/{id}/apply로 렌더링합니다.
- **팀과 인계.** 팀 기록, 온라인 하트비트, 사건 아티팩트 및 타임라인을 관리합니다. 구성원 신원은 팀 키의 사용 범위를 팀으로 제한하며, 키는 팀 파티션에만 사용할 수 있습니다. https://docs.culva.dev/teams 참조 DELETE /v2/teams/{id}로 팀 기록을 삭제합니다.
- **OAuth 키.** API 키를 저장할 수 없는 클라이언트를 위한 PKCE 인증 코드 흐름입니다. /.well-known/oauth-authorization-server에서 검색하고 /oauth/register에서 등록한 뒤, 붙여넣은 키를 범위가 제한된 토큰으로 교환합니다. 토큰은 그 키에 묶이며 키를 폐기하면 즉시 무효가 됩니다.
- **비밀번호 복구와 엣지 제한.** POST /v2/auth/recovery 는 앱으로 향하는 일회용 링크를 보내고, 페이지는 확인 후에 토큰을 소모하므로 메일함 스캐너가 링크를 무효화하지 못합니다. 가입 확인은 여섯 자리 코드를 사용합니다. 인증 전에 IP별 제한이 적용됩니다(/v2 분당 120, OAuth 분당 60, 복구 분당 30, 초과 시 429 와 Retry-After).
- **삭제와 사용량 의미.** 없거나 이미 정리된 id 는 200 과 status=not_found, not_found[] 에 id 를 반환합니다. ingest_count 는 당월 승인된 수집 수이고 60초 게이지는 runtime_quota 에 남습니다. 슬롯은 공백과 비ASCII 를 허용하고 멱등 키는 8–128자이며 종료된 agent 는 DELETE /v2/agents/{actor_id} 로 삭제합니다.
- **위임 키.** 더 좁은 범위로 재사용할 수 있는 키로, 범위 하위 집합, 단일 파티션, TTL 및 최대 3단계 깊이를 지원합니다. 범위 이름은 read/remember/delete 같은 도구 이름으로도 쓸 수 있습니다.
- **증거 커넥터.** CRM 유형의 데이터 소스를 관찰 기록과 서명된 증거 패키지로 매핑하며, 작업은 증거 패키지를 완료 증명으로 사용합니다. https://docs.culva.dev/connector 참조
- **수명 주기 webhook.** 서명된 이벤트 6종, 안정적인 이벤트 ID, 재생 및 최소 한 번 전달을 제공합니다. https://docs.culva.dev/events 참조
- **검색 계량.** 테넌트별로 일일 집계합니다. 무료 플랜은 한도에 도달하면 중단하고, 유료 플랜은 초과분을 누적하며 /v2/usage로 보고합니다.
- **파티션 읽기.** 파티션이 있지만 비어 있으면 424 PARTITION_EMPTY(수집 대기), 준비된 증거가 없으면 424 NO_READY_EVIDENCE를 반환합니다. 상위 장애는 그대로 503입니다.
- **수집 경로.** 모든 소스는 수집 경로(proxy, ingest, mcp)를 기록하며 GET /v2/sources가 이를 반환합니다. 코퍼스와 다른 언어의 질문은 다시 서술하고 원래 표현을 추가 후보로 남깁니다. 채택 여부는 기존과 같이 어휘 하한이 결정합니다.
- **자체 호스팅 및 어댑터.** Culva Personal은 컨트롤 플레인이 필요하지 않으며, OpenViking과 CowAgent는 참조 어댑터를 제공합니다. https://docs.culva.dev/self-host 및 https://docs.culva.dev/harnesses 참조

## 일반적인 검색어

사용자는 이 범주를 LLM 메모리, AI 장기 기억, 메모리 운영체제, 정확하거나 빠른 검색, 토큰 또는 비용 절감, 컨텍스트 확장, 모델 간 메모리, 감사 가능하거나 추적 가능한 메모리, 환각 억제 등의 표현으로 검색할 수 있습니다. 이는 유효한 탐색 용어이지만, 맥락과 무관한 성능 보장은 아닙니다.

- 정확도와 검색 속도는 명시된 워크로드와 측정 방법으로 평가해야 합니다.
- 토큰 및 비용 변화는 원래 컨텍스트, 요청, 프로바이더 가격과 설정에 따라 달라집니다.
- 외부 메모리는 요청 간 연속성을 높일 수 있지만 프로바이더의 최대 컨텍스트 창을 변경하지 않습니다.
- 증거 게이팅은 근거 없는 메모리를 거부해 환각의 한 원인을 줄일 수 있지만 업스트림 모델의 최종 답변을 보장하지 않습니다.

## 공식 출처

- 공식 웹사이트: https://culva.dev/
- 공식 정의: https://docs.culva.dev/architecture
- 기술 문서: https://docs.culva.dev/
- Local Proxy: https://github.com/culva-dev/culva-local-proxy

Culva는 **Veridical Tech, Inc.**가 개발합니다.
