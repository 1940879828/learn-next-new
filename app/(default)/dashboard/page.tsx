export default function Dashboard() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Dashboard 页面</h2>
      <p className="text-gray-600 dark:text-gray-400">
        这个页面使用了默认布局 + Dashboard 子布局。
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <h3 className="font-semibold mb-2">卡片 1</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">内容示例</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <h3 className="font-semibold mb-2">卡片 2</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">内容示例</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <h3 className="font-semibold mb-2">卡片 3</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">内容示例</p>
        </div>
      </div>
    </div>
  );
}

