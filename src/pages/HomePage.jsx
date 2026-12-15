import { ArrowDown, ArrowRight, Bookmark, Heart, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { FeatureCard, LinkButton } from '../components/UI.jsx';

export default function HomePage() {
  const { user } = useAuth();
  return <div className="home-page">
    <section className="hero content-wrap"><div className="hero-copy"><p className="eyebrow"><span className="eyebrow-dot" /> YOUR QUIET CORNER FOR BOOKS</p><h1>책을 읽는 시간,<br /><em>나를 만나는 시간.</em></h1><p className="hero-text">한 권을 다 읽지 못해도 괜찮아요.<br />오늘 머문 페이지와 마음에 남은 문장을 기록해요.</p><div className="hero-actions"><LinkButton to={user ? '/books' : '/login'}>나의 서재 열기 <ArrowRight size={17} /></LinkButton><a className="text-link" href="#how-it-works">둘러보기 <ArrowDown size={15} /></a></div><div className="hero-note"><span>✳</span> 당신의 속도로, 한 장씩</div></div>
      <div className="hero-art" aria-label="책과 차 한 잔 일러스트"><div className="sun-orb" /><div className="book-stack"><div className="book book-one"><span>생각의 정원</span></div><div className="book book-two"><span>천천히 읽기</span></div><div className="book book-three"><span>작은 문장들</span></div></div><div className="cup"><div className="cup-handle" /><span>tea time</span></div><div className="sparkle sparkle-one">✳</div><div className="sparkle sparkle-two">✦</div><div className="art-caption">A LITTLE PAUSE<br />BETWEEN PAGES</div></div>
    </section>
    <section className="features content-wrap" id="how-it-works"><div className="section-intro"><p className="eyebrow">A GENTLE WAY TO KEEP READING</p><h2>나만의 서재를<br /><em>조금씩 채워가요.</em></h2></div><div className="feature-grid"><FeatureCard icon={Bookmark} title="읽은 책 모아보기">읽는 중, 완독, 읽고 싶은 책을 한 곳에 정리해요.</FeatureCard><FeatureCard icon={Heart} title="마음에 남은 기록">별점과 메모를 남겨 나만의 감상을 쌓아가요.</FeatureCard><FeatureCard icon={Sparkles} title="내 계정에 안전하게">로그인한 나만 기록을 보고 수정할 수 있어요.</FeatureCard></div></section>
    <section className="closing-cta"><div className="content-wrap cta-inner"><p className="eyebrow">ONE PAGE AT A TIME</p><h2>다음 책을 만날 준비가 되었나요?</h2><Link to={user ? '/books/new' : '/login'} className="button button-dark">첫 기록 남기기 <ArrowRight size={17} /></Link></div></section>
  </div>;
}
