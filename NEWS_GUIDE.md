---
published: false
---

# RIRO Lab 뉴스 등록 방법

[_data/news.yml](_data/news.yml)에 한 번만 추가하면 [메인페이지](http://127.0.0.1:4000/)에는 최신 8건이, [전체 뉴스](http://127.0.0.1:4000/news/newslist)에는 모든 소식이 연도별로 표시됩니다. 연도별 건수와 바로가기도 자동으로 갱신됩니다.

## 일반 뉴스

아래는 이미 등록된 예시입니다. 새 소식은 파일 맨 위에 같은 형식으로 추가하세요. 날짜와 본문을 큰따옴표로 감싸고 들여쓰기에는 탭 대신 공백 두 칸을 사용합니다.

```yaml
- date: "2026-11-08"
  text: "Prof. Park provides an invited talk at NUS Robotics Seminar."
```

- 날짜는 게시일을 `YYYY-MM-DD`로 입력합니다. 같은 날짜의 소식은 파일 순서대로 표시됩니다.
- 과거 기록에서 월이나 연도까지만 알면 `"2024-02"` 또는 `"2024"`로 입력합니다. 연도만 있는 소식은 해당 연도의 날짜가 있는 소식 뒤에 표시됩니다. 연도를 모르면 `date: ""`로 두면 Earlier news에 표시됩니다.
- 본문에 링크를 넣을 때는 `[PhyRC Challenge](https://emprise.cs.cornell.edu/phyrc/challenge-2027/)`처럼 씁니다. 본문에 큰따옴표가 필요하면 `\"`로 입력합니다.

## 여러 매체가 같은 연구를 보도한 경우

한 항목의 `coverage` 아래에 매체명과 기사 주소를 추가합니다. 아래는 실제 DiSPo 보도 중 두 건만 발췌한 예시입니다.

```yaml
- date: "2026-06-24"
  text: "Our DiSPo work received widespread media coverage."
  coverage:
    - name: "연합뉴스"
      url: "https://www.yna.co.kr/view/AKR20260624081900063?input=1195m"
    - name: "헤럴드경제"
      url: "https://biz.heraldcorp.com/article/10786508?ref=naver"
```

처음 세 건은 항상 보입니다. 네 번째부터는 펼치기로 표시되며 매체명을 검색하면 해당 목록이 열립니다. 같은 매체라도 기사 주소가 다르면 각각 등록할 수 있습니다.

## 게시 전 확인

`bundle exec jekyll serve`로 로컬 서버를 실행하고 메인과 전체 뉴스에서 날짜, 본문, 링크를 확인합니다. 전체 뉴스에서 검색과 연도별 이동도 확인합니다. Awards 페이지의 수상 목록은 별도로 관리합니다.
