import { Metadata } from 'next';
import { personalInfo } from '@/data/profile/personal-info';
import { accessibilityStatementData } from '@/data/legal/accessibility-statement';
import AccessibilityContent from './AccessibilityContent';

export const metadata: Metadata = {
    title: `${accessibilityStatementData.title} | ${personalInfo.name}`,
    description: accessibilityStatementData.description,
    alternates: {
        canonical: accessibilityStatementData.url,
    },
    openGraph: {
        title: `${accessibilityStatementData.title} | ${personalInfo.name}`,
        description: accessibilityStatementData.description,
        url: accessibilityStatementData.url,
    },
    twitter: {
        title: `${accessibilityStatementData.title} | ${personalInfo.name}`,
        description: accessibilityStatementData.description,
    },
};

export default function AccessibilityStatement() {
    return <AccessibilityContent />;
}
