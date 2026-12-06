import { mockMoments, mockProjects, mockProjectTags } from './data.js'

const vietnameseProjects = {
  'proj-1': {
    title: 'CineFluent – Học tiếng Anh qua phim với AI',
    summary: 'Nền tảng học tiếng Anh qua phim với phụ đề song ngữ, thẻ từ vựng, bài luyện nghe, nói và gọi video bằng WebRTC.',
    content: `CineFluent giúp người dùng học tiếng Anh tự nhiên qua phim, từ vựng theo ngữ cảnh và bài luyện nói tương tác.

Xây dựng tính năng phụ đề song ngữ, thẻ từ vựng, nghe chép chính tả, nói nhại và luyện giao tiếp qua video với WebRTC.

Áp dụng xử lý ngôn ngữ tự nhiên và học sâu: tinh chỉnh XLM-RoBERTa để phân loại 12 thì tiếng Anh, huấn luyện DKT-LSTM để theo dõi mức độ nắm vững kiến thức, và dùng spaCy để tạo bài điền từ theo ngữ cảnh từ phụ đề phim.

Giao diện được xây dựng với Next.js và TypeScript, dịch vụ AI dùng Python và Flask, còn Socket.IO và WebRTC hỗ trợ tương tác theo thời gian thực. Hệ thống được đóng gói bằng Docker và triển khai với Nginx.`,
  },
  'proj-2': {
    title: 'Lutest – Kiểm thử giao diện web tự động',
    summary: 'Công cụ kiểm thử giao diện chạy trên máy cục bộ, dùng phân tích AST, Playwright và thuật toán AABB để phát hiện chồng lấn, tràn viền và lỗi bố cục.',
    content: `Lutest là công cụ kiểm thử giao diện tự động chạy trên máy cục bộ để phát hiện sớm lỗi thay đổi giao diện và khả năng tiếp cận trong quá trình phát triển.

Phân tích AST bằng TypeScript Compiler API và sử dụng Playwright để quét các trang, chụp ảnh ở nhiều kích thước màn hình và phân tích vị trí các phần tử DOM.

Áp dụng thuật toán hộp bao song song với các trục (AABB) để phát hiện phần tử bị chồng lấn, tràn viền và lỗi bố cục trên nhiều kích thước màn hình.

Kiểm tra độ tương phản theo WCAG và xuất báo cáo kèm ảnh chụp, hướng dẫn khắc phục cùng gợi ý màu dựa trên OKLCH.`,
  },
  'proj-3': {
    title: 'DPRENTAL – Nền tảng cho thuê thiết bị xây dựng',
    summary: 'Nền tảng kết nối bên thuê với nhà cung cấp thiết bị xây dựng, từ đặt thuê và thanh toán đến giao nhận, hoàn trả và giải quyết tranh chấp.',
    content: `Nền tảng cho thuê thiết bị xây dựng, kết nối nhà cung cấp với bên thuê và hỗ trợ toàn bộ quy trình từ đặt thuê, thanh toán đến giao nhận, hoàn trả và giải quyết tranh chấp.

Phụ trách toàn bộ phần phát triển giao diện cho ba nhóm người dùng (bên thuê, nhà cung cấp và quản trị viên), bao gồm xây dựng kiến trúc mô-đun và thành phần giao diện tái sử dụng, tích hợp RESTful API, phân quyền theo vai trò, thanh toán qua mã QR, thông báo theo thời gian thực và bảng điều khiển phân tích.`,
  },
  'proj-4': {
    title: 'Hope VN – Nền tảng hỗ trợ người khuyết tật',
    summary: 'Nền tảng kết nối người khuyết tật với cơ hội việc làm và sự hỗ trợ từ cộng đồng qua tuyển dụng, kêu gọi trợ giúp và quyên góp.',
    content: `Hope VN giúp người khuyết tật tìm việc và tiếp cận sự hỗ trợ từ cộng đồng. Người tìm việc có thể tạo và quản lý CV, ứng tuyển và kết nối với các nhà tuyển dụng đăng tin trên nền tảng.

Thành viên có thể đăng lời kêu gọi trợ giúp, tổ chức quyên góp và theo dõi tiến độ đóng góp.`,
  },
  'proj-5': {
    title: 'ShoeShop – Website bán giày',
    summary: 'Website bán giày với biến thể sản phẩm, tìm kiếm tức thì, giỏ hàng và trang quản trị sản phẩm, đơn hàng.',
    content: `ShoeShop cho phép khách hàng duyệt và lọc danh mục giày, chọn kích cỡ và màu sắc, thêm sản phẩm vào giỏ, đặt hàng và theo dõi đơn hàng.

Xây dựng giao diện cửa hàng bằng Blade, Tailwind CSS và Alpine.js. Tích hợp Meilisearch qua Laravel Scout để trả kết quả tức thì kể cả khi nhập sai chính tả, đồng thời dùng Cloudinary để lưu ảnh sản phẩm.

Xây dựng trang quản trị để quản lý sản phẩm, biến thể, tồn kho và đơn hàng. Hệ thống lưu lại thông tin sản phẩm tại thời điểm đặt hàng để đơn cũ vẫn hiển thị đúng khi danh mục thay đổi.`,
  },
}

// Earlier demo stores may contain a full copy of the seed projects.
// Recognize only those original values so browser edits can stay intact.
const legacyDprentalCopy = {
  summary: 'Construction equipment rental platform for customers, suppliers, and administrators with RBAC and real-time SignalR notifications.',
  contents: [
    `DPRENTAL is a construction equipment rental platform developed for customers, equipment suppliers, and administrators.

Built responsive interfaces for equipment browsing, catalog search, item details, equipment management, organization administration, and user management.

Integrated RESTful APIs, authentication, role-based access control (RBAC), and real-time notifications using SignalR.

Applied reusable component architecture, client-side data fetching with TanStack Query, React Hook Form, and schema validation with Zod.`,
    `DPRENTAL connects construction equipment suppliers with renters across the rental lifecycle: booking, payment, delivery, returns, and dispute resolution.

As a Frontend Developer, I built responsive workflows for renters, suppliers, and administrators using modular, reusable UI components.

I integrated RESTful APIs, role-based access control (RBAC), QR payments, and real-time notifications. I also developed analytics dashboards to help teams track rental activity.`,
  ],
}

const legacyHopeCopy = {
  title: 'Hope VN – Community Support Platform',
  summary: 'A community platform for requesting help, organizing donations, finding jobs, and managing job applications.',
  contents: [
    `Hope VN brings community support and recruitment together. Members can publish requests for help, organize fundraisers, and track their progress.

On the recruitment side, candidates can create and manage CVs and use them to apply for jobs. Employers can post openings, and administrators can review employer registrations.`,
  ],
}

const legacyProjectCopies = new Map([
  ['proj-3', legacyDprentalCopy],
  ['proj-4', legacyHopeCopy],
])

const legacyTechnologyIds = {
  'proj-1': ['tech-6', 'tech-1', 'tech-3', 'tech-10', 'tech-19', 'tech-12', 'tech-18', 'tech-17', 'tech-15'],
  'proj-2': ['tech-6', 'tech-1', 'tech-8', 'tech-9', 'tech-14'],
  'proj-3': ['tech-6', 'tech-5', 'tech-1', 'tech-7', 'tech-20', 'tech-16', 'tech-21'],
}

const legacyVietnameseRoles = new Set([
  'Lập trình viên giao diện',
  'Lập trình viên giao diện và máy chủ',
  'Lập trình viên web toàn diện',
])

const vietnameseProjectTags = {
  'pt-2': 'Ứng dụng web',
  'pt-5': 'Tự động hóa',
  'pt-6': 'Nền tảng cho thuê',
}

const englishMoments = {
  'moment-1': 'Completed Lutest’s automated UI testing workflow by integrating the AABB algorithm and adding reports with OKLCH color suggestions.',
  'moment-2': 'Placed in the top three at Nguyen Tat Thanh University’s Artificial Intelligence Competition in the 2025–2026 academic year.',
  'moment-3': 'Trained a DKT-LSTM model to track learner progress and integrated a fine-tuned XLM-RoBERTa model into CineFluent.',
  'moment-4': 'Placed in the top three at Nguyen Tat Thanh University’s Software Engineering Competition in the 2024–2025 academic year.',
  'moment-5': 'Built real-time SignalR notifications and role-based access control for DPRENTAL.',
  'moment-6': 'An afternoon of badminton to recharge after solving technical problems.',
  'moment-7': 'A tidy workspace in Ho Chi Minh City, with coffee and music before a coding session.',
}

const vietnameseImageAlts = {
  'img-1': 'Lập trình và kiểm thử trên máy tính để bàn',
  'img-2': 'Dấu mốc tại cuộc thi cấp trường',
  'img-3': 'Phát triển mô hình AI và học sâu',
  'img-4': 'Cuộc thi Công nghệ phần mềm cấp trường',
  'img-5': 'Phát triển ứng dụng với Next.js và SignalR',
  'img-6': 'Vợt và quả cầu lông',
  'img-7': 'Góc làm việc tối giản tại TP. Hồ Chí Minh',
}

const byId = items => new Map(items.map(item => [item.id, item]))
const projectSeeds = byId(mockProjects)
const tagSeeds = byId(mockProjectTags)
const momentSeeds = byId(mockMoments)
const imageSeeds = byId(mockMoments.flatMap(moment => moment.images))

// Translate only seed values; any field edited in the browser remains the source of truth.
function seededText(record, field, seeds, translation) {
  return translation && record[field] === seeds.get(record.id)?.[field] ? translation : record[field]
}

export function projectCopy(project, locale) {
  const translation = locale === 'vi' ? vietnameseProjects[project.id] : undefined
  const seed = projectSeeds.get(project.id)
  const legacy = legacyProjectCopies.get(project.id)
  const title = legacy?.title && project.title === legacy.title ? seed.title : project.title
  const summary = legacy && project.summary === legacy.summary ? seed.summary : project.summary
  const content = legacy?.contents.includes(project.content) ? seed.content : project.content
  return {
    title: title === seed?.title ? translation?.title ?? title : title,
    summary: summary === seed?.summary ? translation?.summary ?? summary : summary,
    content: content === seed?.content ? translation?.content ?? content : content,
  }
}

export function projectProfile(project, technologies = []) {
  const seed = projectSeeds.get(project.id)
  const savedTechs = project.technologies ?? []
  const legacyIds = legacyTechnologyIds[project.id]
  const hasLegacyStack = !project.period && legacyIds && savedTechs.length === legacyIds.length &&
    legacyIds.every(id => savedTechs.some(technology => technology.id === id))
  const selectedTechs = hasLegacyStack ? seed.technologies : savedTechs
  const taxonomy = byId(technologies)
  const hasOldDprentalUrl = project.id === 'proj-3' &&
    ['https://dprental.id.vn', 'https://dprental.id.vn/'].includes(project.demoUrl)
  const demoUrl = hasOldDprentalUrl ? seed.demoUrl : project.demoUrl
  const role = project.role ?? seed?.role
  const hasLegacyRole = seed?.role && role?.en === seed.role.en && legacyVietnameseRoles.has(role?.vi)
  return {
    period: project.period ?? seed?.period,
    role: hasLegacyRole ? seed.role : role,
    demoUrl: project.period ? demoUrl : demoUrl ?? seed?.demoUrl,
    screenshots: seed?.screenshots,
    technologies: selectedTechs.map(technology => taxonomy.get(technology.id) ?? technology),
  }
}

const formatEnglishMonth = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' })

export function formatProjectPeriod(period, locale) {
  if (!period?.start) return ''
  const vi = locale === 'vi'
  const month = date => vi ? `${date.slice(5)}/${date.slice(0, 4)}` : formatEnglishMonth.format(new Date(`${date}-01T00:00:00Z`))
  const end = period.end ? month(period.end) : (vi ? 'Hiện tại' : 'Present')
  return `${month(period.start)} – ${end}`
}

export function projectTagName(tag, locale) {
  return seededText(tag, 'name', tagSeeds, locale === 'vi' ? vietnameseProjectTags[tag.id] : undefined)
}

export function momentCaption(moment, locale) {
  return seededText(moment, 'content', momentSeeds, locale === 'en' ? englishMoments[moment.id] : undefined)
}

export function momentImageAlt(image, locale) {
  return seededText(image, 'altText', imageSeeds, locale === 'vi' ? vietnameseImageAlts[image.id] : undefined)
}
