import { Metadata } from 'next';
import { personalInfo } from '@/data/profile/personal-info';
import { cookiePolicyData } from '@/data/legal/cookie-policy';
import CookiePolicyContent from './CookiePolicyContent';

export const metadata: Metadata = {
    title: `${cookiePolicyData.title} | ${personalInfo.name}`,
    description: cookiePolicyData.description,
    alternates: {
        canonical: cookiePolicyData.url,
    },
    openGraph: {
        title: `${cookiePolicyData.title} | ${personalInfo.name}`,
        description: cookiePolicyData.description,
        url: cookiePolicyData.url,
    },
    twitter: {
        title: `${cookiePolicyData.title} | ${personalInfo.name}`,
        description: cookiePolicyData.description,
    },
};

export default function CookiePolicy() {
    return <CookiePolicyContent />;
}
