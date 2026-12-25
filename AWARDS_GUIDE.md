---
published: false
---

# RIRO Lab 수상 등록 가이드

[수상 데이터](_data/awards.yml)에 목록 항목을 추가합니다. [Awards & Honors](/news/awards)와 Publications의 수상 배지가 함께 갱신됩니다. 아래 예시는 기존 기록에서 가져왔으므로 같은 항목을 다시 추가하지 마세요.

## 등록 순서

1. 학회 공지나 상장에서 수상명, 연도, 수상자, 수상 또는 결선 여부를 확인합니다. 기존 `id`와 논문 키를 검색해 중복을 피합니다.
2. 고유한 영문 소문자·숫자·하이픈 `id`, `category`(international 또는 domestic), `status`(winner 또는 finalist)를 입력합니다. 결선은 제목에 Finalist를 붙이지 않습니다. 두 페이지가 상태에 따라 표시합니다.
3. 공식 영문명은 `title`, 국문명은 `title_ko`에 넣습니다. 국내 수상의 공식 영문명이 불분명하면 국문명만 씁니다. 기존 Publications의 짧은 배지 문구가 별도로 필요할 때만 `publication_label`을 추가합니다.
4. 논문 수상은 [논문 데이터](_data/research_papers.yml)의 최상위 키를 `publication_id`에 넣습니다. 논문이 없으면 [논문 등록 가이드](PUBLICATIONS_GUIDE.md)를 먼저 확인하세요. 연도와 기관은 논문의 `year`, `publisher`에서 가져옵니다. 시상 연도나 기관 표기가 다르면 `year`, `organization`으로 지정합니다.
5. 수상자를 직접 표시하려면 `recipients`에 명단을 한 문자열로 기록합니다. 생략하면 논문 저자를 공동 제1저자 표시와 원래 순서 그대로 Authors로 표시합니다. 개인 수상은 논문 키 없이 연도, 기관, 수상자를 직접 입력합니다.
6. 각 분야에서 연도는 최신순이며 같은 해에는 파일 순서대로 나옵니다. 선택 사항인 `official_url`에는 해당 수상을 확인할 수 있는 공지 주소를 넣습니다.

## 국제 논문상과 사진

사진은 `assets/award/`에 원본 비율로 저장합니다. `size`는 픽셀 단위의 [너비, 높이]이며 `alt`에는 행사와 사진 내용을 적습니다. 사진이 없으면 세 필드를 모두 생략합니다.

```yaml
- id: icra-2023
  category: international
  status: winner
  title: Outstanding Planning Paper Award
  publication_id: rlitg
  official_url: https://www.ieee-ras.org/ras-congratulates-the-honorees-at-the-icra-2023-awards-ceremony/
  image: /assets/award/icra_2023.jpg
  size: [1280, 960]
  alt: ICRA 2023 ceremony with the winning planning paper projected above the stage
```

## 국내 학생 논문상과 수상자 직접 표기

```yaml
- id: icros-2025
  category: domestic
  status: winner
  title_ko: 학부생논문상
  publication_label: Best Undergraduate Paper Award
  organization: 제어로봇시스템학회 (ICROS)
  publication_id: insertion-reset
  recipients: Seunghyuk Hyun et al.
```

## 개인 연구상

```yaml
- id: google-scholar-2022
  category: international
  status: winner
  title: Google Research Scholar Award
  organization: Google
  year: 2022
  recipients: Daehyung Park
  official_url: https://research.google/programs-and-events/research-scholar-program/recipients/?filtertab=2022
```

## 복수 연도 학생 과제상

수상 정보가 같을 때만 `year` 대신 `years`에 실제 연도를 나열합니다. 연도마다 수상자나 사진이 다르면 고유한 ID로 각각 등록합니다.

```yaml
- id: becs-student-project
  category: domestic
  status: winner
  title_ko: 학생주도 창의자율과제 우수상
  organization: 빅데이터 엣지 클라우드서비스 연구센터
  years: [2025, 2023, 2022, 2021]
```

## 논문상 결선

```yaml
- id: icra-2022
  category: international
  status: finalist
  title: Outstanding Navigation Paper Award
  publication_label: Outstanding Navigation Award
  publication_id: confidence
  image: /assets/award/icra_2022.jpg
  size: [1754, 1275]
  alt: ICRA 2022 Outstanding Navigation Paper Award finalist certificate for Daehyung Park
```

## 확인

`bundle exec jekyll serve`를 실행하고 [로컬 Awards](http://127.0.0.1:4000/news/awards)에서 연도, 제목, 수상자, 결선 표시를 확인합니다. Publication을 눌러 해당 논문과 배지가 정확한지 확인합니다. 논문 키를 잘못 입력하면 연도와 연결이 누락될 수 있습니다. 사진은 Tab과 Enter로 열고 Esc로 닫아 확인합니다.
