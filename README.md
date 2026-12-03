# RoboticUs Hub — robot card demo

로봇 한 대의 빌드(CAD·BOM·구매처) · 구동기 모델 · 시뮬레이션 모델 · 데이터를 한 장에 묶는 **로봇 카드**의 데모입니다. 첫 카드는 로보틱어스 레퍼런스 이족 로봇 `biped`(엔젤로보틱스 phact-401 × 12)입니다.

- `index.html` — 카드 페이지 (three.js + urdf-loader, 로컬 사본이라 오프라인에서도 동작)
- `card.json` — 카드 데이터. biped 저장소의 `config/robot.yaml`·`BOM.csv`와 CAD 버전 기록에서 `build_card.py`로 생성
- `robot/` — 시뮬레이션 모델(URDF + STL, v7-B)

로컬 실행: `python -m http.server` 후 `http://localhost:8000`

Vendor: three.js (MIT), urdf-loader (Apache-2.0).
