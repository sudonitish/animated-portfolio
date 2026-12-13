import { personalInfo } from '@/data/profile/personal-info';
import { SITE_URL } from '@/data/config/constants';

export default function Meta() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    "@id": `${SITE_URL}#${personalInfo.name.toLowerCase().replaceAll(/\s+/g, '-')}`,
    name: personalInfo.name,
    jobTitle: personalInfo.title,
    description: personalInfo.about,
    image: `${SITE_URL}/icon-512x512.png`,
    url: SITE_URL,
    sameAs: [
      personalInfo.contact.find(c => c.type === 'github')?.link,
      personalInfo.contact.find(c => c.type === 'linkedin')?.link,
      personalInfo.contact.find(c => c.type === 'instagram')?.link,
    ].filter(Boolean),
    knowsAbout: personalInfo.skills,
    ...(personalInfo.experience?.[0]?.company && {
      worksFor: {
        "@type": "Organization",
        name: personalInfo.experience[0].company,
      },
    }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
