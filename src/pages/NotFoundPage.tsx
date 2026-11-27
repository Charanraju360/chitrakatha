import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { PageTransition } from '@/components/PageTransition';
import { useDocumentHead } from '@/hooks/useDocumentHead';

export const NotFoundPage: React.FC = () => {
  useDocumentHead({
    title: 'Exhibition Room Not Found — CHITRAKATHA',
    description: 'The requested Chitrakatha exhibition page could not be found.',
    canonicalPath: '/404',
  });
  return (
    <Layout>
      <PageTransition>
        <section className="ck-container pt-36 pb-28 text-center max-w-2xl mx-auto space-y-6">
          <span className="ck-meta text-vermilion block">Exhibition Room 404</span>
          <h1 className="ck-heading-section text-charcoal">This story is not in our archive.</h1>
          <p className="ck-body">
            The page you are looking for may have moved to another exhibition room or does not
            exist yet.
          </p>
          <div className="pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-vermilion text-parchment px-6 py-3 text-xs uppercase tracking-[0.18em] font-medium hover:bg-indian-red transition-colors"
            >
              <ArrowLeft size={15} /> Return to Exhibition
            </Link>
          </div>
        </section>
      </PageTransition>
    </Layout>
  );
};
