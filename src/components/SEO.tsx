import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
}

export default function SEO({ title, description }: SEOProps) {
  const siteName = 'СШОР «Дельфин» — Хабаровск';
  const fullTitle = title ? `${title} | ${siteName}` : siteName;
  const defaultDesc = 'Спортивная школа олимпийского резерва «Дельфин» в Хабаровске. Плавание, водное поло, гребля на байдарках и каноэ, парусный спорт. Запись на занятия.';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description || defaultDesc} />
    </Helmet>
  );
}
