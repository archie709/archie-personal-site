import type { ImageMetadata } from 'astro';
import type { Language } from '../i18n';
import { markGoIntro, miniTigerIntro, contestIntro, researchIntro } from './projects';
import markGo from '../mark-go/hackathon.jpg';
import trail from '../life/maclehose/water2.jpg'; // 自贩2
const tiger = '/images/minitiger/Mini-TIGER_edited.png';
import music from '../../source/song-contest/finale.jpg';
import research from '../../source/cho-sec/cover.png';
import yunxiu from '../featured/yunxiu.webp';

// 每行从左到右排列。换图时改上方导入路径，发布后给对应照片添加 href。
type FeaturedPost = {
  photo: ImageMetadata | string;
  label: Record<Language, string>;
  href?: string;
};
export const featured: FeaturedPost[] = [
  { photo: markGo, label: { zh: 'Mark-Go', en: 'Mark-Go', ja: 'Mark-Go' }, href: markGoIntro },
  { photo: trail, label: { zh: '麦理浩径', en: 'MacLehose Trail', ja: 'マクリホース径' }, href: '/life/maclehose/' },
  { photo: tiger, label: { zh: 'MiniTiger', en: 'MiniTiger', ja: 'MiniTiger' }, href: miniTigerIntro },
  { photo: music, label: { zh: '办一场歌赛', en: 'Song contest', ja: '歌の大会' }, href: contestIntro },
  { photo: research, label: { zh: '科研项目', en: 'Research', ja: '研究' }, href: researchIntro },
  { photo: yunxiu, label: { zh: '云岫录', en: 'Yunxiu', ja: '雲岫録' }, href: '/projects/yunxiu/about/' },
];
