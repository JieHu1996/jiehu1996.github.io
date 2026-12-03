import { defaultLang, languages, type Lang, type UIKey, ui } from './ui';

/** 从 URL 推断当前语言。默认语言不带前缀，所以 `/` 是英文。 */
export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  if (first && first in languages) return first as Lang;
  return defaultLang;
}

/** 取某个语言的文案函数：const t = useTranslations(lang); t('nav.home') */
export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return (ui[lang] as Record<string, string>)[key] ?? ui[defaultLang][key];
  };
}

/** 生成带语言前缀的路径。英语（默认）不加前缀。 */
export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === defaultLang) return clean === '/' ? '/' : clean;
  return clean === '/' ? `/${lang}/` : `/${lang}${clean}`;
}

/**
 * 把当前路径换成另一个语言下的同一页面。
 * 用途：语言切换按钮。
 */
export function switchLangPath(pathname: string, target: Lang): string {
  const segments = pathname.split('/').filter(Boolean);
  // 去掉已有的语言前缀
  if (segments[0] && segments[0] in languages) segments.shift();

  const rest = segments.length > 0 ? `/${segments.join('/')}` : '';
  // 保留结尾斜杠，避免 GitHub Pages 多一次跳转
  const trailing = pathname.endsWith('/') && rest ? '/' : '';

  if (target === defaultLang) {
    return rest ? `${rest}${trailing}` : '/';
  }
  return rest ? `/${target}${rest}${trailing}` : `/${target}/`;
}

/** 另一种语言，用于切换按钮 */
export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'zh' : 'en';
}
