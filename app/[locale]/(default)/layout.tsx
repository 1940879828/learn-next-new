import { Link } from '@/components/Link/Link';
import { type NextLayoutIntlayer } from 'next-intlayer';
import { getIntlayer } from 'intlayer';

export default async function DefaultLayout({
  children,
  params,
}: Parameters<NextLayoutIntlayer>[0]) {
  const { locale } = await params;
  const translations = getIntlayer('translations', locale);
  
  return (
    <div className="flex h-screen overflow-hidden">
      {/* 左侧边栏 */}
      <aside className="w-64 bg-gray-100 dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
        <div className="p-4">
          <h2 className="text-lg font-semibold">{translations.navigation.sidebar}</h2>
          <nav className="mt-4 space-y-2">
            <Link href="/" locale={locale} className="block px-3 py-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
              {translations.navigation.home}
            </Link>
            <Link href="/dashboard" locale={locale} className="block px-3 py-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
              {translations.navigation.dashboard}
            </Link>
            <Link href="/about" locale={locale} className="block px-3 py-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
              {translations.navigation.about}
            </Link>
            <Link href="/route-navigator" locale={locale} className="block px-3 py-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
              {translations.navigation.routeNavigator}
            </Link>
            <Link href="/translation-example" locale={locale} className="block px-3 py-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
              {translations.navigation.translationExample}
            </Link>
          </nav>
        </div>
      </aside>

      {/* 主内容区 */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* 顶部导航栏 */}
        <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 flex items-center px-6">
          <h1 className="text-xl font-semibold">{translations.navigation.navbar}</h1>
        </header>

        {/* 内容区域 */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

