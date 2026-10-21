/** Personal information. Empty values render a visible pending state. */
export const profile = {
  name: 'Archie',
  chineseName: '',
  role: 'Machine Learning · Research · Engineering',
  introduction: '在推荐、检索与科学计算之间探索。关心系统如何工作，也关心生活如何被感知。',
  email: '',
  github: '',
  cv: '', // e.g. /files/archie-cv.pdf in public/files/
  location: '',
  education: [] as { school: string; degree: string; period: string; detail?: string }[],
  skills: [] as { category: string; items: string[] }[],
  interests: ['阅读与写作', '旅行与徒步', '摄影与日常观察'],
};
export const site = {
  title: `${profile.name} — A personal publication`,
  description: 'Archie 的个人网站。关于技术、思考，以及生活中值得停留的细节。',
  url: import.meta.env.PUBLIC_SITE_URL || '',
};
export const navigation = [
  { href: '/', label: 'Home', chinese: '首页' },
  { href: '/work/', label: 'Work', chinese: '项目' },
  { href: '/notes/', label: 'Notes', chinese: '写作' },
  { href: '/journal/', label: 'Journal', chinese: '日常' },
  { href: '/about/', label: 'About', chinese: '关于' },
];
