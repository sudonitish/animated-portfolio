import { Metadata } from 'next';
import { personalInfo } from '@/data/profile/personal-info';
import { termsOfServiceData } from '@/data/legal/terms-of-service';
import TermsContent from './TermsContent';

export const metadata: Metadata = {
    title: `${termsOfServiceData.title} | ${personalInfo.name}`,
    description: termsOfServiceData.description,
    alternates: {
        canonical: termsOfServiceData.url,
    },
    openGraph: {
        title: `${termsOfServiceData.title} | ${personalInfo.name}`,
        description: termsOfServiceData.description,
        url: termsOfServiceData.url,
    },
    twitter: {
        title: `${termsOfServiceData.title} | ${personalInfo.name}`,
        description: termsOfServiceData.description,
    },
};

export default function TermsOfService() {
    return <TermsContent />;
}
