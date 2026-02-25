import { t, type Dictionary } from "intlayer";
import enTranslations from "./en.json";
import frTranslations from "./fr.json";
import esTranslations from "./es.json";
import zhTranslations from "./zh.json";

// 定义翻译值的类型：字符串或嵌套对象（使用接口避免循环引用）
interface TranslationObject {
  [key: string]: string | TranslationObject;
}

type TranslationValue = string | TranslationObject;

// 递归函数：将 JSON 对象转换为 intlayer 的 t() 格式
function convertToIntlayerFormat(
  enObj: TranslationValue,
  frObj: TranslationValue | undefined,
  esObj: TranslationValue | undefined,
  zhObj: TranslationValue | undefined
): TranslationValue {
  if (typeof enObj === "string") {
    // 如果是字符串，创建翻译对象
    return t({
      en: enObj,
      fr: (typeof frObj === "string" ? frObj : enObj),
      es: (typeof esObj === "string" ? esObj : enObj),
      zh: (typeof zhObj === "string" ? zhObj : enObj),
    });
  }

  if (typeof enObj === "object" && enObj !== null && !Array.isArray(enObj)) {
    const result: Record<string, TranslationValue> = {};

    for (const key in enObj) {
      if (Object.prototype.hasOwnProperty.call(enObj, key)) {
        const enValue = enObj[key];
        const frValue = (typeof frObj === "object" && frObj !== null && !Array.isArray(frObj))
          ? frObj[key]
          : undefined;
        const esValue = (typeof esObj === "object" && esObj !== null && !Array.isArray(esObj))
          ? esObj[key]
          : undefined;
        const zhValue = (typeof zhObj === "object" && zhObj !== null && !Array.isArray(zhObj))
          ? zhObj[key]
          : undefined;

        result[key] = convertToIntlayerFormat(
          enValue,
          frValue,
          esValue,
          zhValue
        );
      }
    }

    return result;
  }

  return enObj;
}

// 转换为主内容对象
const mainContent = convertToIntlayerFormat(
  enTranslations,
  frTranslations,
  esTranslations,
  zhTranslations
);

const translationsContent: Dictionary = {
  key: "translations",
  content: mainContent,
};

export default translationsContent;

