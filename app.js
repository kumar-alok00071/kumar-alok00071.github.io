(function () {
    const GITHUB_USER = 'kumar-alok00071';

    const skillGroups = [
        {
            category: 'Backend — Advanced',
            icon: '</>',
            repos: [
                { label: 'enterprise-company-directory', slug: 'enterprise-company-directory' },
                { label: 'enterprise-saas-hrms', slug: 'enterprise-saas-hrms' },
                { label: 'webx-one-erp', slug: 'webx-one-erp' }
            ],
            items: [
                { name: 'PHP', desc: 'Core backend engineering, strict typing, and enterprise architectures.' },
                { name: 'Laravel', desc: 'Eloquent ORM, REST APIs, Sanctum, queues, validation, and testing.' },
                { name: 'CodeIgniter', desc: 'Maintenance and modernization of legacy PHP web applications.' },
                { name: 'RESTful APIs', desc: 'Structured JSON APIs with authentication, rate limiting, and integrations.' }
            ]
        },
        {
            category: 'Frontend — Intermediate',
            icon: '▤',
            repos: [
                { label: 'kumar-alok00071.github.io', slug: 'kumar-alok00071.github.io' },
                { label: 'realtyhub-crm-suite', slug: 'realtyhub-crm-suite' },
                { label: 'prearthcc-property-portal', slug: 'prearthcc-property-portal' }
            ],
            items: [
                { name: 'React.js', desc: 'Component-driven interfaces and API integration.' },
                { name: 'Next.js', desc: 'App Router web applications, SSR, and SaaS dashboards.' },
                { name: 'Vue.js', desc: 'Vue 3 Composition API, Inertia.js, and interactive UIs.' },
                { name: 'JavaScript', desc: 'Client-side state, fetch workflows, and DOM accessibility.' },
                { name: 'jQuery, HTML5, CSS3, Bootstrap & Tailwind', desc: 'Responsive layouts, dark mode, and cross-browser UI delivery.' }
            ]
        },
        {
            category: 'AI Application Integration',
            icon: '✦',
            repos: [
                { label: 'autonomous-sdlc-platform', slug: 'autonomous-sdlc-platform' },
                { label: 'vaani-ai-calling-agent', slug: 'vaani-ai-calling-agent' },
                { label: 'hiastro-ai-consultation', slug: 'hiastro-ai-consultation' }
            ],
            items: [
                { name: 'OpenAI API Integration', desc: 'API-connected AI features and automated business workflows.' },
                { name: 'Prompt Engineering', desc: 'Structured prompting for consistent domain workflows.' },
                { name: 'Chatbot & Workflow Concepts', desc: 'Conversational workflows and AI-assisted follow-up initiatives.' }
            ]
        },
        {
            category: 'SaaS & Enterprise',
            icon: '▣',
            repos: [
                { label: 'webx-enterprise-core', slug: 'webx-enterprise-core' },
                { label: 'flipbob-procurement-imei-erp', slug: 'flipbob-procurement-imei-erp' },
                { label: 'saleslay-lead-reactivation-saas', slug: 'saleslay-lead-reactivation-saas' }
            ],
            items: [
                { name: 'CRM & ERP Systems', desc: 'Sales/purchase, inventory, approvals, invoicing, and reporting.' },
                { name: 'LMS & Real-Estate Platforms', desc: 'Property portals, lead pipelines, and education management.' },
                { name: 'eCommerce & Inventory Workflows', desc: 'Multi-module commerce and operational business automation.' }
            ]
        },
        {
            category: 'Database / Cloud / DevOps',
            icon: '↗',
            repos: [
                { label: 'nexus-erp-architecture-demo', slug: 'nexus-erp-architecture-demo' },
                { label: 'webx-cms-website-builder', slug: 'webx-cms-website-builder' }
            ],
            items: [
                { name: 'MySQL & SQLite', desc: 'Relational modeling, migrations, indexing, and performance.' },
                { name: 'AWS & DigitalOcean', desc: 'Cloud hosting, storage/email integrations, and deployments.' },
                { name: 'Docker, Git, GitLab & cPanel/WHM', desc: 'Version control, containers, and server operations.' }
            ]
        },
        {
            category: 'Mobile / CMS',
            icon: '✓',
            repos: [
                { label: 'ride-pool-web-and-mobile', slug: 'ride-pool-web-and-mobile' },
                { label: 'danduri-onway-ride', slug: 'danduri-onway-ride' }
            ],
            items: [
                { name: 'React Native, Flutter & Android', desc: 'Mobile application development integrated with REST backends.' },
                { name: 'WordPress, OpenCart, Shopify & Magento', desc: 'CMS customization, storefronts, and eCommerce delivery.' }
            ]
        }
    ];

    const projects = [
        { repo: 'kumar-alok00071.github.io', cover: 'alok-kumar-portfolio', title: 'Personal Portfolio Platform', category: 'Web application', status: 'Live Site', summary: 'Responsive developer portfolio with light/dark themes, custom SVG project covers, printable resume, PDF download, and Google Apps Script + WhatsApp contact workflow.', role: 'Design & full-stack implementation', technologies: ['Laravel 13', 'Vue 3', 'Tailwind CSS', 'HTML/CSS/JS'], isLive: true },
        { repo: 'autonomous-sdlc-platform', title: 'Autonomous SDLC Platform', category: 'AI & Automation', status: 'Showcase', summary: 'Next.js AI software engineering platform coordinating specialized AI agents across requirements, architecture, code generation, and testing.', role: 'Full-stack architecture & AI orchestration', technologies: ['Next.js', 'TypeScript', 'LangGraph', 'Pinecone', 'Prisma'] },
        { repo: 'vaani-ai-calling-agent', title: 'Vaani — AI Calling Agent Platform', category: 'AI & Automation', status: 'Showcase', summary: 'AI voice calling and automated enquiry SaaS with agent versioning, evaluation suites, knowledge bases, call campaigns, and booking widgets.', role: 'Full-stack & domain modeling', technologies: ['Laravel', 'Vue 3', 'Tailwind CSS', 'RAG', 'REST APIs'] },
        { repo: 'hiastro-ai-consultation', title: 'HiAstro — AI Consultation Platform', category: 'AI & Automation', status: 'Showcase', summary: 'AI-assisted consultation platform with structured chat sessions, reasoning traces, prompt benchmarking, and horoscope/kundli workflows.', role: 'Full-stack & AI evaluation', technologies: ['Laravel', 'Inertia.js', 'Vue 3', 'Tailwind CSS'] },
        { repo: 'whatsx-whatsapp-crm-suite', title: 'WhatsX — WhatsApp Marketing & CRM Suite', category: 'AI & Automation', status: 'Showcase', summary: 'SME/MSME multi-device WhatsApp marketing, CRM, and visual workflow automation suite with queued campaign delivery.', role: 'Full-stack & queue architecture', technologies: ['Next.js 16', 'Prisma', 'BullMQ', 'Redis', 'React Flow'] },
        { repo: 'beesocial-ai-marketing-saas', title: 'BeeSocial — AI Social Media SaaS', category: 'AI & Automation', status: 'Showcase', summary: 'AI-powered multi-platform social media management monorepo supporting Facebook, Instagram, LinkedIn, X, TikTok, and YouTube.', role: 'Monorepo & SaaS architecture', technologies: ['Next.js 16', 'TypeScript', 'Turborepo', 'Prisma', 'NextAuth'] },
        { repo: 'webx-one-erp', title: 'WebX One ERP', category: 'Enterprise ERP & SaaS', status: 'Showcase', summary: 'Full-featured enterprise ERP system (web + Electron desktop packaging) with modular operations, ApexCharts dashboards, and subscriptions.', role: 'Full-stack ERP & desktop packaging', technologies: ['Laravel', 'Inertia.js', 'Vue 3', 'Pinia', 'Electron'] },
        { repo: 'webx-enterprise-core', title: 'WebX Enterprise Platform Core', category: 'Enterprise ERP & SaaS', status: 'Showcase', summary: 'Multi-tenant enterprise platform core providing SAML SSO, WebAuthn passkeys, RBAC, audit logs, and workflow primitives.', role: 'Platform & security architecture', technologies: ['Next.js 16', 'Prisma', 'SAML', 'WebAuthn', 'Zod'] },
        { repo: 'enterprise-saas-hrms', title: 'Enterprise SaaS HRMS Platform', category: 'Enterprise ERP & SaaS', status: 'Showcase', summary: 'Multi-tenant B2B Enterprise HRMS SaaS with role-based permissions, Horizon queues, document parsing, Stripe billing, and Twilio.', role: 'Full-stack SaaS & integrations', technologies: ['Laravel 12', 'Vue 3.5', 'Pinia', 'Horizon', 'Stripe'] },
        { repo: 'nexus-erp-architecture-demo', title: 'NEXUS-ERP Architecture Showcase', category: 'Enterprise ERP & SaaS', status: 'Showcase', summary: 'Cloud-native, event-driven enterprise ERP reference architecture featuring streaming pipelines, distributed SQL, and vector search.', role: 'System architecture & showcase', technologies: ['TypeScript', 'Kafka', 'Redis', 'CockroachDB', 'Qdrant'] },
        { repo: 'flipbob-procurement-imei-erp', title: 'FlipBob — Procurement & IMEI Inventory', category: 'Enterprise ERP & SaaS', status: 'Showcase', summary: 'Bulk procurement and serialized IMEI inventory platform covering supplier quotes, approvals, scanning, GST invoicing, and reports.', role: 'Monorepo, API & inventory flows', technologies: ['Turborepo', 'NestJS', 'Next.js', 'PostgreSQL', 'Drizzle'] },
        { repo: 'webx-cms-website-builder', title: 'WebX CMS & AI Website Builder', category: 'Enterprise ERP & SaaS', status: 'Showcase', summary: 'Multi-site CMS and AI-assisted website builder with drag-and-drop sections, menus, themes, SEO tools, S3 media, and AI approval queues.', role: 'CMS builder & AI approval flows', technologies: ['Laravel', 'Inertia.js', 'Vue 3', 'TipTap', 'AWS S3'] },
        { repo: 'realtyhub-crm-suite', title: 'RealtyHub CRM Suite (Web & Mobile)', category: 'Real Estate & CRM', status: 'Showcase', summary: 'Full-stack real estate CRM suite spanning a Next.js original app, migrated Laravel 13 + Vue 3 platform, and Expo mobile app.', role: 'CRM engineering & migration', technologies: ['Laravel 13', 'Vue 3', 'Next.js', 'Prisma', 'Expo'] },
        { repo: 'prearthcc-property-portal', title: 'PrearthCC Realty Hub', category: 'Real Estate & CRM', status: 'Showcase', summary: 'Production-oriented real estate property portal with Elasticsearch discovery, Ably real-time messaging, AWS S3/SES, and OTP onboarding.', role: 'Full-stack portal & search', technologies: ['Next.js 16', 'React 19', 'Elasticsearch', 'Prisma', 'Ably'] },
        { repo: 'saleslay-lead-reactivation-saas', title: 'SalesLay — Lead Reactivation SaaS', category: 'Real Estate & CRM', status: 'Showcase', summary: 'B2B revenue recovery platform for reactivating dormant CRM leads via imports, quality scoring, and automated outreach sequences.', role: 'Full-stack SaaS & campaigns', technologies: ['Next.js', 'TypeScript', 'Prisma', 'Radix UI', 'Playwright'] },
        { repo: 'enterprise-company-directory', title: 'Enterprise Company Directory SaaS', category: 'Real Estate & CRM', status: 'Showcase', summary: 'Multi-tenant business directory SaaS with API keys, usage metering, subscriptions, invoicing, and bulk import/export jobs.', role: 'Multi-tenant & API metering', technologies: ['Laravel', 'Inertia.js', 'Vue 3', 'Sanctum'] },
        { repo: 'danduri-onway-ride', title: 'Danduri Onway Ride', category: 'Mobility & Commerce', status: 'Showcase', summary: 'Full-stack carpooling and bus booking platform with Stripe payments, AWS S3 storage, QR ticketing, and automated testing.', role: 'Booking, payments & testing', technologies: ['Node.js', 'Express', 'Prisma', 'Stripe', 'Playwright'] },
        { repo: 'ride-pool-web-and-mobile', title: 'Ride Pool — Web & Mobile', category: 'Mobility & Commerce', status: 'Showcase', summary: 'Cross-platform ride-pooling ecosystem pairing a Next.js/Prisma web app with an Expo React Native mobile app with background location.', role: 'Cross-platform web & mobile', technologies: ['Next.js', 'Expo', 'React Native', 'Prisma', 'Zod'] },
        { repo: 'dadwallet-cashback-platform', title: 'DadWallet — Cashback & Coupons', category: 'Mobility & Commerce', status: 'Showcase', summary: 'Cashback, coupons, deals, and referral rewards platform supporting multi-store discovery and responsive user dashboards.', role: 'Full-stack & rewards modeling', technologies: ['Laravel', 'Inertia.js', 'Vue 3', 'Sanctum'] },
        { repo: 'ayurveda-multivendor-marketplace', title: 'Ayurveda Multi-Vendor Marketplace', category: 'Mobility & Commerce', status: 'Showcase', summary: 'Multi-vendor wellness marketplace with separate buyer, vendor, portal admin, and super-admin workflows plus Pulse & Sentry.', role: 'Marketplace & RBAC setup', technologies: ['Laravel', 'Inertia.js', 'Vue 3', 'Pulse', 'Sentry'] },
        { repo: 'laravel-vue-ecom-platform', title: 'Laravel + Vue E-Commerce Platform', category: 'Mobility & Commerce', status: 'Showcase', summary: 'Configurable e-commerce platform supporting store presets, theme engine concepts, Algolia search, TipTap editing, and Sanctum auth.', role: 'Modernization & architecture', technologies: ['Laravel', 'Inertia.js', 'Vue 3', 'Algolia', 'TipTap'] },
        { repo: 'online-tuition-lms-crm', title: 'Online Tuition LMS & CRM', category: 'EdTech & Health', status: 'Showcase', summary: 'Multi-tenant tutoring platform covering leads, demos, batches, attendance, fee instalments, receipts, payouts, and replacements.', role: 'Multi-tenant LMS & billing', technologies: ['Laravel', 'Inertia.js', 'Vue 3', 'Sanctum'] },
        { repo: 'poshanpro-nutrition-platform', title: 'PoshanPro — Nutrition Platform', category: 'EdTech & Health', status: 'Showcase', summary: 'Health and nutrition coaching platform with consultation booking, enrollments, progress logs, client reports, CMS, and payments.', role: 'Coaching workflows & CMS', technologies: ['Laravel', 'Inertia.js', 'Vue 3', 'Sanctum'] },
        { repo: 'my-finance-planner', title: 'My Finance Planner', category: 'Web application', status: 'Showcase', summary: 'Personal finance planning web app with budgeting analytics, currency utilities, and interactive ApexCharts visualizations.', role: 'API & data visualization', technologies: ['Laravel', 'Sanctum', 'Vue 3', 'Pinia', 'ApexCharts'] },
        { repo: 'apollo-ftp-file-transfer', title: 'Apollo — FTP/SFTP File Transfer', category: 'Web application', status: 'Showcase', summary: 'Server-to-server file transfer utility supporting saved FTP/SFTP connections, batch queues, and per-item transfer tracking.', role: 'Filesystem & batch queue UI', technologies: ['Laravel', 'Inertia.js', 'Vue 3', 'Flysystem FTP/SFTP'] },
        { repo: 'google-maps-lead-extractor', title: 'Google Maps Lead Extractor', category: 'Web application', status: 'Showcase', summary: 'Manifest V3 Chrome Extension organizing structured business listings from search results with one-click CSV/Excel export.', role: 'Extension & export workflow', technologies: ['Chrome MV3', 'JavaScript', 'CSV/Excel Export'] }
    ];

    function esc(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    // Render toolkit
    const toolkitGrid = document.getElementById('toolkit-grid');
    toolkitGrid.innerHTML = skillGroups.map(function (group, idx) {
        const itemsHtml = group.items.map(function (it) {
            return '<li><strong>' + esc(it.name) + '</strong><span>' + esc(it.desc) + '</span></li>';
        }).join('');
        const reposHtml = (group.repos && group.repos.length)
            ? '<div class="toolkit-repos">' + group.repos.map(function (r) {
                return '<a href="https://github.com/' + GITHUB_USER + '/' + esc(r.slug) + '" target="_blank" rel="noopener noreferrer">' + esc(r.label) + ' ↗</a>';
            }).join('') + '</div>'
            : '';
        return (
            '<article class="toolkit-card' + (idx === 0 ? ' featured' : '') + '">' +
                '<div class="toolkit-top">' +
                    '<span class="toolkit-icon" aria-hidden="true">' + esc(group.icon) + '</span>' +
                    '<span class="toolkit-index">0' + (idx + 1) + '</span>' +
                '</div>' +
                '<h3>' + esc(group.category) + '</h3>' +
                '<ul>' + itemsHtml + '</ul>' +
                reposHtml +
            '</article>'
        );
    }).join('');

    // Categories
    const categories = ['All'].concat(Array.from(new Set(projects.map(function (p) { return p.category; }))));
    const pillsEl = document.getElementById('category-pills');
    let activeCategory = 'All';

    function renderPills() {
        pillsEl.innerHTML = categories.map(function (cat) {
            return '<button type="button" class="cat-pill' + (cat === activeCategory ? ' active' : '') + '" data-cat="' + esc(cat) + '" aria-pressed="' + (cat === activeCategory) + '">' + esc(cat) + '</button>';
        }).join('');
        pillsEl.querySelectorAll('.cat-pill').forEach(function (btn) {
            btn.addEventListener('click', function () {
                activeCategory = btn.getAttribute('data-cat');
                renderPills();
                renderProjects();
            });
        });
    }

    const gridEl = document.getElementById('projects-grid');
    const emptyEl = document.getElementById('empty-state');
    const searchEl = document.getElementById('project-search');

    function renderProjects() {
        const q = (searchEl.value || '').trim().toLowerCase();
        const filtered = projects.filter(function (p) {
            const matchCat = activeCategory === 'All' || p.category === activeCategory;
            const hay = (p.title + ' ' + p.category + ' ' + p.summary + ' ' + p.role + ' ' + p.technologies.join(' ')).toLowerCase();
            return matchCat && (!q || hay.indexOf(q) !== -1);
        });

        emptyEl.hidden = filtered.length > 0;
        gridEl.innerHTML = filtered.map(function (p, i) {
            const coverSlug = p.cover || p.repo;
            const url = p.isLive ? ('https://kumar-alok00071.github.io/') : ('https://github.com/' + GITHUB_USER + '/' + p.repo);
            const tagsHtml = p.technologies.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('');
            const cta = p.isLive ? 'View live portfolio ↗' : 'Read showcase ↗';
            return (
                '<article class="project-card">' +
                    '<div class="project-banner has-cover">' +
                        '<img class="project-cover" src="assets/projects/' + esc(coverSlug) + '.svg" alt="' + esc(p.title) + ' project visual" loading="lazy" width="600" height="216">' +
                        '<span class="p-status">' + esc(p.status) + '</span>' +
                    '</div>' +
                    '<div class="project-body">' +
                        '<div class="project-cat-row"><span>' + esc(p.category) + '</span><span>↗</span></div>' +
                        '<h3><a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(p.title) + '</a></h3>' +
                        '<p>' + esc(p.summary) + '</p>' +
                        '<p style="font-size:12px;margin-top:14px;"><strong>Role:</strong> ' + esc(p.role) + '</p>' +
                        '<div class="project-tags">' + tagsHtml + '</div>' +
                        '<div class="project-footer">' +
                            '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + cta + '</a>' +
                        '</div>' +
                    '</div>' +
                '</article>'
            );
        }).join('');
    }

    searchEl.addEventListener('input', renderProjects);

    // Theme toggle
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            document.documentElement.classList.toggle('dark');
            try {
                localStorage.setItem('portfolio-theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
            } catch (e) {}
        });
    });

    // Mobile drawer
    const mobileNav = document.getElementById('mobile-nav');
    const backdrop = document.getElementById('mobile-backdrop');
    const menuToggle = document.getElementById('menu-toggle');
    const menuGlyph = document.getElementById('menu-glyph');

    function setMenu(open) {
        mobileNav.hidden = !open;
        backdrop.hidden = !open;
        menuToggle.setAttribute('aria-expanded', String(open));
        menuGlyph.textContent = open ? '×' : '☰';
    }

    menuToggle.addEventListener('click', function () { setMenu(mobileNav.hidden); });
    backdrop.addEventListener('click', function () { setMenu(false); });
    mobileNav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !mobileNav.hidden) { setMenu(false); }
    });

    // Scroll spy
    const navItems = document.querySelectorAll('.sidebar-nav .nav-item');
    const sections = document.querySelectorAll('main section[id]');
    if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver(function (entries) {
            const visible = entries
                .filter(function (e) { return e.isIntersecting; })
                .sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; })[0];
            if (visible) {
                navItems.forEach(function (item) {
                    item.classList.toggle('active', item.getAttribute('data-section') === visible.target.id);
                });
            }
        }, { rootMargin: '-15% 0px -65% 0px', threshold: [0, 0.15, 0.35, 0.6] });
        sections.forEach(function (s) { obs.observe(s); });
    }

    // Contact form: send to Email first (FormSubmit.co), then open WhatsApp
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        const CONTACT_EMAIL = 'kumar.alok00071@gmail.com';
        const WHATSAPP_NUMBER = '919315444804';
        // Live Google Apps Script API (saves backup to Google Sheets + emails kumar.alok00071@gmail.com + returns whatsapp_url)
        const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxXFqBT8YPeaYbEgFEkxOpvMamDa1oV6ILaW4xNw19y1hetDbz4CnYqj3f0_tE3aDIp-A/exec';
        // Optional: once your Laravel app is deployed, set this to e.g. 'https://your-domain.com/api/enquiries'
        const LARAVEL_API_URL = '';
        const statusEl = document.getElementById('form-status');
        const errorEl = document.getElementById('form-error');
        const submitBtn = document.getElementById('cf-submit');
        const submitLabel = document.getElementById('cf-submit-label');
        const whatsappBtn = document.getElementById('cf-whatsapp');

        function buildWhatsappMessageUrl(name, email, phone, company, opportunity, message) {
            const waLines = [
                'Hi Alok, new portfolio enquiry:',
                'Name: ' + name,
                'Email: ' + email
            ];
            if (phone) { waLines.push('Phone: ' + phone); }
            if (company) { waLines.push('Company: ' + company); }
            if (opportunity) { waLines.push('Role: ' + opportunity); }
            waLines.push('', 'Message:', message);
            return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(waLines.join('\n'));
        }

        function readAndValidate() {
            const name = document.getElementById('cf-name').value.trim();
            const email = document.getElementById('cf-email').value.trim();
            const phone = (document.getElementById('cf-phone') ? document.getElementById('cf-phone').value.trim() : '');
            const company = document.getElementById('cf-company').value.trim();
            const opportunity = document.getElementById('cf-opportunity').value.trim();
            const message = document.getElementById('cf-message').value.trim();
            const honey = document.getElementById('cf-website').value.trim();
            const consent = document.getElementById('cf-consent').checked;

            if (honey) { return null; }
            if (!name || !email || !message) {
                errorEl.textContent = 'Please fill in your name, work email, and message.';
                errorEl.hidden = false;
                return null;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                errorEl.textContent = 'Please enter a valid work email address.';
                errorEl.hidden = false;
                return null;
            }
            if (!consent) {
                errorEl.textContent = 'Please tick the consent checkbox to proceed.';
                errorEl.hidden = false;
                return null;
            }
            return { name, email, phone, company, opportunity, message };
        }

        contactForm.addEventListener('submit', async function (e) {
            statusEl.hidden = true;
            errorEl.hidden = true;

            const data = readAndValidate();
            if (!data) {
                e.preventDefault();
                return;
            }
            const { name, email, phone, company, opportunity, message } = data;
            const fullMessage = phone ? ('Phone / WhatsApp: ' + phone + '\n\n' + message) : message;
            const waUrl = buildWhatsappMessageUrl(name, email, phone, company, opportunity, message);
            const mailSubject = 'Portfolio Enquiry from ' + name + (company ? ' (' + company + ')' : '');
            const subjectInput = document.getElementById('cf-subject');
            if (subjectInput) { subjectInput.value = mailSubject; }

            // If a deployed Laravel backend API URL is configured, submit via JSON API instead
            if (LARAVEL_API_URL) {
                e.preventDefault();
                submitBtn.disabled = true;
                submitLabel.textContent = 'Sending...';
                try {
                    const res = await fetch(LARAVEL_API_URL, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Accept': 'application/json'
                        },
                        body: JSON.stringify({
                            name: name,
                            email: email,
                            company: company || null,
                            opportunity: opportunity || null,
                            message: fullMessage,
                            consent: true
                        })
                    });
                    const payload = await res.json().catch(function () { return {}; });
                    if (!res.ok) { throw new Error(payload.message || 'API error'); }
                    const finalWaUrl = payload.whatsapp_url || waUrl;
                    statusEl.innerHTML =
                        '<strong>Message sent successfully!</strong> Thank you, ' + esc(name) + ' — your enquiry has been sent.<br>' +
                        '<a class="wa-followup" href="' + esc(finalWaUrl) + '" target="_blank" rel="noopener noreferrer">Send a copy on WhatsApp ↗</a>';
                    statusEl.hidden = false;
                    statusEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    contactForm.reset();
                    window.open(finalWaUrl, '_blank', 'noopener,noreferrer');
                } catch (err) {
                    errorEl.innerHTML =
                        'Could not reach the backend API. Send directly via WhatsApp:<br>' +
                        '<a class="wa-followup" href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer">Send via WhatsApp ↗</a>';
                    errorEl.hidden = false;
                } finally {
                    submitBtn.disabled = false;
                    submitLabel.textContent = 'Send via Email & WhatsApp';
                }
                return;
            }

            // Primary mode: Google Apps Script Web App (saves to Google Sheet + sends real Gmail + returns whatsapp_url)
            if (GOOGLE_SCRIPT_URL) {
                e.preventDefault();
                submitBtn.disabled = true;
                submitLabel.textContent = 'Sending...';
                statusEl.innerHTML = '<strong>Sending your enquiry…</strong> Please wait a moment.';
                statusEl.hidden = false;
                statusEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

                const params = new URLSearchParams();
                params.append('name', name);
                params.append('email', email);
                params.append('phone', phone || 'Not specified');
                params.append('company', company || 'Not specified');
                params.append('opportunity', opportunity || 'Not specified');
                params.append('message', message);

                try {
                    // mode: 'no-cors' avoids Google Apps Script's cross-domain 302 redirect CORS block
                    // while delivering the URLSearchParams POST cleanly to doPost (which sends real Gmail).
                    await fetch(GOOGLE_SCRIPT_URL, {
                        method: 'POST',
                        mode: 'no-cors',
                        body: params
                    });
                    statusEl.innerHTML =
                        '<strong>Message sent successfully!</strong> Thank you, ' + esc(name) + ' — your enquiry has been sent to <strong>' + esc(CONTACT_EMAIL) + '</strong>.<br>' +
                        '<a class="wa-followup" href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer">Open WhatsApp to send a copy ↗</a>';
                    statusEl.hidden = false;
                    statusEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    contactForm.reset();
                    window.open(waUrl, '_blank', 'noopener,noreferrer');
                } catch (err) {
                    statusEl.hidden = true;
                    errorEl.innerHTML =
                        '<strong>Could not reach the email API right now.</strong> Send your pre-filled message directly:<br>' +
                        '<a class="wa-followup" href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer">Send via WhatsApp ↗</a>';
                    errorEl.hidden = false;
                    errorEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                } finally {
                    submitBtn.disabled = false;
                    submitLabel.textContent = 'Send via Email & WhatsApp';
                }
                return;
            }

            // Default fallback mode: native hidden-iframe POST to FormSubmit
            // to https://formsubmit.co/kumar.alok00071@gmail.com (avoids AJAX/CORS hangs),
            // show an immediate confirmation banner, and open WhatsApp with the same message.
            setTimeout(function () {
                statusEl.innerHTML =
                    '<strong>Message sent successfully!</strong> Thank you, ' + esc(name) + ' — your enquiry has been submitted to <strong>' + esc(CONTACT_EMAIL) + '</strong>.<br>' +
                    '<a class="wa-followup" href="' + esc(waUrl) + '" target="_blank" rel="noopener noreferrer">Open WhatsApp to send a copy ↗</a>';
                statusEl.hidden = false;
                statusEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                contactForm.reset();
                window.open(waUrl, '_blank', 'noopener,noreferrer');
            }, 300);
        });
    }

    // Floating "Let's talk" button on right side
    const letsTalkFab = document.getElementById('lets-talk-fab');
    const contactSectionEl = document.getElementById('contact');
    const contactFormEl = document.getElementById('contact-form');
    if (letsTalkFab && contactSectionEl) {
        letsTalkFab.addEventListener('click', function () {
            const target = contactFormEl || contactSectionEl;
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(function () {
                const nameInput = document.getElementById('cf-name');
                if (nameInput) { nameInput.focus({ preventScroll: true }); }
            }, 500);
        });
        if ('IntersectionObserver' in window) {
            const fabObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    letsTalkFab.classList.toggle('is-hidden', entry.isIntersecting);
                });
            }, { threshold: 0.2 });
            fabObserver.observe(contactSectionEl);
        }
    }

    document.getElementById('sidebar-year').textContent = new Date().getFullYear();
    document.getElementById('sidebar-project-count').textContent = String(projects.length).padStart(2, '0');
    renderPills();
    renderProjects();
})();
