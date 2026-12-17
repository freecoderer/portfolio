export type Image = {
    src: string;
    alt?: string;
    caption?: string;
};

export type Link = {
    text: string;
    href: string;
};

export type Hero = {
    title?: string;
    text?: string;
    image?: Image;
    actions?: Link[];
};

export type Highlight = {
    value: string;
    label: string;
};

export type Strength = {
    title: string;
    text: string;
};

export type Subscribe = {
    title?: string;
    text?: string;
    formUrl: string;
};

export type Organization = {
    name: string;
    url?: string;
};

export type Person = {
    name: string;
    alternateName: string[];
    jobTitle: string;
    worksFor: Organization;
    alumniOf: Organization[];
    email: string;
    locality: string;
    country: string;
    knowsAbout: string[];
    knowsLanguage: { name: string; code: string }[];
    sameAs: string[];
    /** Portrait used for the Person in structured data (the site image is a link-preview card). */
    photo: string;
};

export type SiteConfig = {
    logo?: Image;
    title: string;
    /** Full <title> for the home page; other pages use "Page | title". */
    seoTitle: string;
    subtitle?: string;
    description: string;
    image?: Image;
    author: Person;
    headerNavLinks?: Link[];
    footerNavLinks?: Link[];
    socialLinks?: Link[];
    hero?: Hero;
    highlights?: Highlight[];
    /** Evidence that I can work with global and remote teams, shown on the home page. */
    workStyle?: { title: string; items: Strength[] };
    /** My own music, shown on the home page. Update `text` when a release is announced. */
    musicMaking?: { title: string; text: string; action: Link };
    subscribe?: Subscribe;
    postsPerPage?: number;
    projectsPerPage?: number;
};

const siteConfig: SiteConfig = {
    title: 'Dong Hyeon Kim',
    seoTitle: 'Dong Hyeon Kim (김동현) · Music Tech Product & Release Operations',
    subtitle: 'Music-tech product & release operations · Seoul · Working with global teams',
    description:
        'Dong Hyeon Kim (김동현): release management and QA for AI music at Neutune (MixAudio, NeuSynth). Georgia Tech OMSCS (HCI), Berklee music business, Seoul.',
    image: {
        src: '/og-default.png',
        alt: 'Dong Hyeon Kim: music-tech product and release operations'
    },
    author: {
        name: 'Dong Hyeon Kim',
        alternateName: ['김동현', 'Donghyeon Kim', 'Donghyun Kim'],
        jobTitle: 'Product Operation',
        worksFor: { name: 'Neutune', url: 'https://neutune.com' },
        alumniOf: [
            { name: 'Georgia Institute of Technology', url: 'https://www.gatech.edu' },
            { name: 'The Catholic University of Korea', url: 'https://www.catholic.ac.kr' },
            { name: 'University of Skövde', url: 'https://www.his.se' }
        ],
        email: 'donggood7@naver.com',
        locality: 'Seoul',
        country: 'KR',
        knowsAbout: [
            'Music industry',
            'AI music',
            'Music technology',
            'Audio plugins',
            'Release management',
            'Quality assurance',
            'Product operations',
            'Project management',
            'Content provenance (C2PA)',
            'Music rights and attribution',
            'Music metadata (ISRC, ISWC)',
            'DDEX',
            'Music business',
            'Music production',
            'Ableton Live',
            'REAPER',
            'Localization QA',
            'Remote and distributed teams'
        ],
        knowsLanguage: [
            { name: 'Korean', code: 'ko' },
            { name: 'English', code: 'en' }
        ],
        sameAs: ['https://www.linkedin.com/in/kdh1999/', 'https://github.com/freecoderer', 'https://www.instagram.com/cu_string/'],
        photo: '/dhkimblackwhite.jpg'
    },
    headerNavLinks: [
        {
            text: 'Home',
            href: '/'
        },
        {
            text: 'About',
            href: '/about/'
        },
        {
            text: 'Work',
            href: '/projects/'
        },
        {
            text: 'Music',
            href: '/music/'
        },
        {
            text: 'Writing',
            href: '/blog/'
        },
        {
            text: 'Contact',
            href: '/contact/'
        }
    ],
    footerNavLinks: [
        {
            text: 'Tags',
            href: '/tags/'
        },
        {
            text: 'Terms',
            href: '/terms/'
        }
    ],
    socialLinks: [
        {
            text: 'LinkedIn',
            href: 'https://www.linkedin.com/in/kdh1999/'
        },
        {
            text: 'GitHub',
            href: 'https://github.com/freecoderer'
        },
        {
            text: 'Email',
            href: 'mailto:donggood7@naver.com'
        }
    ],
    hero: {
        title: 'Product and release operations for music, from Seoul with teams around the world.',
        text: "I'm **Dong Hyeon Kim (김동현)**, and music is where I build my career. At **[Neutune](https://neutune.com)**, an AI music company in Seoul founded by researchers from KAIST's Music and Audio Computing Lab, I run release management and QA for [MixAudio](https://mix.audio) and [NeuSynth](https://www.neusynth.com), working in English every day with teammates in several countries. Recent launches: the NeuSynth v1.0 public release and the MixAudio beta.\n\nI hold an M.S. in Computer Science from Georgia Tech (OMSCS, Human-Computer Interaction), where my projects tested how an AI music model hears melody and timbre and redesigned how listeners organize large music libraries, and I've studied the music business through Berklee Online. I always enjoy meeting people across the music industry, in Korea and around the world.",
        image: {
            src: '/dhkim.webp',
            alt: 'Dong Hyeon Kim relaxing at a hot spring'
        },
        actions: [
            {
                text: 'See my music-tech work',
                href: '/projects/'
            },
            {
                text: 'Get in touch',
                href: '/contact/'
            }
        ]
    },
    highlights: [
        {
            value: 'v1.0',
            label: 'NeuSynth public release, September 2026'
        },
        {
            value: 'Beta',
            label: 'MixAudio beta launch, 2026: release management and QA'
        },
        {
            value: '3',
            label: 'AI music products I work across: MixAudio, NeuSynth and musicDNA'
        },
        {
            value: 'KR · EN',
            label: 'Korean and English, every working day'
        }
    ],
    workStyle: {
        title: 'How I work with global teams',
        items: [
            {
                title: 'Written first',
                text: 'Regular written progress reports, plus specs and tickets that a teammate in another time zone can pick up without a meeting.'
            },
            {
                title: 'Across borders',
                text: 'English every day with Neutune’s international team, a 12-country APAC audit at Equinix, multilingual campaign QA at PTKOREA, and an exchange semester in Sweden.'
            },
            {
                title: 'Korean and English',
                text: 'Native Korean and professional English (IELTS 7.5, OPIc AL), useful for teams working between the Korean music scene and the rest of the world.'
            },
            {
                title: 'Music business, not only product',
                text: 'Berklee Online certificates in music business and production, plus hands-on work with ISRC and ISWC metadata at Neutune.'
            }
        ]
    },
    musicMaking: {
        title: 'I also make music',
        text: 'I write and produce indie, dream-pop and bedroom-pop songs in Ableton Live, with guitar at the center, and I build my own tools to do it. My first original release is in the works.',
        action: {
            text: 'Hear about my music',
            href: '/music/'
        }
    },
    postsPerPage: 8,
    projectsPerPage: 8
};

export default siteConfig;
