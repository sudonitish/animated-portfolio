import { personalInfo } from '../profile/personal-info';

export const termsOfServiceData = {
    title: "Terms of Service",
    description: "Terms of Service and legal agreements governing the use of this demo portfolio website.",
    url: "/terms-of-service",
    sections: [
        {
            heading: "1. Acceptance of Terms",
            content: [
                "By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by these terms, please do not use this site."
            ]
        },
        {
            heading: "2. Intellectual Property",
            content: [
                `All content on this website, including text, graphics, logos, images, and code, is the property of ${personalInfo.name} or its content suppliers and is protected by international copyright laws. The compilation of all content on this site is the exclusive property of ${personalInfo.name}.`
            ]
        },
        {
            heading: "3. Use License",
            content: [
                "Permission is granted to temporarily download one copy of the materials (information or software) on this website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:"
            ],
            list: [
                "modify or copy the materials;",
                "use the materials for any commercial purpose, or for any public display (commercial or non-commercial);",
                "attempt to decompile or reverse engineer any software contained on this website;",
                "remove any copyright or other proprietary notations from the materials; or",
                "transfer the materials to another person or 'mirror' the materials on any other server."
            ]
        },
        {
            heading: "4. Disclaimer",
            content: [
                `The materials on this website are provided 'as is'. ${personalInfo.name} makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties, including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.`
            ]
        },
        {
            heading: "5. Limitations",
            content: [
                `In no event shall ${personalInfo.name} be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on this website.`
            ]
        },
        {
            heading: "6. Revisions and Errata",
            content: [
                `The materials appearing on this website could include technical, typographical, or photographic errors. ${personalInfo.name} does not warrant that any of the materials on its website are accurate, complete, or current. We may make changes to the materials contained on its website at any time without notice.`
            ]
        },
        {
            heading: "7. Governing Law",
            content: [
                "Any claim relating to this website shall be governed by the laws of the user's jurisdiction without regard to its conflict of law provisions."
            ]
        },
        {
            heading: "8. Contact Information",
            content: [
                "If you have any questions about these Terms of Service, please contact us at:"
            ]
        }
    ]
};
