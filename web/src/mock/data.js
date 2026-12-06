/**
 * Local mock database for portfolio frontend.
 * Based on Do Dang Minh Luan's CV and public project repositories.
 * Projects are ordered chronologically from oldest to newest (từ cũ đến mới).
 */

export const mockProjectTags = [
  { id: 'pt-1', name: 'Full Stack', slug: 'full-stack' },
  { id: 'pt-2', name: 'Web Application', slug: 'web-application' },
  { id: 'pt-3', name: 'AI & Machine Learning', slug: 'ai' },
  { id: 'pt-4', name: 'Developer Tooling', slug: 'developer-tooling' },
  { id: 'pt-5', name: 'Automation', slug: 'automation' },
  { id: 'pt-6', name: 'Rental Platform', slug: 'rental-platform' },
]

export const mockTechnologies = [
  { id: 'tech-1', name: 'TypeScript', slug: 'typescript', type: 'LANGUAGE' },
  { id: 'tech-2', name: 'JavaScript', slug: 'javascript', type: 'LANGUAGE' },
  { id: 'tech-3', name: 'Python', slug: 'python', type: 'LANGUAGE' },
  { id: 'tech-4', name: 'SQL', slug: 'sql', type: 'LANGUAGE' },
  { id: 'tech-5', name: 'React', slug: 'react', type: 'LIBRARY' },
  { id: 'tech-6', name: 'Next.js 16', slug: 'next-js', type: 'FRAMEWORK' },
  { id: 'tech-7', name: 'Tailwind CSS', slug: 'tailwind-css', type: 'FRAMEWORK' },
  { id: 'tech-8', name: 'Node.js', slug: 'node-js', type: 'FRAMEWORK' },
  { id: 'tech-9', name: 'Express.js', slug: 'express', type: 'FRAMEWORK' },
  { id: 'tech-10', name: 'Flask', slug: 'flask', type: 'FRAMEWORK' },
  { id: 'tech-11', name: 'PostgreSQL', slug: 'postgresql', type: 'DATABASE' },
  { id: 'tech-12', name: 'MySQL', slug: 'mysql', type: 'DATABASE' },
  { id: 'tech-13', name: 'Prisma', slug: 'prisma', type: 'TOOL' },
  { id: 'tech-14', name: 'Playwright', slug: 'playwright', type: 'TOOL' },
  { id: 'tech-15', name: 'Docker', slug: 'docker', type: 'TOOL' },
  { id: 'tech-16', name: 'SignalR', slug: 'signalr', type: 'LIBRARY' },
  { id: 'tech-17', name: 'Socket.IO', slug: 'socket-io', type: 'LIBRARY' },
  { id: 'tech-18', name: 'WebRTC', slug: 'webrtc', type: 'LIBRARY' },
  { id: 'tech-19', name: 'XLM-RoBERTa', slug: 'xlm-roberta', type: 'OTHER' },
  { id: 'tech-20', name: 'Zod', slug: 'zod', type: 'LIBRARY' },
  { id: 'tech-21', name: 'Firebase', slug: 'firebase', type: 'OTHER' },
  { id: 'tech-22', name: 'Next.js', slug: 'next-js-unversioned', type: 'FRAMEWORK' },
  { id: 'tech-23', name: 'React 19', slug: 'react-19', type: 'LIBRARY' },
  { id: 'tech-24', name: 'Tailwind CSS 4', slug: 'tailwind-css-4', type: 'FRAMEWORK' },
  { id: 'tech-25', name: 'TanStack Query', slug: 'tanstack-query', type: 'LIBRARY' },
  { id: 'tech-26', name: 'Radix UI', slug: 'radix-ui', type: 'LIBRARY' },
  { id: 'tech-27', name: 'React Hook Form', slug: 'react-hook-form', type: 'LIBRARY' },
  { id: 'tech-28', name: 'Recharts', slug: 'recharts', type: 'LIBRARY' },
  { id: 'tech-29', name: 'RESTful API', slug: 'restful-api', type: 'OTHER' },
  { id: 'tech-30', name: 'TypeScript Compiler API', slug: 'typescript-compiler-api', type: 'TOOL' },
  { id: 'tech-31', name: 'AABB', slug: 'aabb', type: 'OTHER' },
  { id: 'tech-32', name: 'OKLCH', slug: 'oklch', type: 'OTHER' },
  { id: 'tech-33', name: 'Hugging Face Transformers', slug: 'hugging-face-transformers', type: 'LIBRARY' },
  { id: 'tech-34', name: 'LSTM', slug: 'lstm', type: 'OTHER' },
  { id: 'tech-35', name: 'spaCy', slug: 'spacy', type: 'LIBRARY' },
  { id: 'tech-36', name: 'Nginx', slug: 'nginx', type: 'TOOL' },
  { id: 'tech-37', name: 'Next.js 15', slug: 'next-js-15', type: 'FRAMEWORK' },
  { id: 'tech-38', name: 'Material UI', slug: 'material-ui', type: 'LIBRARY' },
  { id: 'tech-39', name: 'Zustand', slug: 'zustand', type: 'LIBRARY' },
  { id: 'tech-40', name: 'Axios', slug: 'axios', type: 'LIBRARY' },
  { id: 'tech-41', name: 'Cloudinary', slug: 'cloudinary', type: 'OTHER' },
  { id: 'tech-42', name: 'STOMP', slug: 'stomp', type: 'OTHER' },
  { id: 'tech-43', name: 'SockJS', slug: 'sockjs', type: 'LIBRARY' },
  { id: 'tech-44', name: 'PHP', slug: 'php', type: 'LANGUAGE' },
  { id: 'tech-45', name: 'Laravel 12', slug: 'laravel-12', type: 'FRAMEWORK' },
  { id: 'tech-46', name: 'Blade', slug: 'blade', type: 'OTHER' },
  { id: 'tech-47', name: 'Alpine.js', slug: 'alpine-js', type: 'LIBRARY' },
  { id: 'tech-48', name: 'Laravel Scout', slug: 'laravel-scout', type: 'LIBRARY' },
  { id: 'tech-49', name: 'Meilisearch', slug: 'meilisearch', type: 'TOOL' },
]

const tagMap = Object.fromEntries(mockProjectTags.map((t) => [t.slug, t]))
const techMap = Object.fromEntries(mockTechnologies.map((t) => [t.slug, t]))

const getTags = (slugs) => slugs.map((slug) => tagMap[slug]).filter(Boolean)
const getTechs = (slugs) => slugs.map((slug) => techMap[slug]).filter(Boolean)
const frontendRole = { vi: 'Frontend Developer', en: 'Frontend Developer' }
const fullStackRole = { vi: 'Full-stack Developer', en: 'Full-stack Developer' }

export const mockProjects = [
  {
    id: 'proj-4',
    title: 'Hope VN – Support Platform for People with Disabilities',
    slug: 'hope-vn',
    period: { start: '2025-07', end: '2025-10' },
    role: frontendRole,
    summary:
      'A platform that connects people with disabilities to job opportunities and community support through recruitment, requests for help, and fundraising.',
    content: `Hope VN helps people with disabilities find work and access community support. Job seekers can create and manage CVs, apply for jobs, and connect with employers who post openings on the platform.

Members can publish requests for help, organize fundraisers, and track donations.`,
    thumbnailUrl: '/mock/hope-vn.webp',
    demoUrl: 'https://fe-hope-vn-version.vercel.app/',
    githubUrl: 'https://github.com/MinLD/Fe_HopeVn_Version',
    sourceUrl: 'https://github.com/MinLD/Fe_HopeVn_Version',
    status: 'PUBLISHED',
    featured: true,
    year: 2025,
    publishedAt: '2025-10-22T13:51:03Z',
    createdAt: '2025-07-23T14:42:00Z',
    updatedAt: '2025-10-22T13:51:03Z',
    tags: getTags(['web-application']),
    technologies: getTechs([
      'typescript', 'next-js-15', 'react-19', 'material-ui', 'zustand', 'axios', 'cloudinary', 'stomp', 'sockjs',
    ]),
  },
  {
    id: 'proj-5',
    title: 'ShoeShop – Online Shoe Store',
    slug: 'shoeshop',
    period: { start: '2025-11', end: '2025-12' },
    role: fullStackRole,
    summary: 'An online shoe store with product variants, instant search, a shopping cart, and a dashboard for managing products and orders.',
    content: `ShoeShop lets customers browse and filter shoes, select sizes and colors, add products to their cart, and place and track orders.

Built the storefront with Blade, Tailwind CSS, and Alpine.js. Integrated Meilisearch through Laravel Scout for instant, typo-tolerant search and used Cloudinary for product images.

Built an admin dashboard for managing products, variants, inventory, and orders. Order snapshots preserve the purchased item details when the catalog changes.`,
    thumbnailUrl: '/mock/shoeshop.webp',
    screenshots: [
      { src: '/mock/shoeshop.webp', width: 1200, height: 709, title: { vi: 'Chi tiết sản phẩm', en: 'Product details' } },
      { src: '/media/shoeshop-catalog.webp', width: 1200, height: 631, title: { vi: 'Danh mục và bộ lọc', en: 'Catalog and filters' } },
    ],
    demoUrl: null,
    githubUrl: 'https://github.com/MinLD/Shoes_Laravel_V12',
    sourceUrl: 'https://github.com/MinLD/Shoes_Laravel_V12',
    status: 'PUBLISHED',
    featured: true,
    year: 2025,
    publishedAt: '2025-12-27T00:00:00Z',
    createdAt: '2025-11-05T15:27:55Z',
    updatedAt: '2025-12-09T14:04:37Z',
    tags: getTags(['full-stack', 'web-application']),
    technologies: getTechs([
      'php', 'laravel-12', 'mysql', 'blade', 'tailwind-css', 'alpine-js', 'laravel-scout', 'meilisearch', 'cloudinary',
    ]),
  },
  {
    id: 'proj-1',
    title: 'CineFluent - AI-Powered English Learning Through Movies',
    slug: 'cinefluent',
    period: { start: '2025-12', end: '2026-05' },
    role: fullStackRole,
    summary:
      'AI-powered English learning platform with bilingual subtitles, flashcards, listening, speaking, and WebRTC video calls.',
    content: `CineFluent is an AI-powered English learning platform that helps users learn English intuitively through movies, contextual vocabulary, and interactive speaking exercises.

Developed bilingual subtitles, flashcards, listening dictation, speaking shadowing, and WebRTC video call practice.

Applied Natural Language Processing and Deep Learning models: fine-tuned XLM-RoBERTa for 12-tense grammatical classification, trained DKT-LSTM for knowledge tracing to estimate learner mastery, and used spaCy to generate contextual cloze exercises from movie subtitles.

Architecture integrates Next.js and TypeScript on frontend, Python/Flask on AI services, Socket.IO and WebRTC for real-time collaboration, containerized via Docker and Nginx.`,
    thumbnailUrl:
      '/mock/cinefluent.webp',
    demoUrl: null,
    githubUrl: 'https://github.com/MinLD/CineFluent-Project',
    sourceUrl: 'https://github.com/MinLD/CineFluent-Project',
    status: 'PUBLISHED',
    featured: true,
    year: 2025,
    publishedAt: '2025-12-01T08:00:00.000Z',
    createdAt: '2025-12-01T08:00:00.000Z',
    updatedAt: '2026-05-30T10:00:00.000Z',
    tags: getTags(['full-stack', 'web-application', 'ai']),
    technologies: getTechs([
      'next-js-unversioned',
      'typescript',
      'python',
      'flask',
      'hugging-face-transformers',
      'xlm-roberta',
      'lstm',
      'spacy',
      'mysql',
      'webrtc',
      'socket-io',
      'docker',
      'nginx',
    ]),
  },
  {
    id: 'proj-2',
    title: 'Lutest - Automated Web UI Testing',
    slug: 'lutest',
    period: { start: '2026-05', end: '2026-08' },
    role: fullStackRole,
    summary:
      'Local-first automated UI testing tool using AST analysis, Playwright, and AABB algorithm to detect element overlaps, overflow, and layout issues.',
    content: `Lutest is a local-first automated UI testing tool designed to catch visual regressions and accessibility defects early in the development lifecycle.

Developed using AST analysis with TypeScript Compiler API and Playwright to scan routes, capture responsive screenshots, and analyze DOM geometry.

Applied the Axis-Aligned Bounding Box (AABB) algorithm to detect element overlaps, overflow, and layout issues across multiple viewports.

Implemented WCAG contrast checks and visual reports with screenshots and actionable fix recommendations with OKLCH-based color suggestions.`,
    thumbnailUrl:
      '/mock/lutest.webp',
    demoUrl: null,
    githubUrl: 'https://github.com/MinLD/lutest',
    sourceUrl: 'https://github.com/MinLD/lutest',
    status: 'PUBLISHED',
    featured: true,
    year: 2026,
    publishedAt: '2026-05-01T08:00:00.000Z',
    createdAt: '2026-05-01T08:00:00.000Z',
    updatedAt: '2026-08-20T10:00:00.000Z',
    tags: getTags(['full-stack', 'developer-tooling', 'automation']),
    technologies: getTechs([
      'next-js-unversioned',
      'typescript',
      'node-js',
      'express',
      'playwright',
      'typescript-compiler-api',
      'aabb',
      'oklch',
    ]),
  },
  {
    id: 'proj-3',
    title: 'DPRENTAL – Construction Equipment Rental Platform',
    slug: 'dprental',
    period: { start: '2026-08', end: null },
    role: frontendRole,
    summary:
      'A marketplace connecting construction equipment renters and suppliers, from booking and payment through delivery, returns, and disputes.',
    content: `A construction equipment rental marketplace connecting suppliers and renters, supporting the complete rental lifecycle from booking and payment to delivery, returns, and dispute resolution.

Responsible for end-to-end frontend development across three user roles (Renter, Supplier, and Administrator), including modular architecture, reusable UI components, RESTful API integration, role-based access control, QR payments, real-time notifications, and analytics dashboards.`,
    thumbnailUrl:
      '/mock/dprental.webp',
    demoUrl: 'https://dpurental.id.vn/',
    githubUrl: 'https://github.com/MinLD/RENTAL.FRONTEND',
    sourceUrl: 'https://github.com/MinLD/RENTAL.FRONTEND',
    status: 'PUBLISHED',
    featured: true,
    year: 2026,
    publishedAt: '2026-08-01T08:00:00.000Z',
    createdAt: '2026-08-01T08:00:00.000Z',
    updatedAt: '2026-08-25T14:00:00.000Z',
    tags: getTags(['full-stack', 'web-application', 'rental-platform']),
    technologies: getTechs([
      'next-js',
      'react-19',
      'typescript',
      'tailwind-css-4',
      'tanstack-query',
      'radix-ui',
      'react-hook-form',
      'zod',
      'firebase',
      'signalr',
      'recharts',
      'restful-api',
    ]),
  },
]

export const mockMomentCategories = [
  { id: 'mc-1', name: 'Coding & Projects', slug: 'coding' },
  { id: 'mc-2', name: 'University & Competitions', slug: 'university' },
  { id: 'mc-3', name: 'Daily Life', slug: 'daily-life' },
  { id: 'mc-4', name: 'Badminton & Music', slug: 'lifestyle' },
]

export const mockMomentTags = [
  { id: 'mt-1', name: '#BuildInPublic', slug: 'buildinpublic' },
  { id: 'mt-2', name: '#Fullstack', slug: 'fullstack' },
  { id: 'mt-3', name: '#NTTU', slug: 'nttu' },
  { id: 'mt-4', name: '#AIProjects', slug: 'aiprojects' },
  { id: 'mt-5', name: '#DeskSetup', slug: 'desksetup' },
  { id: 'mt-6', name: '#Badminton', slug: 'badminton' },
]

const momentCatMap = Object.fromEntries(mockMomentCategories.map((c) => [c.slug, c]))
const momentTagMap = Object.fromEntries(mockMomentTags.map((t) => [t.slug, t]))

const getMomentCats = (slugs) => slugs.map((slug) => momentCatMap[slug]).filter(Boolean)
const getMomentTagsList = (slugs) => slugs.map((slug) => momentTagMap[slug]).filter(Boolean)

export const mockMoments = [
  {
    id: 'moment-1',
    content:
      'Hoàn thiện luồng kiểm thử giao diện tự động với Lutest: tích hợp thuật toán AABB và xuất báo cáo gợi ý màu OKLCH.',
    status: 'PUBLISHED',
    publishedAt: '2026-06-15T10:00:00.000Z',
    createdAt: '2026-06-15T10:00:00.000Z',
    categories: getMomentCats(['coding']),
    tags: getMomentTagsList(['buildinpublic', 'fullstack']),
    images: [
      {
        id: 'img-1',
        url: '/mock/coding.webp',
        altText: 'Testing and coding session on desktop',
        sortOrder: 0,
        createdAt: '2026-06-15T10:00:00.000Z',
      },
    ],
  },
  {
    id: 'moment-2',
    content:
      'Top 3 - Cuộc thi Trí tuệ nhân tạo cấp trường Đại học Nguyễn Tất Thành (NTTU) năm học 2025-2026.',
    status: 'PUBLISHED',
    publishedAt: '2026-03-20T14:30:00.000Z',
    createdAt: '2026-03-20T14:30:00.000Z',
    categories: getMomentCats(['university']),
    tags: getMomentTagsList(['nttu', 'aiprojects']),
    images: [
      {
        id: 'img-2',
        url: '/mock/university-ai.webp',
        altText: 'University competition milestone',
        sortOrder: 0,
        createdAt: '2026-03-20T14:30:00.000Z',
      },
    ],
  },
  {
    id: 'moment-3',
    content:
      'Huấn luyện mô hình DKT-LSTM theo dõi tiến độ người học và tích hợp fine-tuned XLM-RoBERTa cho CineFluent.',
    status: 'PUBLISHED',
    publishedAt: '2026-02-10T16:20:00.000Z',
    createdAt: '2026-02-10T16:20:00.000Z',
    categories: getMomentCats(['coding']),
    tags: getMomentTagsList(['aiprojects', 'fullstack']),
    images: [
      {
        id: 'img-3',
        url: '/mock/ai-development.webp',
        altText: 'AI and deep learning development',
        sortOrder: 0,
        createdAt: '2026-02-10T16:20:00.000Z',
      },
    ],
  },
  {
    id: 'moment-4',
    content:
      'Top 3 - Cuộc thi Công nghệ phần mềm cấp trường Đại học Nguyễn Tất Thành (NTTU) năm học 2024-2025.',
    status: 'PUBLISHED',
    publishedAt: '2025-05-18T09:15:00.000Z',
    createdAt: '2025-05-18T09:15:00.000Z',
    categories: getMomentCats(['university']),
    tags: getMomentTagsList(['nttu']),
    images: [
      {
        id: 'img-4',
        url: '/mock/university-engineering.webp',
        altText: 'Software Engineering competition at university',
        sortOrder: 0,
        createdAt: '2025-05-18T09:15:00.000Z',
      },
    ],
  },
  {
    id: 'moment-5',
    content:
      'Phát triển tính năng thông báo theo thời gian thực với SignalR và phân quyền RBAC cho DPRENTAL.',
    status: 'PUBLISHED',
    publishedAt: '2026-08-18T15:00:00.000Z',
    createdAt: '2026-08-18T15:00:00.000Z',
    categories: getMomentCats(['coding']),
    tags: getMomentTagsList(['fullstack', 'buildinpublic']),
    images: [
      {
        id: 'img-5',
        url: '/mock/fullstack.webp',
        altText: 'Fullstack engineering with Next.js and SignalR',
        sortOrder: 0,
        createdAt: '2026-08-18T15:00:00.000Z',
      },
    ],
  },
  {
    id: 'moment-6',
    content:
      'Buổi chiều chơi cầu lông nạp lại năng lượng sau những giờ tập trung giải quyết bài toán kỹ thuật.',
    status: 'PUBLISHED',
    publishedAt: '2026-07-12T17:30:00.000Z',
    createdAt: '2026-07-12T17:30:00.000Z',
    categories: getMomentCats(['lifestyle', 'daily-life']),
    tags: getMomentTagsList(['badminton']),
    images: [
      {
        id: 'img-6',
        url: '/mock/badminton.webp',
        altText: 'Badminton racket and shuttlecock',
        sortOrder: 0,
        createdAt: '2026-07-12T17:30:00.000Z',
      },
    ],
  },
  {
    id: 'moment-7',
    content:
      'Góc làm việc gọn gàng tại TP. Hồ Chí Minh với cà phê và âm nhạc thư giãn trước khi code.',
    status: 'PUBLISHED',
    publishedAt: '2026-08-05T08:30:00.000Z',
    createdAt: '2026-08-05T08:30:00.000Z',
    categories: getMomentCats(['daily-life']),
    tags: getMomentTagsList(['desksetup']),
    images: [
      {
        id: 'img-7',
        url: '/mock/desk-setup.webp',
        altText: 'Minimal desk setup in Ho Chi Minh City',
        sortOrder: 0,
        createdAt: '2026-08-05T08:30:00.000Z',
      },
    ],
  },
]
