(function () {
    const GITHUB_USER = 'kumar-alok00071';

    const projects = [
        {
            repo: 'autonomous-sdlc-platform',
            title: 'Autonomous SDLC Platform',
            group: 'AI & Automation',
            summary: 'Next.js AI software engineering platform coordinating specialized AI agents across requirements, architecture, code generation, and testing.',
            stack: ['Next.js', 'TypeScript', 'LangGraph', 'Pinecone', 'Prisma']
        },
        {
            repo: 'vaani-ai-calling-agent',
            title: 'Vaani — AI Calling Agent Platform',
            group: 'AI & Automation',
            summary: 'AI voice calling and automated enquiry SaaS with agent versioning, evaluation suites, knowledge bases, call campaigns, and booking widgets.',
            stack: ['Laravel', 'Vue 3', 'Tailwind CSS', 'RAG', 'REST APIs']
        },
        {
            repo: 'hiastro-ai-consultation',
            title: 'HiAstro — AI Consultation Platform',
            group: 'AI & Automation',
            summary: 'AI-assisted consultation platform with structured chat sessions, reasoning traces, prompt benchmarking, and horoscope/kundli workflows.',
            stack: ['Laravel', 'Inertia.js', 'Vue 3', 'Tailwind CSS']
        },
        {
            repo: 'whatsx-whatsapp-crm-suite',
            title: 'WhatsX — WhatsApp Marketing & CRM Suite',
            group: 'AI & Automation',
            summary: 'SME/MSME multi-device WhatsApp marketing, CRM, and visual workflow automation suite with queued campaign delivery.',
            stack: ['Next.js 16', 'Prisma', 'BullMQ', 'Redis', 'React Flow']
        },
        {
            repo: 'beesocial-ai-marketing-saas',
            title: 'BeeSocial — AI Social Media SaaS',
            group: 'AI & Automation',
            summary: 'AI-powered multi-platform social media management monorepo supporting Facebook, Instagram, LinkedIn, X, TikTok, and YouTube.',
            stack: ['Next.js 16', 'TypeScript', 'Turborepo', 'Prisma', 'NextAuth']
        },
        {
            repo: 'webx-one-erp',
            title: 'WebX One ERP',
            group: 'Enterprise ERP & SaaS',
            summary: 'Full-featured enterprise ERP system (web + Electron desktop packaging) with modular operations, ApexCharts dashboards, and subscriptions.',
            stack: ['Laravel', 'Inertia.js', 'Vue 3', 'Pinia', 'Electron']
        },
        {
            repo: 'webx-enterprise-core',
            title: 'WebX Enterprise Platform Core',
            group: 'Enterprise ERP & SaaS',
            summary: 'Multi-tenant enterprise platform core providing SAML SSO, WebAuthn passkeys, RBAC, audit logs, and workflow primitives.',
            stack: ['Next.js 16', 'Prisma', 'SAML', 'WebAuthn', 'Zod']
        },
        {
            repo: 'enterprise-saas-hrms',
            title: 'Enterprise SaaS HRMS Platform',
            group: 'Enterprise ERP & SaaS',
            summary: 'Multi-tenant B2B Enterprise HRMS SaaS with role-based permissions, Horizon queues, document parsing, Stripe billing, and Twilio.',
            stack: ['Laravel 12', 'Vue 3.5', 'Pinia', 'Horizon', 'Stripe']
        },
        {
            repo: 'nexus-erp-architecture-demo',
            title: 'NEXUS-ERP Architecture Showcase',
            group: 'Enterprise ERP & SaaS',
            summary: 'Cloud-native, event-driven enterprise ERP reference architecture featuring streaming pipelines, distributed SQL, and vector search.',
            stack: ['TypeScript', 'Kafka', 'Redis', 'CockroachDB', 'Qdrant']
        },
        {
            repo: 'flipbob-procurement-imei-erp',
            title: 'FlipBob — Procurement & IMEI Inventory',
            group: 'Enterprise ERP & SaaS',
            summary: 'Bulk procurement and serialized IMEI inventory platform covering supplier quotes, approvals, scanning, GST invoicing, and reports.',
            stack: ['Turborepo', 'NestJS', 'Next.js', 'PostgreSQL', 'Drizzle']
        },
        {
            repo: 'webx-cms-website-builder',
            title: 'WebX CMS & AI Website Builder',
            group: 'Enterprise ERP & SaaS',
            summary: 'Multi-site CMS and AI-assisted website builder with drag-and-drop sections, menus, themes, SEO tools, S3 media, and AI approval queues.',
            stack: ['Laravel', 'Inertia.js', 'Vue 3', 'TipTap', 'AWS S3']
        },
        {
            repo: 'realtyhub-crm-suite',
            title: 'RealtyHub CRM Suite (Web & Mobile)',
            group: 'Real Estate & CRM',
            summary: 'Full-stack real estate CRM suite spanning a Next.js original app, migrated Laravel 13 + Vue 3 platform, and Expo mobile app.',
            stack: ['Laravel 13', 'Vue 3', 'Next.js', 'Prisma', 'Expo']
        },
        {
            repo: 'prearthcc-property-portal',
            title: 'PrearthCC Realty Hub',
            group: 'Real Estate & CRM',
            summary: 'Production-oriented real estate property portal with Elasticsearch discovery, Ably real-time messaging, AWS S3/SES, and OTP onboarding.',
            stack: ['Next.js 16', 'React 19', 'Elasticsearch', 'Prisma', 'Ably']
        },
        {
            repo: 'saleslay-lead-reactivation-saas',
            title: 'SalesLay — Lead Reactivation SaaS',
            group: 'Real Estate & CRM',
            summary: 'B2B revenue recovery platform for reactivating dormant CRM leads via imports, quality scoring, and automated outreach sequences.',
            stack: ['Next.js', 'TypeScript', 'Prisma', 'Radix UI', 'Playwright']
        },
        {
            repo: 'enterprise-company-directory',
            title: 'Enterprise Company Directory SaaS',
            group: 'Real Estate & CRM',
            summary: 'Multi-tenant business directory SaaS with API keys, usage metering, subscriptions, invoicing, and bulk import/export jobs.',
            stack: ['Laravel', 'Inertia.js', 'Vue 3', 'Sanctum']
        },
        {
            repo: 'danduri-onway-ride',
            title: 'Danduri Onway Ride',
            group: 'Mobility & Commerce',
            summary: 'Full-stack carpooling and bus booking platform with Stripe payments, AWS S3 storage, QR ticketing, and automated testing.',
            stack: ['Node.js', 'Express', 'Prisma', 'Stripe', 'Playwright']
        },
        {
            repo: 'ride-pool-web-and-mobile',
            title: 'Ride Pool — Web & Mobile',
            group: 'Mobility & Commerce',
            summary: 'Cross-platform ride-pooling ecosystem pairing a Next.js/Prisma web app with an Expo React Native mobile app with background location.',
            stack: ['Next.js', 'Expo', 'React Native', 'Prisma', 'Zod']
        },
        {
            repo: 'dadwallet-cashback-platform',
            title: 'DadWallet — Cashback & Coupons',
            group: 'Mobility & Commerce',
            summary: 'Cashback, coupons, deals, and referral rewards platform supporting multi-store discovery and responsive user dashboards.',
            stack: ['Laravel', 'Inertia.js', 'Vue 3', 'Sanctum']
        },
        {
            repo: 'ayurveda-multivendor-marketplace',
            title: 'Ayurveda Multi-Vendor Marketplace',
            group: 'Mobility & Commerce',
            summary: 'Multi-vendor wellness marketplace with separate buyer, vendor, portal admin, and super-admin workflows plus Pulse & Sentry.',
            stack: ['Laravel', 'Inertia.js', 'Vue 3', 'Pulse', 'Sentry']
        },
        {
            repo: 'laravel-vue-ecom-platform',
            title: 'Laravel + Vue E-Commerce Platform',
            group: 'Mobility & Commerce',
            summary: 'Configurable e-commerce platform supporting store presets, theme engine concepts, Algolia search, TipTap editing, and Sanctum auth.',
            stack: ['Laravel', 'Inertia.js', 'Vue 3', 'Algolia', 'TipTap']
        },
        {
            repo: 'online-tuition-lms-crm',
            title: 'Online Tuition LMS & CRM',
            group: 'EdTech & Health',
            summary: 'Multi-tenant tutoring platform covering leads, demos, batches, attendance, fee instalments, receipts, payouts, and replacements.',
            stack: ['Laravel', 'Inertia.js', 'Vue 3', 'Sanctum']
        },
        {
            repo: 'poshanpro-nutrition-platform',
            title: 'PoshanPro — Nutrition Platform',
            group: 'EdTech & Health',
            summary: 'Health and nutrition coaching platform with consultation booking, enrollments, progress logs, client reports, CMS, and payments.',
            stack: ['Laravel', 'Inertia.js', 'Vue 3', 'Sanctum']
        },
        {
            repo: 'my-finance-planner',
            title: 'My Finance Planner',
            group: 'Tools & Portfolio',
            summary: 'Personal finance planning web app with budgeting analytics, currency utilities, and interactive ApexCharts visualizations.',
            stack: ['Laravel', 'Sanctum', 'Vue 3', 'Pinia', 'ApexCharts']
        },
        {
            repo: 'apollo-ftp-file-transfer',
            title: 'Apollo — FTP/SFTP File Transfer',
            group: 'Tools & Portfolio',
            summary: 'Server-to-server file transfer utility supporting saved FTP/SFTP connections, batch queues, and per-item transfer tracking.',
            stack: ['Laravel', 'Inertia.js', 'Vue 3', 'Flysystem FTP/SFTP']
        },
        {
            repo: 'google-maps-lead-extractor',
            title: 'Google Maps Lead Extractor',
            group: 'Tools & Portfolio',
            summary: 'Manifest V3 Chrome Extension organizing structured business listings from search results with one-click CSV/Excel export.',
            stack: ['Chrome MV3', 'JavaScript', 'CSV/Excel Export']
        },
        {
            repo: 'alok-kumar-portfolio',
            title: 'Alok Kumar — Portfolio (Laravel Source)',
            group: 'Tools & Portfolio',
            summary: 'Full source code of the companion Laravel 13 + Vue 3 + Tailwind CSS 4 + SQLite developer portfolio with validated contact enquiries.',
            stack: ['Laravel 13', 'Vue 3', 'Tailwind CSS 4', 'SQLite', 'PHPUnit'],
            isSource: true
        }
    ];

    const grid = document.getElementById('projects-grid');
    const emptyState = document.getElementById('empty-state');
    const searchInput = document.getElementById('project-search');
    const filterButtons = document.querySelectorAll('.filter-btn');
    let activeFilter = 'All';

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function renderProjects() {
        const query = (searchInput.value || '').trim().toLowerCase();
        const filtered = projects.filter(function (p) {
            const matchCat = activeFilter === 'All' || p.group === activeFilter;
            const hay = (p.title + ' ' + p.group + ' ' + p.summary + ' ' + p.stack.join(' ')).toLowerCase();
            const matchSearch = !query || hay.indexOf(query) !== -1;
            return matchCat && matchSearch;
        });

        emptyState.hidden = filtered.length > 0;
        grid.innerHTML = filtered.map(function (p) {
            const url = 'https://github.com/' + GITHUB_USER + '/' + p.repo;
            const cta = p.isSource ? 'View Source Code ↗' : 'View Public Showcase ↗';
            const tagsHtml = p.stack.map(function (t) {
                return '<span>' + escapeHtml(t) + '</span>';
            }).join('');
            return (
                '<article class="project-card">' +
                    '<div class="project-meta">' +
                        '<span class="category-badge">' + escapeHtml(p.group) + '</span>' +
                    '</div>' +
                    '<h3>' + escapeHtml(p.title) + '</h3>' +
                    '<p>' + escapeHtml(p.summary) + '</p>' +
                    '<div class="tags">' + tagsHtml + '</div>' +
                    '<a class="project-link" href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer">' + cta + '</a>' +
                '</article>'
            );
        }).join('');
    }

    filterButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            activeFilter = btn.getAttribute('data-filter');
            filterButtons.forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');
            renderProjects();
        });
    });

    searchInput.addEventListener('input', renderProjects);

    // Theme toggle
    function updateThemeLabel() {
        const label = document.getElementById('theme-label');
        if (label) {
            label.textContent = document.documentElement.classList.contains('dark') ? 'Light mode' : 'Dark mode';
        }
    }

    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            document.documentElement.classList.toggle('dark');
            try {
                localStorage.setItem('portfolio-theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
            } catch (e) {}
            updateThemeLabel();
        });
    });
    updateThemeLabel();

    // Mobile drawer
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    const menuToggle = document.getElementById('menu-toggle');
    const menuClose = document.getElementById('menu-close');

    function setMenuOpen(open) {
        sidebar.classList.toggle('open', open);
        backdrop.classList.toggle('open', open);
        backdrop.hidden = !open;
        if (menuToggle) { menuToggle.setAttribute('aria-expanded', String(open)); }
    }

    if (menuToggle) { menuToggle.addEventListener('click', function () { setMenuOpen(true); }); }
    if (menuClose) { menuClose.addEventListener('click', function () { setMenuOpen(false); }); }
    if (backdrop) { backdrop.addEventListener('click', function () { setMenuOpen(false); }); }

    document.querySelectorAll('.nav-link').forEach(function (link) {
        link.addEventListener('click', function () { setMenuOpen(false); });
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && sidebar.classList.contains('open')) {
            setMenuOpen(false);
        }
    });

    // Active nav highlight on scroll
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main section[id]');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(function (link) {
                        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
                    });
                }
            });
        }, { rootMargin: '-25% 0px -65% 0px' });
        sections.forEach(function (sec) { observer.observe(sec); });
    }

    document.getElementById('year').textContent = new Date().getFullYear();
    renderProjects();
})();
