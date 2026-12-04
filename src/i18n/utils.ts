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

/** 去掉路径里的语言前缀，得到“中性”路径 */
export function stripLang(pathname: string): string {
  const segments = pathname.split('/').filter(Boolean);
  if (segments[0] && segments[0] in languages) segments.shift();
  return '/' + segments.join('/');
}

/**
 * 把当前路径换成另一个语言下的同一页面。
 * 用途：语言切换按钮。
 */
export function switchLangPath(pathname: string, target: Lang): string {
  const segments = pathname.split('/').filter(Boolean);
  if (segments[0] && segments[0] in languages) segments.shift();

  const rest = segments.length > 0 ? `/${segments.join('/')}` : '';
  const trailing = pathname.endsWith('/') && rest ? '/' : '';

  if (target === defaultLang) return rest ? `${rest}${trailing}` : '/';
  return rest ? `/${target}${rest}${trailing}` : `/${target}/`;
}

/** 除当前语言外的其他语言，用于切换菜单 */
export function otherLangs(lang: Lang): Lang[] {
  return (Object.keys(languages) as Lang[]).filter((l) => l !== lang);
}

/**
 * 取多语言字段的值。
 * 支持 string 或 { en, zh, de } 形式，缺省回落到英文。
 */
export function pickLang(
  value: string | Partial<Record<Lang, string>> | undefined,
  lang: Lang,
): string {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value[lang] ?? value[defaultLang] ?? Object.values(value)[0] ?? '';
}

/**
 * 内容集合的 id 形如 "zh/deepseek/v2"（glob loader 含语言目录），
 * 生成 URL 时要去掉开头的语言段。
 */
export function blogSlug(id: string, lang: Lang): string {
  const prefix = `${lang}/`;
  return id.startsWith(prefix) ? id.slice(prefix.length) : id;
}
