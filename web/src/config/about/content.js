import { mockProjects } from '../../mock/data.js'
import { formatProjectPeriod, projectCopy } from '../../mock/public-copy.js'

const avtImage = '/media/avt.webp'
const experiencePhoto = {
  image: '/media/experience.webp',
  imageClassName: 'object-[center_78%]',
}
const flowerImage = '/media/hoacuc.webp'

const sharedSkills = [
  {
    key: 'programming',
    items: ['TypeScript', 'JavaScript (ES6+)', 'Python', 'SQL'],
  },
  {
    key: 'frontend',
    items: ['React', 'Next.js 16', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    key: 'backend',
    items: [
      'Node.js',
      'Express.js',
      'Flask',
      'RESTful API',
      'JWT',
      'OAuth 2.0',
      'RBAC',
      'Socket.IO',
    ],
  },
  {
    key: 'database',
    items: [
      'PostgreSQL',
      'MySQL',
      'Prisma',
      'SQLAlchemy',
      'Cloudinary',
      'Meilisearch',
    ],
  },
  {
    key: 'tools',
    items: ['Docker', 'Git', 'GitHub', 'GitHub Actions', 'basic CI/CD', 'Figma'],
  },
]

const skillNames = {
  en: {
    programming: 'Programming Languages',
    frontend: 'Frontend',
    backend: 'Backend',
    database: 'Database',
    tools: 'Tools',
  },
  vi: {
    programming: 'Ngôn ngữ lập trình',
    frontend: 'Frontend',
    backend: 'Backend',
    database: 'Cơ sở dữ liệu',
    tools: 'Công cụ',
  },
}

const vietnameseSkills = {
  'basic CI/CD': 'CI/CD cơ bản',
}

function localizedSkills(locale) {
  return sharedSkills.map((group) => ({
    name: skillNames[locale][group.key],
    items: locale === 'vi' ? group.items.map(item => vietnameseSkills[item] ?? item) : group.items,
  }))
}

function projectTimeline(locale) {
  return mockProjects.filter(project => !['shoeshop', 'hope-vn'].includes(project.slug)).reverse().map(project => {
    const copy = projectCopy(project, locale)
    return {
      period: formatProjectPeriod(project.period, locale),
      title: copy.title,
      role: project.role[locale],
      text: copy.content.split('\n\n'),
    }
  })
}

export const aboutContent = {
  en: [
    {
      id: 'story',
      eyebrow: '01',
      label: 'MY STORY',
      title: 'My story',
      image: avtImage,
      alt: 'Portrait photo of Luân Đỗ',
      body: [
        'I’m Luân Đỗ, a final-year Software Engineering student with hands-on experience developing web applications and solving real-world business problems.',
        'I enjoy building software that scales, is easy to use, and stays maintainable. I’m looking for a developer internship or entry-level role where I can apply my skills and grow as a full-stack developer.',
        'Outside of code, I enjoy playing badminton to stay active and listening to music to recharge creative focus.',
      ],
      quote: 'Reliable software is built from small decisions repeated well.',
    },
    {
      id: 'experience',
      eyebrow: '02',
      label: 'EDUCATION & EXPERIENCE',
      title: 'Education & Experience.',
      ...experiencePhoto,
      alt: 'Two students holding award certificates and a trophy',
      timeline: [
        ...projectTimeline('en'),
        {
          period: '2023 – Present',
          title: 'Nguyen Tat Thanh University (NTTU)',
          role: 'Software Engineering Technology',
          text: [
            'GPA: 3.47 / 4',
            'Top 3 - University Software Engineering Competition, academic year 2024-2025.',
            'Top 3 - University Artificial Intelligence Competition, academic year 2025-2026.',
          ],
        },
      ],
    },
    {
      id: 'skills',
      eyebrow: '03',
      label: 'SKILLS',
      title: 'Skills.',
      image: flowerImage,
      alt: 'White chrysanthemum flowers',
      groups: localizedSkills('en'),
    },
  ],
  vi: [
    {
      id: 'story',
      eyebrow: '01',
      label: 'CÂU CHUYỆN',
      title: 'Câu chuyện của tôi',
      image: avtImage,
      alt: 'Ảnh chân dung Luân Đỗ',
      body: [
        'Tôi là Đỗ Đặng Minh Luân, sinh viên năm cuối ngành Công nghệ Kỹ thuật Phần mềm. Qua các dự án, tôi đã trực tiếp phát triển ứng dụng web để giải quyết bài toán thực tế.',
        'Tôi thích xây dựng phần mềm dễ sử dụng, dễ bảo trì và có thể mở rộng. Tôi đang tìm vị trí Developer Intern hoặc Fresher để áp dụng kỹ năng và phát triển theo hướng full-stack.',
        'Ngoài lập trình, tôi thích chơi cầu lông để rèn luyện thể lực và nghe nhạc để cân bằng cuộc sống.',
      ],
      quote: 'Phần mềm đáng tin cậy được tạo nên từ những quyết định nhỏ được lặp lại đúng cách.',
    },
    {
      id: 'experience',
      eyebrow: '02',
      label: 'HỌC VẤN & KINH NGHIỆM',
      title: 'Học vấn & Kinh nghiệm.',
      ...experiencePhoto,
      alt: 'Hai sinh viên cầm giấy chứng nhận và cúp lưu niệm',
      timeline: [
        ...projectTimeline('vi'),
        {
          period: '2023 – Hiện tại',
          title: 'Đại học Nguyễn Tất Thành (NTTU)',
          role: 'Công nghệ kỹ thuật phần mềm',
          text: [
            'Điểm trung bình: 3,47 / 4',
            'Top 3 cuộc thi Công nghệ phần mềm cấp trường, năm học 2024-2025.',
            'Top 3 cuộc thi Trí tuệ nhân tạo cấp trường, năm học 2025-2026.',
          ],
        },
      ],
    },
    {
      id: 'skills',
      eyebrow: '03',
      label: 'KỸ NĂNG',
      title: 'Kỹ năng.',
      image: flowerImage,
      alt: 'Ảnh hoa cúc trắng',
      groups: localizedSkills('vi'),
    },
  ],
}

export const aboutSections = aboutContent.en
