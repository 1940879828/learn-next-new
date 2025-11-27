// 导入全局样式和字体
import './globals.css';
import { Link } from '@/components/Link/Link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '404 - 页面未找到',
  description: '抱歉，您访问的页面不存在。',
};

export default function NotFound() {
  return (
    <html>
      <body>
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <h1 className="text-6xl font-bold mb-4">全局404</h1>
          <h2 className="text-2xl font-semibold mb-4">页面未找到</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            抱歉，您访问的页面不存在。
          </p>
          <div className="space-x-4">
            <Link
              href="/"
              className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              返回首页
            </Link>
            <Link
              href="/about"
              className="inline-block px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              关于我们
            </Link>
          </div>
        </div>
      </div>
      </body>
    </html>
  );
}

