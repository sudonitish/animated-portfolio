import { Metadata } from 'next';
import { personalInfo } from '@/data/profile/personal-info';
import { privacyPolicyData } from '@/data/legal/privacy-policy';
import PrivacyPolicyContent from './PrivacyPolicyContent';

export const metadata: Metadata = {
  title: `${privacyPolicyData.title} | ${personalInfo.name}`,
  description: privacyPolicyData.description,
  alternates: {
    canonical: privacyPolicyData.url,
  },
  openGraph: {
    title: `${privacyPolicyData.title} | ${personalInfo.name}`,
    description: privacyPolicyData.description,
    url: privacyPolicyData.url,
  },
  twitter: {
    title: `${privacyPolicyData.title} | ${personalInfo.name}`,
    description: privacyPolicyData.description,
  },
};

export default function PrivacyPolicy() {
  return <PrivacyPolicyContent />;
}
