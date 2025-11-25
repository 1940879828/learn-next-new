import { notFound } from 'next/navigation';

/**
 * 捕获所有 /about/* 下的子路由
 * 由于静态路由（如 team/page.tsx）优先级更高，
 * 这个动态路由只会匹配到不存在的路由
 * 然后调用 notFound() 触发 app/(blank)/about/not-found.tsx
 */
export default function AboutSubPage() {
  // 所有匹配到这个路由的都是无效路由，直接触发 404
  notFound();
}

