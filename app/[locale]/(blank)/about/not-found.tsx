import { Link } from '@/components/Link/Link';

export default function AboutNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4">404 about下</h1>
        <h2 className="text-2xl font-semibold mb-4">关于页面未找到</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          抱歉，您访问的关于页面不存在。
        </p>
        <div className="space-x-4">
          <Link
            href="/about"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            返回关于页面
          </Link>
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            返回首页
          </Link>
        </div>
      </div>
    </div>
  );
}

