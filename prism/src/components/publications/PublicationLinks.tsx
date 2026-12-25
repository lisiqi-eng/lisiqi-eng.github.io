import type { Publication } from '@/types/publication';
import { useMessages } from '@/lib/i18n/useMessages';

export default function PublicationLinks({ pub }: { pub: Publication }) {
    const messages = useMessages();
    const links = [
        { label: 'DOI', href: pub.doi ? `https://doi.org/${pub.doi}` : undefined },
        { label: messages.publications.code, href: pub.code },
    ];

    return links.map(({ label, href }) => href && (
        <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-3 py-1 rounded-md text-xs font-medium bg-neutral-100 text-neutral-700 hover:bg-accent/20 hover:text-primary transition-colors"
        >
            {label}
        </a>
    ));
}
