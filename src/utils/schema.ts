import siteConfig from '../data/site-config';

type JsonLd = Record<string, unknown>;

export function personId(site: URL) {
    return new URL('/#person', site).toString();
}

export function websiteId(site: URL) {
    return new URL('/#website', site).toString();
}

export function personSchema(site: URL): JsonLd {
    const { author, image } = siteConfig;
    return {
        '@type': 'Person',
        '@id': personId(site),
        name: author.name,
        alternateName: author.alternateName,
        url: new URL('/', site).toString(),
        image: image?.src ? new URL(image.src, site).toString() : undefined,
        jobTitle: author.jobTitle,
        worksFor: { '@type': 'Organization', ...author.worksFor },
        alumniOf: author.alumniOf.map((org) => ({ '@type': 'CollegeOrUniversity', ...org })),
        email: `mailto:${author.email}`,
        address: { '@type': 'PostalAddress', addressLocality: author.locality, addressCountry: author.country },
        knowsAbout: author.knowsAbout,
        knowsLanguage: author.knowsLanguage.map((lang) => ({ '@type': 'Language', name: lang.name, alternateName: lang.code })),
        sameAs: author.sameAs
    };
}

export function websiteSchema(site: URL): JsonLd {
    return {
        '@type': 'WebSite',
        '@id': websiteId(site),
        url: new URL('/', site).toString(),
        name: siteConfig.title,
        description: siteConfig.description,
        inLanguage: 'en',
        publisher: { '@id': personId(site) }
    };
}

export function breadcrumbSchema(site: URL, items: { name: string; path: string }[]): JsonLd {
    return {
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: new URL(item.path, site).toString()
        }))
    };
}

/** Serialize a schema.org graph for a <script type="application/ld+json"> tag. */
export function serializeGraph(nodes: JsonLd[]) {
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(/</g, '\\u003c');
}
