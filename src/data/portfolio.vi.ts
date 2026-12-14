// Vietnamese version of the site copy.
// Links, logos, dates and tech names are reused from the English file (portfolio.ts),
// so when you change a link there, it changes here too. Only the text is translated here.

import { en, type Content, type Project, type SkillGroup } from './portfolio'

// Project link labels
const linkLabels: Record<string, string> = {
  'Source code': 'Mã nguồn',
  'Live demo': 'Demo',
  'Backend API': 'Backend API',
  Architecture: 'Kiến trúc',
  'API docs': 'Tài liệu API',
}

// Project text, matched by the English project title
const projectText: Record<string, Pick<Project, 'label' | 'description'>> = {
  'Sneaker E-Commerce Platform': {
    label: 'Dự án cá nhân · Full-stack Developer',
    description:
      'Khách hàng có thể chọn giày, áp dụng khuyến mãi và thanh toán thử qua VNPay Sandbox. Hệ thống đồng bộ đơn hàng với tồn kho để tránh bán vượt số lượng khi nhiều người cùng mua đôi cuối cùng hoặc tạo đơn trùng khi khách thử thanh toán lại.',
  },
  'Flash Sale Simulator': {
    label: 'Dự án cá nhân · Backend Developer',
    description:
      'Hệ thống mô phỏng một đợt flash sale khi nhiều người cùng đặt mua sản phẩm có số lượng giới hạn. Qua đó, người dùng có thể so sánh tốc độ xử lý đơn hàng và nguy cơ bán vượt tồn kho của từng phương án cập nhật kho.',
  },
  'Furniture MRP System': {
    label: 'Dự án học phần (nhóm 4 người) · Backend Developer',
    description:
      'Hệ thống giúp công ty nội thất văn phòng tính nhu cầu vật tư cho sản xuất. Dựa trên định mức vật tư và số lượng tồn kho, nhân viên có thể xác định phần còn thiếu để quản lý kho xem xét và phê duyệt yêu cầu.',
  },
  'What Shall We Look at Tonight?': {
    label: 'Dự án cá nhân · Frontend Developer',
    description:
      'Người dùng có thể đối chiếu dự báo tại địa điểm quan sát trong bảy đêm với lịch sự kiện thiên văn để chọn thời điểm ngắm sao. Ứng dụng tính đến thời tiết và ánh trăng, đồng thời vẫn thực hiện các phép tính thiên văn khi ngoại tuyến.',
  },
  'Hôm Nay — Personal Task Planner': {
    label: 'Dự án cá nhân · Full-stack Developer',
    description:
      'Hôm Nay giúp người dùng lên kế hoạch tuần và theo dõi công việc từng ngày. Mỗi sáng, ứng dụng tổng hợp lịch và các hạn chót sắp tới. Với từng công việc đã lên lịch, người dùng có thể chọn thời điểm nhận thông báo trước giờ bắt đầu.',
  },
}

const projects: Project[] = en.projects.map((p) => ({
  ...p,
  ...(projectText[p.title] ?? {}),
  links: p.links.map((l) => ({ ...l, label: linkLabels[l.label] ?? l.label })),
}))

// Skills: group titles, row labels and the few skill names that are not product names
const groupTitles: Record<string, string> = {
  'Backend & Languages': 'Backend & Ngôn ngữ',
  'Data & Caching': 'Dữ liệu & Caching',
  'Testing, DevOps & Tools': 'Kiểm thử, DevOps & Công cụ',
}
const rowLabels: Record<string, string> = { Frontend: 'Frontend' }
const skillNames: Record<string, string> = {
  'Schema design': 'Thiết kế schema',
  'Transactions & locking': 'Transaction & locking',
}
const skillGroups: SkillGroup[] = en.skillsSection.groups.map((g) => ({
  ...g,
  title: groupTitles[g.title] ?? g.title,
  rows: g.rows.map((r) => ({
    label: r.label ? (rowLabels[r.label] ?? r.label) : undefined,
    items: r.items.map((i) => ({ ...i, name: skillNames[i.name] ?? i.name })),
  })),
}))

const [research, paper] = en.experience.items

export const vi: Content = {
  ...en,

  nav: [
    { label: 'Dự án', href: '#projects' },
    { label: 'Kỹ năng', href: '#skills' },
    { label: 'Giới thiệu', href: '#about' },
    { label: 'Kinh nghiệm', href: '#experience' },
    { label: 'Liên hệ', href: '#contact' },
  ],

  // Name with Vietnamese diacritics (the English version uses "Le Viet Hoang Thien")
  profile: {
    ...en.profile,
    fullName: 'Lê Viết Hoàng Thiên',
    shortName: 'Hoàng Thiên',
  },

  hero: {
    ...en.hero,
    name: 'Lê Viết Hoàng Thiên',
    chip: 'Thực tập sinh Software Engineer · Backend',
    greeting: 'Xin chào, mình là',
    subtitle:
      'Sinh viên CNTT Trường Đại học Sài Gòn, xây dựng hệ thống backend với Java và Spring Boot — tập trung vào tính nhất quán dữ liệu, xử lý đồng thời và kiểm thử tự động.',
    cvLabel: 'Xem CV',
    emailLabel: 'Gửi email',
    projectsLabel: 'Xem dự án',
  },

  // The terminal stays in English on purpose (it reads like real commands).
  heroTerminal: {
    ...en.heroTerminal,
    lines: en.heroTerminal.lines.map((l) =>
      l.cmd === 'whoami' ? { ...l, out: ['Lê Viết Hoàng Thiên', ...l.out.slice(1)] } : l,
    ),
  },

  projectsSection: {
    ...en.projectsSection,
    title: 'Dự án',
    subtitle: 'Các hệ thống mình đã thiết kế, xây dựng và kiểm thử — từ ứng dụng full-stack đến các thử nghiệm backend.',
    allLabel: 'Tất cả',
  },
  projects,

  skillsSection: {
    title: 'Kỹ năng',
    subtitle: 'Các công nghệ mình dùng trong dự án.',
    groups: skillGroups,
  },

  about: {
    title: 'Về mình',
    subtitle: 'Cách mình tiếp cận việc xây dựng hệ thống backend.',
    lead: 'Mình là sinh viên CNTT tại Trường Đại học Sài Gòn (2023–2027), thích xây dựng phần “phía sau” của ứng dụng — nơi người dùng không nhìn thấy nhưng luôn cần đến. Mình muốn mọi thứ đơn giản là chạy đúng: đơn hàng chỉ được tạo đúng một lần, tồn kho luôn khớp và dữ liệu luôn đáng tin.',
    body: 'Mình bắt đầu từ mô hình dữ liệu và ranh giới transaction, rồi viết test để cố phá chúng dưới tải đồng thời. Mình dùng Claude và OpenAI Codex để phác thảo kế hoạch và bản đầu tiên của code, test; sau đó tự review, chạy bộ test và tự đưa ra các quyết định thiết kế.',
    cards: [
      {
        icon: 'schema',
        title: 'Nhất quán dữ liệu',
        text: 'Idempotency key, optimistic và pessimistic locking, sổ ghi append-only và ràng buộc trong database.',
      },
      {
        icon: 'speed',
        title: 'Kiểm thử đồng thời',
        text: 'Test đa luồng và các lượt chạy tải k6 để chắc chắn các con số vẫn khớp khi hệ thống chịu áp lực.',
      },
      {
        icon: 'verified',
        title: 'Kiểm thử & CI',
        text: 'JUnit và Testcontainers cho các luồng quan trọng, Docker cho môi trường, GitHub Actions chạy test mỗi lần push.',
      },
    ],
    hobby: {
      ...en.about.hobby,
      title: 'Ngoài coding',
      text: 'Mình mê thể thao — môn nào cũng chơi được. Mình cũng thích theo dõi các xu hướng công nghệ, đặc biệt là AI, và luôn cập nhật kiến thức mới về nó.',
    },
  },

  experience: {
    title: 'Kinh nghiệm & Nghiên cứu',
    subtitle: 'Công việc cùng nhóm nghiên cứu của trường.',
    items: [
      {
        ...research,
        tab: 'Cộng tác nghiên cứu',
        dates: '10/2026 – Hiện tại',
        title: 'Sinh viên cộng tác nghiên cứu',
        org: 'Trường Đại học Sài Gòn · TP. Hồ Chí Minh',
        bullets: [
          'Xây dựng công cụ web chạy cục bộ bằng Python để kiểm tra mask phân vùng trên hơn 200 chuỗi ảnh y tế, hỗ trợ gán nhãn bằng bàn phím và xuất CSV để làm sạch dữ liệu.',
          'Tạo mask phân vùng (segmentation) trên CVAT theo hướng dẫn của giảng viên, chuẩn bị dữ liệu để huấn luyện mô hình.',
        ],
      },
      {
        ...paper,
        tab: 'Bài báo',
        dates: 'Đang phản biện (2026)',
        org: 'Bài báo đồng tác giả · ICIP Lab, Trường Đại học Sài Gòn',
        bullets: [
          '**Trạng thái:** Đã nộp cho Journal of Information Security and Applications (Elsevier), đang phản biện.',
          'Đánh giá một benchmark ransomware công khai được chia theo họ mã độc (malware family): phân tích các điểm số thực sự đo lường điều gì và tái lập bộ phát hiện (detector) do chính nhóm tác giả benchmark công bố.',
          '**Vai trò của mình:** phân tích dữ liệu, khảo sát các công trình liên quan, thực hiện thí nghiệm nghiên cứu và viết bản thảo đầu tiên.',
        ],
      },
    ],
  },

  education: {
    ...en.education,
    title: 'Học vấn',
    school: 'Trường Đại học Sài Gòn',
    degree: 'Cử nhân Công nghệ Thông tin · 2023 – 2027',
    details: ['Học bổng khuyến khích học tập (Học kỳ 1, 2025–2026)'],
    location: 'TP. Hồ Chí Minh, Việt Nam',
  },

  contact: {
    title: 'Liên hệ',
    text: 'Mình đang tìm cơ hội thực tập Software Engineer / Backend. Cách nhanh nhất để liên hệ là qua email.',
    copyLabel: 'Sao chép',
    copiedLabel: 'Đã chép',
  },

  footer: {
    copyright: '© 2026 Lê Viết Hoàng Thiên',
    backToTop: 'Lên đầu trang',
  },

  ui: {
    scroll: 'Cuộn xuống',
    scrollToProjects: 'Cuộn tới phần dự án',
    inProgress: 'Đang thực hiện',
    openMenu: 'Mở menu',
    closeMenu: 'Đóng menu',
    mainNav: 'Điều hướng chính',
    filterProjects: 'Lọc dự án theo nhóm',
    language: 'Ngôn ngữ',
  },

  meta: {
    title: 'Lê Viết Hoàng Thiên',
    description: 'Sinh viên kỹ thuật phần mềm định hướng backend — Java, Spring Boot, PostgreSQL.',
  },
}
