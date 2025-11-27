"use client";

import { getLocalizedUrl } from "intlayer";
import NextLink, { type LinkProps as NextLinkProps } from "next/link";
import { useLocale } from "next-intlayer";
import { useMemo } from "react";
import type { PropsWithChildren, FC } from "react";

/**
 * 工具函数，用于检查给定的 URL 是否为外部链接。
 * 如果 URL 以 http:// 或 https:// 开头，则视为外部链接。
 */
export const checkIsExternalLink = (href?: string): boolean =>
  /^https?:\/\//.test(href ?? "");

/**
 * 工具函数，用于检查 URL 是否已经包含语言前缀。
 * 检查 URL 的第一个路径段是否是语言代码格式（2-3 个小写字母）。
 */
const checkIsAlreadyLocalized = (href: string): boolean => {
  const path = href.startsWith("/") ? href.slice(1) : href;
  const firstSegment = path.split("/")[0];
  // 检查是否是 2-3 个小写字母（常见的语言代码格式）
  return /^[a-z]{2,3}$/.test(firstSegment);
};

/**
 * 一个自定义的 Link 组件，根据当前语言环境调整 href 属性。
 * 对于内部链接，使用 `getLocalizedUrl` 在 URL 前加上语言前缀（例如 /fr/about）。
 * 这样可以确保导航保持在相同的语言环境上下文中。
 * 如果 URL 已经包含语言前缀，则不再处理。
 * 
 * @param locale - 可选的 locale，用于服务器端渲染。如果不提供，将使用 useLocale() hook。
 */
export const Link: FC<
  PropsWithChildren<
    NextLinkProps & { className?: string; locale?: string }
  >
> = ({ href, children, locale: localeProp, ...props }) => {
  // 如果提供了 locale prop（服务器端），使用它；否则使用 useLocale() hook（客户端）
  const { locale: localeFromHook } = useLocale();
  const locale = localeProp ?? localeFromHook;
  
  const hrefString = href.toString();
  const isExternalLink = checkIsExternalLink(hrefString);
  const isAlreadyLocalized = checkIsAlreadyLocalized(hrefString);

  // 使用 useMemo 确保在服务器端和客户端使用相同的计算逻辑
  // 如果链接是内部链接、href 有效且尚未本地化，则获取本地化的 URL。
  const hrefI18n: NextLinkProps["href"] = useMemo(() => {
    return href && !isExternalLink && !isAlreadyLocalized
      ? getLocalizedUrl(hrefString, locale)
      : href;
  }, [href, hrefString, isExternalLink, isAlreadyLocalized, locale]);

  return (
    <NextLink href={hrefI18n} {...props}>
      {children}
    </NextLink>
  );
};