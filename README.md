# RoboticUs Hub — robot card demo

로봇 한 대의 빌드(CAD·BOM·구매처) · 구동기 모델 · 시뮬레이션 모델 · 데이터를 한 장에 묶는 **로봇 카드**의 데모입니다. 첫 카드는 로보틱어스 레퍼런스 이족 로봇 `biped`(엔젤로보틱스 phact-401 × 12)입니다.

- `index.html` — 허브 첫 화면: 로봇 카드가 무엇인지, 올라온 로봇, 해커톤 로봇, 올리는 법
- `biped.html` — 로봇 페이지: 만들기(부품표·구매처) · 시뮬레이션(MuJoCo 모델 받기) · 데이터 형식 · 에이전트로 이어서 개발 · 빌드 기록
- `ui.js` — 공용 UI(아이콘, 해시 탭, 코드 복사, 진행 단계). `style.css`는 GitHub(Primer) 톤, 다크 모드 지원
- `viewer.js` — 3D 뷰어 (three.js + urdf-loader, 로컬 사본이라 오프라인에서도 동작)
- `biped_sim_v7-B.zip` — MuJoCo 모델. 원본 MJCF에 서 있는 높이(골반 z = 0.6165 m)만 더했다
- `card.json` — 카드 데이터. biped 저장소의 `config/robot.yaml`·`BOM.csv`와 CAD 버전 기록에서 `build_card.py`로 생성
- `robot/` — 시뮬레이션 모델(URDF + STL, v7-B)

로컬 실행: `python -m http.server` 후 `http://localhost:8000`

Vendor: three.js (MIT), urdf-loader (Apache-2.0).
