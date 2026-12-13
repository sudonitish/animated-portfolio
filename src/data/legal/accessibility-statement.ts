import { personalInfo } from '../profile/personal-info';

export const accessibilityStatementData = {
    title: "Accessibility Statement",
    description: "Accessibility Statement detailing the commitment to digital accessibility for all users on this demo portfolio website.",
    url: "/accessibility-statement",
    sections: [
        {
            heading: "General",
            content: [
                `${personalInfo.name} is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards.`
            ]
        },
        {
            heading: "Conformance Status",
            content: [
                "The Web Content Accessibility Guidelines (WCAG) defines requirements for designers and developers to improve accessibility for people with disabilities. It defines three levels of conformance: Level A, Level AA, and Level AAA. Our portfolio website is partially conformant with WCAG 2.1 level AA. Partially conformant means that some parts of the content do not fully conform to the accessibility standard, though we strive for full compliance."
            ]
        },
        {
            heading: "Feedback",
            content: [
                "We welcome your feedback on the accessibility of our portfolio website. Please let us know if you encounter accessibility barriers:",
                "We try to respond to feedback within 2 business days."
            ]
        },
        {
            heading: "Technical Specifications",
            content: [
                "Accessibility of this website relies on the following technologies to work with the particular combination of web browser and any assistive technologies or plugins installed on your computer:"
            ],
            list: [
                "HTML",
                "CSS",
                "JavaScript"
            ]
        }
    ]
};
