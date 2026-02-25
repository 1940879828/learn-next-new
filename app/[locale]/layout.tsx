import type { Metadata } from "next";
import "../globals.css";
import { fontClassName } from "../fonts";
import {Inter} from "next/font/google";
import {LocalPromiseParams, NextLayoutIntlayer} from "next-intlayer";
import {getHTMLTextDir, getIntlayer} from "intlayer";

export {generateStaticParams} from "next-intlayer"


export const generateMetadata = async ({params}:LocalPromiseParams):Promise<Metadata> =>{
  const {locale} = await params
  const content = getIntlayer("translations",locale)
  return {
    title: content.langSwitch.title,
  }
}

const inter = Inter({subsets:["latin"]})

const LocaleLayout: NextLayoutIntlayer = async ({children,params}) => {
  const {locale} = await params
  return (
    <html lang={locale} dir={getHTMLTextDir(locale)} className={fontClassName}>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}

export default LocaleLayout;