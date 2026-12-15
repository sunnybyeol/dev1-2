import { Link } from 'react-router-dom';
import { StatePanel } from '../components/UI.jsx';

export default function NotFoundPage() {
  return <div className="content-wrap page-content"><StatePanel kind="empty" title="이 페이지를 찾을 수 없어요" message="주소를 확인하거나 서재 첫 화면으로 이동해 주세요." action={<Link className="button button-primary" to="/">처음으로</Link>} /></div>;
}
