import Link from 'next/link';

export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* 左侧边栏 */}
      <aside className="w-64 bg-gray-100 dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
        <div className="p-4">
          <h2 className="text-lg font-semibold">侧边栏</h2>
          <nav className="mt-4 space-y-2">
            <Link href="/" className="block px-3 py-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
              首页
            </Link>
            <Link href="/dashboard" className="block px-3 py-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
              Dashboard
            </Link>
            <Link href="/about" className="block px-3 py-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
              关于我们
            </Link>
          </nav>
        </div>
      </aside>

      {/* 主内容区 */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* 顶部导航栏 */}
        <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 flex items-center px-6">
          <h1 className="text-xl font-semibold">导航栏</h1>
        </header>

        {/* 内容区域 */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

