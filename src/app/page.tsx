'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import SpaceCanvas from '@/components/SpaceCanvas';
import InfoPanel from '@/components/InfoPanel';
import type { PlanetData } from '@/components/InfoPanel';
import type { PlanetInternalData } from '@/components/SpaceCanvas';

const PLANETS: PlanetInternalData[] = [
  {
    id: 'summary',
    name: 'SUMMARY',
    color: '#ffd166',
    glowColor: 'rgba(255,209,102,0.4)',
    size: 22,
    orbitRadius: 130,
    speed: 0.0008,
    angle: 0.5,
    tag: 'About Me',
    title: 'Summary',
    content: `<strong>SEO &amp; WordPress Specialist</strong> and aspiring Full-Stack Developer based in Bekasi, Indonesia.<br><br>
I build integrated, efficient, and results-driven digital ecosystems. With a strong background in Informatics, I craft visually appealing, high-performance, and SEO-optimised websites.<br><br>
📧 <a href="mailto:rizdian31@gmail.com">rizdian31@gmail.com</a><br>
📞 +62 878-9654-2511`,
    chips: ['Open to Work', 'Remote Ready', 'UTC+7'],
  },
  {
    id: 'location',
    name: 'LOCATION',
    color: '#06d6a0',
    glowColor: 'rgba(6,214,160,0.4)',
    size: 18,
    orbitRadius: 210,
    speed: 0.00055,
    angle: 1.8,
    tag: 'Where I Am',
    title: 'Location',
    content: `📍 <strong>Jatirasa, Jatiasih — Kota Bekasi</strong>, West Java, Indonesia.<br><br>
Available for <strong>remote</strong> collaboration worldwide, and open to <strong>relocation</strong> for the right opportunity.<br><br>
Timezone: <strong>WIB (UTC+7)</strong>`,
    chips: ['Bekasi, ID', 'Remote OK', 'UTC+7'],
  },
  {
    id: 'experience',
    name: 'EXPERIENCE',
    color: '#ef476f',
    glowColor: 'rgba(239,71,111,0.4)',
    size: 26,
    orbitRadius: 300,
    speed: 0.00042,
    angle: 3.2,
    tag: 'Work History',
    title: 'Experience',
    content: `<strong>Technical Web Lead</strong> · PT. Taharica · Oct 2025 – Jan 2026<br>
Managed, audited &amp; developed <a href="https://alatujisaku.com" target="_blank">alatujisaku.com</a>.<br><br>
<strong>Core Initiative Frontend Intern</strong> · Oct–Nov 2025<br>
Initiated API integration &amp; Vue.js framework.<br><br>
<strong>Bank Mandiri Mobile Dev Intern</strong> · Dec 2025 – Jan 2026<br>
Built a news app in Android Studio for PT. Bank Mandiri.<br><br>
<strong>WordPress Developer Intern</strong> · PT. Taharica · Apr–Jul 2025<br>
Designed a WordPress LMS for E-Knowledge Taharica.`,
    chips: ['WordPress', 'Vue.js', 'Android Studio', 'LMS'],
  },
  {
    id: 'skills',
    name: 'SKILLS',
    color: '#118ab2',
    glowColor: 'rgba(17,138,178,0.4)',
    size: 30,
    orbitRadius: 400,
    speed: 0.00032,
    angle: 0.9,
    rings: true,
    tag: 'Tech Stack',
    title: 'Skills',
    content: `<strong>CMS &amp; SEO</strong><br>
WordPress · On-Page SEO · Technical SEO · Yoast · Rank Math<br><br>
<strong>Frontend</strong><br>
SvelteKit · Vue.js · React · Vite · HTML · CSS<br><br>
<strong>Backend &amp; Mobile</strong><br>
PHP · Node.js · Android Studio<br><br>
<strong>Tools</strong><br>
Git · GitHub · Figma · Vercel · cPanel`,
    chips: ['WordPress', 'SEO', 'SvelteKit', 'Vue.js', 'React'],
  },
  {
    id: 'competence',
    name: 'COMPETENCE',
    color: '#a663cc',
    glowColor: 'rgba(166,99,204,0.4)',
    size: 24,
    orbitRadius: 500,
    speed: 0.00024,
    angle: 2.1,
    tag: 'Certifications',
    title: 'Competence',
    content: `🏅 <strong>BNSP Junior Web Developer</strong><br>
Certified 2023 – 2026<br><br>
🏅 <strong>BNSP Program Analyst</strong><br>
Certified 2025 – 2028<br><br>
🎓 <strong>SEO Specialist</strong> — University of California, Davis · 2025<br><br>
📚 <strong>Strategic SEO for Digital Marketing</strong> — Skillshare · 2025`,
    chips: ['BNSP', 'SEO Certified', 'UC Davis', 'Skillshare'],
  },
  {
    id: 'projects',
    name: 'PROJECTS',
    color: '#ff6b35',
    glowColor: 'rgba(255,107,53,0.4)',
    size: 20,
    orbitRadius: 590,
    speed: 0.00018,
    angle: 4.5,
    tag: 'Portfolio',
    title: 'Projects',
    content: `🌐 <a href="https://icaluwu.space" target="_blank"><strong>icaluwu.space</strong></a> — Personal portfolio (SvelteKit)<br><br>
🛍️ <a href="https://alatujisaku.com" target="_blank"><strong>alatujisaku.com</strong></a> — Web &amp; Project Manager<br><br>
⚖️ <a href="https://bantulegal.web.id" target="_blank"><strong>bantulegal.web.id</strong></a> — WordPress Fullstack<br><br>
🌍 <a href="https://viegroup.my.id" target="_blank"><strong>viegroup.my.id</strong></a> — WordPress Specialist<br><br>
🎨 <a href="https://nusagrafikadigital.com" target="_blank"><strong>nusagrafikadigital.com</strong></a> — WordPress Fullstack<br><br>
📱 <a href="https://github.com/icaluwu/Presence-Application-Demo" target="_blank"><strong>Presence App</strong></a> — React + Vite`,
    chips: ['6+ Live Sites', 'SvelteKit', 'WordPress', 'React'],
  },
  {
    id: 'education',
    name: 'EDUCATION',
    color: '#ffd700',
    glowColor: 'rgba(255,215,0,0.4)',
    size: 19,
    orbitRadius: 680,
    speed: 0.00013,
    angle: 1.2,
    tag: 'Academic',
    title: 'Education',
    content: `🎓 <strong>Bachelor of Computer Science</strong><br>
Informatics — Universitas Bina Sarana Informatika<br>
2022 – Present<br><br>
🏫 <strong>SMAN 6 Kota Bekasi</strong><br>
Senior High School · 2019 – 2022<br><br>
🔗 <a href="https://github.com/icaluwu" target="_blank">github.com/icaluwu</a><br>
🔗 <a href="https://linkedin.com/in/icaluwu" target="_blank">linkedin.com/in/icaluwu</a>`,
    chips: ['Informatics', 'UBSI', '2022–Now'],
  },
];

export default function Home() {
  const [activePlanet, setActivePlanet] = useState<PlanetData | null>(null);

  return (
    <>
      <CustomCursor />
      <SpaceCanvas planets={PLANETS} onPlanetClick={setActivePlanet} />
      <Header />

      <div className="center-title">
        <h1>MY UNIVERSE</h1>
        <p>Click any planet to explore</p>
      </div>

      <InfoPanel planet={activePlanet} onClose={() => setActivePlanet(null)} />

      <div className="hint">↓ Click planets to discover · scroll to zoom</div>

      <Footer />

      {/* SEO-only content: visually hidden but fully readable by Googlebot */}
      <section className="sr-only" aria-label="Portfolio content of Teuku Vaickal Rizki Irdian">
        <h2>Teuku Vaickal Rizki Irdian — Portfolio</h2>
        <p>
          Saya adalah <strong>Teuku Vaickal Rizki Irdian</strong>, juga dikenal sebagai Vaickal Rizki atau icaluwu.
          Seorang <strong>SEO Specialist</strong> dan <strong>WordPress Developer</strong> berbasis di Bekasi, Indonesia.
        </p>

        <article>
          <h3>Tentang Saya</h3>
          <p>
            SEO &amp; WordPress Specialist dan aspiring Full-Stack Developer berdomisili di Jatirasa, Jatiasih,
            Kota Bekasi, Jawa Barat, Indonesia. Saya membangun ekosistem digital yang terintegrasi,
            efisien, dan berorientasi pada hasil. Dengan latar belakang kuat di Informatika, saya membuat
            website yang menarik secara visual, berkinerja tinggi, dan teroptimasi SEO.
          </p>
          <address>
            Email: <a href="mailto:rizdian31@gmail.com">rizdian31@gmail.com</a> |
            Telepon: <a href="tel:+6287896542511">+62 878-9654-2511</a>
          </address>
        </article>

        <article>
          <h3>Pengalaman Kerja</h3>
          <ul>
            <li><strong>Technical Web Lead</strong> — PT. Taharica (Oktober 2025 – Januari 2026): Mengelola, mengaudit &amp; mengembangkan alatujisaku.com.</li>
            <li><strong>Core Initiative Frontend Intern</strong> (Oktober – November 2025): Inisiasi integrasi API &amp; framework Vue.js.</li>
            <li><strong>Bank Mandiri Mobile Dev Intern</strong> (Desember 2025 – Januari 2026): Membangun news app di Android Studio untuk PT. Bank Mandiri.</li>
            <li><strong>WordPress Developer Intern</strong> — PT. Taharica (April – Juli 2025): Merancang WordPress LMS untuk E-Knowledge Taharica.</li>
          </ul>
        </article>

        <article>
          <h3>Keahlian (Skills)</h3>
          <ul>
            <li>CMS &amp; SEO: WordPress, On-Page SEO, Technical SEO, Yoast, Rank Math</li>
            <li>Frontend: SvelteKit, Vue.js, React, Vite, HTML, CSS</li>
            <li>Backend &amp; Mobile: PHP, Node.js, Android Studio</li>
            <li>Tools: Git, GitHub, Figma, Vercel, cPanel</li>
          </ul>
        </article>

        <article>
          <h3>Sertifikasi &amp; Kompetensi</h3>
          <ul>
            <li>BNSP Junior Web Developer — Sertifikat berlaku 2023–2026</li>
            <li>BNSP Program Analyst — Sertifikat berlaku 2025–2028</li>
            <li>SEO Specialist — University of California, Davis (2025)</li>
            <li>Strategic SEO for Digital Marketing — Skillshare (2025)</li>
          </ul>
        </article>

        <article>
          <h3>Proyek Unggulan</h3>
          <ul>
            <li><a href="https://icaluwu.space">icaluwu.space</a> — Portfolio pribadi (SvelteKit)</li>
            <li><a href="https://alatujisaku.com">alatujisaku.com</a> — Web &amp; Project Manager</li>
            <li><a href="https://bantulegal.web.id">bantulegal.web.id</a> — WordPress Fullstack</li>
            <li><a href="https://viegroup.my.id">viegroup.my.id</a> — WordPress Specialist</li>
            <li><a href="https://nusagrafikadigital.com">nusagrafikadigital.com</a> — WordPress Fullstack</li>
            <li><a href="https://github.com/icaluwu/Presence-Application-Demo">Presence Application</a> — React + Vite</li>
          </ul>
        </article>

        <article>
          <h3>Pendidikan</h3>
          <ul>
            <li>S1 Teknik Informatika — Universitas Bina Sarana Informatika (UBSI), 2022–Sekarang</li>
            <li>SMAN 6 Kota Bekasi, 2019–2022</li>
          </ul>
        </article>

        <article>
          <h3>Tautan Profil</h3>
          <ul>
            <li><a href="https://github.com/icaluwu" rel="me">GitHub: github.com/icaluwu</a></li>
            <li><a href="https://linkedin.com/in/icaluwu" rel="me">LinkedIn: linkedin.com/in/icaluwu</a></li>
          </ul>
        </article>
      </section>
    </>
  );
}
