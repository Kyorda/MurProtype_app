import dynamic from 'next/dynamic';

const KyordaApp = dynamic(() => import('../components/KyordaApp'), { ssr: false });

export default function Home() {
  return <KyordaApp />;
}
