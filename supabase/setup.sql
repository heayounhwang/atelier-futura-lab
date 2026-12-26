-- ATELIER FUTURA LAB: 실험 기록 테이블
-- Supabase 대시보드의 SQL Editor에 전체를 붙여 넣고 Run을 누르세요.
-- 여러 번 실행해도 기존 기록은 지워지지 않습니다.

-- 1. 테이블
create table if not exists public.experiments (
  id         bigint generated always as identity primary key,
  title      text not null check (char_length(title) between 1 and 100),
  category   text not null check (category in ('pattern', 'fashion-ai', 'business-ai')),
  status     text not null default 'planned' check (status in ('planned', 'in-progress', 'done')),
  question   text not null check (char_length(question) between 1 and 2000),
  conditions text not null default '' check (char_length(conditions) <= 2000),
  judgment   text not null default '' check (char_length(judgment) <= 2000),
  result     text not null default '' check (char_length(result) <= 2000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. 권한
-- 새 테이블은 권한을 직접 줘야 웹사이트에서 읽고 쓸 수 있습니다.
grant select, insert, update, delete on public.experiments to anon, authenticated;

-- 3. 접근 규칙
-- 지금은 로그인 없이 누구나 조회, 등록, 수정, 삭제할 수 있습니다.
-- 로그인 기능을 추가할 때 이 규칙을 바꾸면 쓰기를 제한할 수 있습니다.
alter table public.experiments enable row level security;

do $$
begin
  create policy "experiments_open_access" on public.experiments
    for all to anon, authenticated using (true) with check (true);
exception
  when duplicate_object then null; -- 이미 만든 규칙이 있으면 넘어갑니다.
end
$$;

-- 4. 첫 기록
-- 테이블이 비어 있을 때만 들어갑니다.
insert into public.experiments (title, category, status, question, conditions, created_at, updated_at)
select seed.title, seed.category, seed.status, seed.question, seed.conditions,
       now() - seed.age, now() - seed.age
from (
  values
    (
      '프린세스 라인 페플럼 패턴',
      'pattern',
      'in-progress',
      '허리에 가로 절개를 넣지 않고, 세로 절개선만으로 페플럼의 볼륨을 만들 수 있을까?',
      E'인스타그램 @yigelila_studio 릴스에서 관찰한 실루엣을 바탕으로 만든 가봉용 재현안입니다.\n완성 가슴둘레 90cm, 허리둘레 68cm, 허리에서 겉단까지 24cm.\n패널 6종 11장. 아직 실제 원단으로 가봉하지 않았습니다.',
      interval '1 minute'
    ),
    (
      '패턴 수정 전후, 판단의 이유',
      'pattern',
      'planned',
      '가봉에서 드러난 문제를 고칠 때, 어떤 선을 왜 바꿔야 할까?',
      '체형, 소재, 제작 조건을 함께 기록하고 수정한 패턴과 재가봉 결과를 같은 조건으로 비교합니다.',
      interval '2 minutes'
    ),
    (
      'AI 디자인을 제작의 관점에서 읽기',
      'fashion-ai',
      'planned',
      '생성된 이미지에서 실제 제작에 필요한 정보는 무엇이 빠져 있을까?',
      '같은 디자인 과제, 모델과 버전, 프롬프트와 생성 조건.',
      interval '3 minutes'
    ),
    (
      '상품 설명 초안, 무엇을 확인해야 할까?',
      'business-ai',
      'planned',
      'AI로 만든 상품 설명에서 사람이 반드시 확인해야 하는 정보는 무엇일까?',
      '동일한 상품 정보로 만든 AI 초안과 사람이 검토한 수정본.',
      interval '4 minutes'
    )
) as seed (title, category, status, question, conditions, age)
where not exists (select 1 from public.experiments);
