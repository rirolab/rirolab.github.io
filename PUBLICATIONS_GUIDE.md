---
published: false
---

# RIRO Lab 논문 등록 가이드

새 논문은 [공통 데이터 파일](_data/research_papers.yml)에 한 번만 등록합니다. 이 파일은 Publications와 Research가 함께 읽습니다. Publications의 연도별 목록, 논문 수, 검색과 필터는 자동으로 갱신됩니다. HTML이나 JavaScript는 수정할 필요가 없습니다.

## 국내 논문과 국제 논문 구분

국내 논문은 같은 파일에 `scope: domestic`을 넣습니다. 생략하면 국제 논문 목록에 표시됩니다. 두 목록에서 고유 키를 중복 사용하지 않습니다. 아래는 기존 국내 논문의 최소 입력 예시입니다.

```yaml
insertion-reset:
  scope: domestic
  title: "Automated Reset System for Real-world Shallow Depth-Insertion Policy Learning"
  authors: "Seunghyuk Hyun, Minwoo Cho, Daehyung Park"
  type: "conference"
  year: 2025
  venue: "ICROS"
  publisher: "Institute of Control, Robotics and Systems (ICROS)"
  links:
    PDF: "https://www.dbpia.co.kr/pdf/pdfView.do?nodeId=NODE12313710"
```

[국내 논문 목록](http://127.0.0.1:4000/publication/domestic/)에서 연도와 학회를 선택해 확인합니다. 이미지, 영상, 링크와 심사 상태는 두 목록에 동일하게 적용됩니다.

## 1. 등록 전 확인

1. 제목, 첫 저자, 프로젝트명, arXiv 번호로 기존 항목을 검색합니다. 학회 발표 전후에 제목이 바뀌어도 같은 연구라면 기존 항목을 갱신합니다.
2. 새 항목이면 영문 소문자와 하이픈으로 짧은 고유 키를 정합니다. 맨 앞의 키가 논문 ID와 링크의 일부입니다. 기존 키와 `anchor`는 유지합니다.
3. 공백 2칸으로 들여쓰고 탭은 쓰지 않습니다. 제목·저자·날짜·주소는 큰따옴표로 묶습니다. 동일 키가 이미 있으면 YAML이 기존 값을 덮어쓸 수 있습니다.

## 2. 실제 예시

다음은 기존 `c2f` 항목입니다. 그대로 중복 등록하지 마세요.

```yaml
c2f:
  title: "C2F-SPACE: Coarse-to-Fine Space Grounding for Spatial Instructions using Vision-Language Models"
  authors: "Nayoung Oh, Dohyun Kim, Junhyeong Bang, Rohan Paul, Daehyung Park"
  type: "journal"
  year: 2026
  venue: "ISR"
  publisher: "Intelligent Service Robotics (ISR)"
  thumbnail: "/assets/publications/c2f.webp"
  image: "/assets/research/2025_IJCNLP_C2F.png"
  size: [938, 511]
  url: "https://arxiv.org/abs/2511.15333"
  links:
    Paper: "https://link.springer.com/article/10.1007/s11370-026-00729-y"
    Code: "https://github.com/rirolab/C2F-Space"
```

- 정식 출판 논문에는 키, `title`, `authors`, `type`, `year`, `venue`를 입력합니다. `type`은 `journal` 또는 `conference`입니다. 출판 후에는 `status`를 생략해도 됩니다.
- `authors`는 원문의 순서를 그대로 복사합니다. 공동 기여는 원문에서 확인한 경우에만 이름에 별표를 붙이고 설명도 함께 적습니다.
- `venue`에는 기존 표기와 일치하는 약칭을 사용합니다. `publisher`에는 전체 학회·저널명을 적으면 정식 명칭으로도 검색됩니다. Research에 이미 연결된 항목에는 이 필드를 유지합니다.
- `year`는 정수입니다. 공식 자료에서 월일까지 확인한 경우에만 `date: "2026-09-16"` 형식으로 추가합니다. 같은 연도에서 날짜가 있는 논문은 최신순, 날짜가 없는 논문은 그 뒤에 파일 순서대로 표시됩니다. 파일명이나 투고 예정 학회에서 연도를 추정하지 않습니다.
- 수상과 결선 진출은 [수상 등록 가이드](AWARDS_GUIDE.md)에 따라 `_data/awards.yml`에 논문 키를 연결합니다. 구두 발표는 `note`에, 별도 트랙은 `track`에 기록합니다.

## 3. 심사 중, 프리프린트, 채택 및 출판

공개가 허용된 정보만 게시합니다. 아래 예시는 현재 심사 중인 항목의 최소 정보입니다.

```yaml
foresight:
  title: "ForeSight: Autoregressive Plan Monitoring for Efficient Long-Horizon Replanning and Execution"
  authors: "Jisang Park, Gyungjin Eo, Jeong Min Lee, Jun Park, Yeseung Kim, Daehyung Park"
  type: "journal"
  status: "under-review"
```

| 단계 | 같은 항목에서 변경할 사항 |
| --- | --- |
| 심사 중 | `status: "under-review"`. 공개된 연도가 없으면 `year`를 생략합니다. 연도와 관계없이 목록 맨 위의 Under Review에 표시됩니다. |
| 프리프린트 | `type: "preprint"`, `status: "preprint"`를 사용합니다. 공개 연도와 실제 arXiv 주소를 추가합니다. 심사 중인 원고에 arXiv만 추가할 때는 심사 상태를 그대로 유지해도 됩니다. |
| 채택 | `status: "accepted"`로 바꾸고 `type`을 `journal` 또는 `conference`로 변경합니다. 확정된 학회명과 연도만 반영합니다. |
| 정식 출판 | `status`를 삭제하거나 `published`로 바꿉니다. 최종 제목, 저자, 학회, 연도, 날짜, 원문 링크와 수상 여부를 확인합니다. 기존 arXiv는 유지합니다. |

기존 키를 바꾸거나 동일 논문을 따로 추가하면 이전 주소와 Research의 논문 연결이 깨질 수 있습니다.

## 4. 논문 링크와 BibTeX

`links` 아래에 실제 주소가 있는 항목만 추가합니다. 지원하는 키는 `Paper`, `arXiv`, `PDF`, `Project`, `Code`, `Video`입니다. 임시 주소, 빈 문자열, 다른 논문에서 복사한 링크를 남기지 마세요.

- `PDF`와 `arXiv`는 모두 `e-Print`로 표시됩니다. 데이터에는 원본 형식에 맞는 키를 사용합니다.
- `Project`와 `Code`를 모두 등록하면 목록에는 `Project`만 표시됩니다. 프로젝트 페이지가 없으면 `Code`가 표시됩니다.

- `doi`는 `10.`으로 시작하는 식별자만 적습니다. Paper 주소가 없을 때 DOI 링크를 만듭니다.
- Research에서 공유하는 `url`은 원문 또는 arXiv, `open_url`은 공개 PDF 또는 arXiv입니다. 이 두 필드에 이미 있는 주소는 `links`에 중복 입력하지 않습니다. Research는 `open_url`을 우선합니다.
- `bibtex: |-` 다음 줄부터 공식 출판처가 제공하는 항목 전체를 공백 4칸으로 들여쓰기 합니다. 실제 예시는 `references`를 참조하세요. 학회 개최 연도와 논문집 발행 연도, 저자 순서가 다르면 확인 전까지 생략합니다. 복사가 차단된 브라우저에서는 텍스트가 직접 선택됩니다.

## 5. 이미지 및 영상

이미지가 없으면 미디어 필드를 생략합니다. 이미지 하나만 있는 경우 `thumbnail`에 저장소 루트 기준 경로를 적습니다. 별도의 고화질 원본은 `image`에 넣습니다. `size`는 원본 비율을 유지하기 위한 [너비, 높이]입니다.

영상 예시로 기존 DiSPo의 미디어 필드는 다음과 같습니다.

```yaml
  thumbnail: "/assets/research/2025_CoRL_DisPo.gif"
  video: "/assets/video/dispo.mp4"
  poster: "/assets/video/dispo.webp"
  size: [426, 240]
```

`video`는 로컬 MP4 미리보기이고 `links.Video`는 YouTube 등 외부 영상입니다. 영상에는 정지 포스터를 함께 제공합니다. 애니메이션 GIF를 그대로 표시하면 자동 정지나 모션 축소가 적용되지 않으므로 원본은 보관하고 MP4와 정지 포스터를 만듭니다.

저장소 루트에서 FFmpeg로 변환할 때는 아래의 경로와 이름을 새 자료에 맞게 바꿉니다.

```bash
ffmpeg -i assets/research/demo.gif -an -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" -c:v libx264 -pix_fmt yuv420p -crf 23 -movflags +faststart assets/video/publications/demo.mp4
ffmpeg -i assets/video/publications/demo.mp4 -frames:v 1 -quality 88 assets/video/publications/demo.webp
```

## 6. 등록 후 확인

```bash
bundle exec jekyll build
bundle exec jekyll serve
```

[로컬 Publications](http://127.0.0.1:4000/publication/international)에서 연도별 개수, 약칭 검색, 저자명, 필터, 확대 보기와 각 링크를 확인합니다. 예를 들어 `?q=DiSPo&year=2026&type=conference&venue=ICRA`는 DiSPo 한 편을 표시합니다. 고유 주소는 `#c2f`처럼 키를 사용합니다. 기존 항목에 `anchor`가 있을 때는 그 값이 우선입니다.

공유 논문을 변경했다면 Research의 기존 링크도 확인합니다. 새로 추가한 이미지, MP4와 포스터가 Git에 포함됐는지 확인합니다.
