import Button from '../components/ui/Button.jsx';
import PageHeading from '../components/ui/PageHeading.jsx';
import { usePageTitle } from '../hooks/usePageTitle.js';

export default function NotFoundPage() {
  usePageTitle('페이지를 찾을 수 없음');

  return (
    <div className="page page--inner shell">
      <PageHeading
        kicker="404 / NOT FOUND"
        title="페이지를 찾을 수 없습니다."
        description="주소가 바뀌었거나 잘못 입력되었을 수 있습니다."
      >
        <Button to="/">처음으로 가기</Button>
      </PageHeading>
    </div>
  );
}
