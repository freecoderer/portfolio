import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import siteConfig from '../data/site-config';
import { sortItemsByDateDesc } from '../utils/data-utils';

// An llms.txt summary (https://llmstxt.org) so AI answer engines can describe and cite the site accurately.
export const GET: APIRoute = async ({ site }) => {
    const base = site ?? new URL('https://donghyeonkimpm.netlify.app');
    const url = (path: string) => new URL(path, base).toString();
    const { author } = siteConfig;

    const projects = (await getCollection('projects')).sort(sortItemsByDateDesc);
    const posts = (await getCollection('blog')).sort(sortItemsByDateDesc);
    const music = projects.filter((p) => p.data.category === 'music');
    const personal = projects.filter((p) => p.data.category === 'personal');
    const study = projects.filter((p) => p.data.category === 'study');
    const operations = projects.filter((p) => p.data.category === 'operations');
    const early = projects.filter((p) => p.data.category === 'early');

    const list = (items: typeof projects) => items.map((p) => `- [${p.data.title}](${url(`/projects/${p.slug}/`)}): ${p.data.description ?? ''}`).join('\n');

    const body = `# ${author.name} (${author.alternateName[0]})

> ${siteConfig.description}

${author.name} works in ${author.jobTitle} at Neutune (${author.worksFor.url}), an AI music company in Seoul, South Korea, founded in 2020 by researchers from KAIST's Music and Audio Computing Lab. Since November 2025 ${author.name} has run release management and QA for Neutune's products, including MixAudio (a licensed AI remix platform with attribution recorded at creation) and NeuSynth (an AI stem generator for producers, in the DAW and the browser), working in English every day with an international team. Neutune's third product, musicDNA, provides component-level music identification and attribution for rights holders. ${author.name} is building a long-term career in the music industry and has studied the music business through Berklee Online.

Key facts:
- Current role: ${author.jobTitle}, Neutune (November 2025 – present).
- At Neutune: release management and QA for the NeuSynth v1.0 public release (September 2026) and its browser and MIDI melody updates, the MixAudio beta launch (2026), and the move to one Neutune account with the retirement of the original MixAudio service (December 2026).
- Previous roles: Global PMO at PTKOREA (contract, March–September 2025, multilingual campaign QA); Customer Operations Engineer intern at Equinix (September 2024–March 2025, 12-country APAC audit coordination); Assistant Planning Manager intern at 11st (July–August 2024).
- Education: M.S. in Computer Science, Georgia Institute of Technology (OMSCS, Human-Computer Interaction specialization), January 2026 – May 2027; projects on how the MERT music model matches melodies across instruments (CS 6795) and on redesigning how listeners organize large music libraries (CS 6750). Bachelor's in Computer Science, The Catholic University of Korea (2018–2024). Exchange student in Informatics, University of Skövde, Sweden (2022–2023).
- Music business: Berklee Online certificates, including The Business of Music Production Specialization (November 2026), Music Business, The DIY Musician, and Writing and Producing Music in Your Home Studio.
- Music metadata and rights: ISRC and ISWC identifiers in attribution and catalog features; familiar with DDEX delivery standards and C2PA content provenance.
- Own music: writes and produces indie, dream-pop and bedroom-pop songs in Ableton Live; first original release in the works. Builds personal music tools, including reaper-ai (a natural-language production system on REAPER).
- Interests: music products for artists, producers, listeners and rights holders; music metadata and attribution; working with international teams.
- Location: Seoul, South Korea (KST, UTC+9). Experienced with asynchronous, written collaboration across time zones.
- Languages: Korean (native), English (professional; IELTS 7.5, OPIc AL).
- Contact: ${author.email} · ${author.sameAs.join(' · ')}

## About

- [About & résumé](${url('/about/')}): experience, education, skills, certifications and FAQ.
- [Music](${url('/music/')}): Dong Hyeon's own music (indie, dream pop, bedroom pop), production setup, and an upcoming first release.
- [Contact](${url('/contact/')}): email and social links.

## Music technology (Neutune and music side projects)

${list(music)}

## Personal music tools

${list(personal)}

## Graduate study (Georgia Tech OMSCS)

${list(study)}

## Global operations (before Neutune)

${list(operations)}

## Writing

${posts.map((p) => `- [${p.data.title}](${url(`/blog/${p.slug}/`)}): ${p.data.excerpt ?? ''}`).join('\n')}

## Optional: earlier projects

${list(early)}
`;

    return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
