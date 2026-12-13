import { personalInfo } from '../profile/personal-info';

export const privacyPolicyData = {
    title: "Privacy Policy",
    description: "Privacy Policy detailing the collection, use, and protection of data on this demo portfolio website.",
    url: "/privacy-policy",
    sections: [
        {
            heading: "1. Introduction",
            content: [
                `Welcome to the portfolio website of ${personalInfo.name} ("we," "our," or "us"). We are committed to protecting your privacy and ensuring you have a positive experience on our website. This Privacy Policy applies to our website and explains how we collect, use, and share information about you.`
            ]
        },
        {
            heading: "2. Information We Collect",
            content: [
                "We do not collect personal information directly from users unless you voluntarily provide it (e.g., by contacting us via email). However, we use third-party services that may collect certain technical data:"
            ],
            list: [
                "<strong>Cloudflare:</strong> We use Cloudflare for performance, security, and reliability. Cloudflare may collect information such as your IP address, system configuration information, and other information about traffic to and from the website.",
                "<strong>Google Search Console:</strong> We use Google Search Console to monitor and maintain our site's presence in Google Search results. This helps us understand how users find our website."
            ]
        },
        {
            heading: "3. How We Use Information",
            content: [
                "Any information collected is used solely for the purpose of operating, maintaining, and improving the website. We do not sell, trade, or otherwise transfer your information to outside parties."
            ]
        },
        {
            heading: "4. Cookies and Tracking Technologies",
            content: [
                "This website may use cookies and similar tracking technologies to enhance your experience. For detailed information about the cookies we use, please see our Cookie Policy."
            ]
        },
        {
            heading: "5. Your Data Protection Rights (GDPR & CCPA)",
            content: [
                "Depending on your location, you may have the following rights regarding your personal data:"
            ],
            list: [
                "<strong>The right to access</strong> – You have the right to request copies of your personal data.",
                "<strong>The right to rectification</strong> – You have the right to request that we correct any information you believe is inaccurate.",
                "<strong>The right to erasure</strong> – You have the right to request that we erase your personal data, under certain conditions.",
                "<strong>The right to restrict processing</strong> – You have the right to request that we restrict the processing of your personal data.",
                "<strong>The right to object to processing</strong> – You have the right to object to our processing of your personal data.",
                "<strong>The right to data portability</strong> – You have the right to request that we transfer the data that we have collected to another organization, or directly to you.",
                "<strong>CCPA Specifics</strong> – We do not sell your personal information. consumers have the right to request that we disclose what personal information we collect, use, disclose, and sell."
            ]
        },
        {
            heading: "6. Third-Party Links",
            "content": [
                "Our website contains links to other websites (e.g., GitHub, LinkedIn, project demos). We are not responsible for the privacy practices or content of these third-party sites."
            ]
        },
        {
            heading: "7. Contact Us",
            "content": [
                "If you have any questions about this Privacy Policy, please contact us at:"
            ]
        }
    ]
};
