"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useIntlayer } from "next-intlayer";
import { getLocalizedUrl } from "intlayer";

/**
 * 路由导航示例组件
 * 展示如何使用 JavaScript 进行路由切换
 */
export const RouteNavigator = () => {
  const router = useRouter();
  const { locale, pathWithoutLocale } = useLocale();
  const translations = useIntlayer("translations");
  const [selectedRoute, setSelectedRoute] = useState("/");

  // 路由选项
  const routes = [
    { path: "/", label: translations.common.home.value },
    { path: "/dashboard", label: translations.common.dashboard.value },
    { path: "/about", label: translations.common.about.value },
  ];

  /**
   * 方法1: 使用 Next.js 的 router.push() 进行导航
   * 这是推荐的方式，支持客户端路由，不会刷新页面
   */
  const navigateWithRouter = (path: string) => {
    const localizedPath = getLocalizedUrl(path, locale);
    router.push(localizedPath);
  };

  /**
   * 方法2: 使用 router.replace() 进行导航（替换当前历史记录）
   * 不会在浏览器历史中留下记录，适合某些场景
   */
  const navigateWithReplace = (path: string) => {
    const localizedPath = getLocalizedUrl(path, locale);
    router.replace(localizedPath);
  };

  /**
   * 方法3: 使用 router.prefetch() + router.push() 预加载路由
   * 可以提前预加载路由，提升用户体验
   */
  const navigateWithPrefetch = async (path: string) => {
    const localizedPath = getLocalizedUrl(path, locale);
    // 预加载路由
    router.prefetch(localizedPath);
    // 然后导航
    router.push(localizedPath);
  };

  /**
   * 方法4: 使用 window.location.href 进行导航
   * 这会触发完整的页面刷新，不推荐用于内部导航
   * 但可以用于某些特殊场景（如需要刷新整个应用状态）
   */
  const navigateWithWindowLocation = (path: string) => {
    const localizedPath = getLocalizedUrl(path, locale);
    window.location.href = localizedPath;
  };

  /**
   * 方法5: 使用 window.location.assign() 进行导航
   * 类似于 window.location.href，也会触发页面刷新
   */
  const navigateWithAssign = (path: string) => {
    const localizedPath = getLocalizedUrl(path, locale);
    window.location.assign(localizedPath);
  };

  /**
   * 方法6: 使用 window.location.replace() 进行导航
   * 替换当前历史记录，不会在浏览器历史中留下记录
   */
  const navigateWithReplaceLocation = (path: string) => {
    const localizedPath = getLocalizedUrl(path, locale);
    window.location.replace(localizedPath);
  };

  /**
   * 方法7: 带查询参数和哈希的导航
   */
  const navigateWithQueryAndHash = (path: string) => {
    const localizedPath = getLocalizedUrl(path, locale);
    // 添加查询参数和哈希
    const url = new URL(localizedPath, window.location.origin);
    url.searchParams.set("from", "js-navigation");
    url.hash = "section-1";
    router.push(url.pathname + url.search + url.hash);
  };

  /**
   * 方法8: 在新标签页中打开链接
   */
  const navigateInNewTab = (path: string) => {
    const localizedPath = getLocalizedUrl(path, locale);
    const fullUrl = window.location.origin + localizedPath;
    window.open(fullUrl, "_blank");
  };

  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
      <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-gray-100">
        {translations.routeNavigator.title.value}
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        {translations.routeNavigator.description.value}
      </p>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        {translations.routeNavigator.currentLanguage.value}:{" "}
        <span className="font-semibold">{locale}</span> |{" "}
        {translations.routeNavigator.currentPath.value}:{" "}
        <span className="font-semibold">{pathWithoutLocale}</span>
      </p>

      {/* 路由选择器 */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {translations.routeNavigator.selectTargetRoute.value}:
        </label>
        <select
          value={selectedRoute}
          onChange={(e) => setSelectedRoute(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {routes.map((route) => (
            <option key={route.path} value={route.path}>
              {route.label} ({route.path})
            </option>
          ))}
        </select>
        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
          {translations.routeNavigator.willNavigateTo.value}:{" "}
          <span className="font-mono">
            {getLocalizedUrl(selectedRoute, locale)}
          </span>
        </p>
      </div>

      {/* 导航方法按钮组 */}
      <div className="space-y-3">
        <div>
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            {translations.routeNavigator.recommendedMethods.value}:
          </h4>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => navigateWithRouter(selectedRoute)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
            >
              1. router.push()
            </button>
            <button
              onClick={() => navigateWithReplace(selectedRoute)}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
            >
              2. router.replace()
            </button>
            <button
              onClick={() => navigateWithPrefetch(selectedRoute)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm"
            >
              3. router.prefetch() + push()
            </button>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            {translations.routeNavigator.withParams.value}:
          </h4>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => navigateWithQueryAndHash(selectedRoute)}
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm"
            >
              4. {translations.routeNavigator.withParams.value}
            </button>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            {translations.routeNavigator.otherMethods.value}:
          </h4>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => navigateWithWindowLocation(selectedRoute)}
              className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-sm"
            >
              5. window.location.href
            </button>
            <button
              onClick={() => navigateWithAssign(selectedRoute)}
              className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm"
            >
              6. window.location.assign()
            </button>
            <button
              onClick={() => navigateWithReplaceLocation(selectedRoute)}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
            >
              7. window.location.replace()
            </button>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            {translations.routeNavigator.newTab.value}:
          </h4>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => navigateInNewTab(selectedRoute)}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
            >
              8. {translations.routeNavigator.newTab.value}
            </button>
          </div>
        </div>
      </div>

      {/* 代码示例 */}
      <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          {translations.routeNavigator.codeExample.value}:
        </h4>
        <pre className="text-xs text-gray-800 dark:text-gray-200 overflow-x-auto">
          <code>{`// 1. 使用 router.push() (推荐)
import { useRouter } from "next/navigation";
import { useLocale } from "next-intlayer";
import { getLocalizedUrl } from "intlayer";

const router = useRouter();
const { locale } = useLocale();

const navigate = (path: string) => {
  const localizedPath = getLocalizedUrl(path, locale);
  router.push(localizedPath);
};

// 2. 使用 router.replace()
router.replace(getLocalizedUrl("/about", locale));

// 3. 预加载后导航
router.prefetch(getLocalizedUrl("/dashboard", locale));
router.push(getLocalizedUrl("/dashboard", locale));

// 4. 带查询参数
const url = new URL(getLocalizedUrl("/about", locale), window.location.origin);
url.searchParams.set("id", "123");
router.push(url.pathname + url.search);`}</code>
        </pre>
      </div>
    </div>
  );
};
