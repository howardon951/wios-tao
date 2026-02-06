"use no memo";
import { HStack, Spacer, Text, VStack } from "@expo/ui/swift-ui";
import { font, foregroundStyle, padding } from "@expo/ui/swift-ui/modifiers";
import { updateWidgetSnapshot, WidgetBase } from "expo-widgets";
import { getDailyChapter, TaoChapter } from "./taoData";

/**
 * TaoWidget Props
 */
export type TaoWidgetProps = {
  chapter: number;
  title: string;
  excerpt: string;
};

/**
 * TaoWidget 元件 - 顯示道德經章節
 * 根據 Widget 尺寸調整版面配置
 */
const TaoWidget = (props: WidgetBase<TaoWidgetProps>) => {
  const { chapter, title, excerpt, family, date } = props;

  // systemSmall - 小型 Widget (2x2)
  if (family === "systemSmall") {
    return (
      <VStack modifiers={[padding({ all: 12 })]}>
        <Text
          modifiers={[
            font({ weight: "bold", size: 14 }),
            foregroundStyle("#8B4513"),
          ]}
        >
          第{chapter}章
        </Text>
        <Spacer />
        <Text modifiers={[font({ size: 13 }), foregroundStyle("#2F4F4F")]}>
          {excerpt.substring(0, 20)}...
        </Text>
        <Spacer />
        <Text modifiers={[font({ size: 10 }), foregroundStyle("#808080")]}>
          道德經
        </Text>
      </VStack>
    );
  }

  // systemMedium - 中型 Widget (4x2)
  if (family === "systemMedium") {
    return (
      <HStack modifiers={[padding({ all: 16 })]}>
        <VStack>
          <Text
            modifiers={[
              font({ weight: "bold", size: 16 }),
              foregroundStyle("#8B4513"),
            ]}
          >
            第{chapter}章 · {title}
          </Text>
          <Spacer />
          <Text modifiers={[font({ size: 14 }), foregroundStyle("#2F4F4F")]}>
            {excerpt}
          </Text>
        </VStack>
      </HStack>
    );
  }

  // systemLarge - 大型 Widget (4x4)
  return (
    <VStack modifiers={[padding({ all: 20 })]}>
      <Text
        modifiers={[
          font({ weight: "bold", size: 20 }),
          foregroundStyle("#8B4513"),
        ]}
      >
        道德經
      </Text>
      <Text
        modifiers={[
          font({ weight: "semibold", size: 16 }),
          foregroundStyle("#A0522D"),
        ]}
      >
        第{chapter}章 · {title}
      </Text>
      <Spacer />
      <Text modifiers={[font({ size: 15 }), foregroundStyle("#2F4F4F")]}>
        {excerpt}
      </Text>
      <Spacer />
      <Text modifiers={[font({ size: 11 }), foregroundStyle("#808080")]}>
        更新於{" "}
        {date.toLocaleTimeString("zh-TW", {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </Text>
    </VStack>
  );
};

/**
 * 更新 Widget 顯示內容
 * @param chapterData - 要顯示的章節資料
 */
export function updateTaoWidget(chapterData?: TaoChapter): void {
  const data = chapterData || getDailyChapter();

  updateWidgetSnapshot("TaoWidget", TaoWidget, {
    chapter: data.chapter,
    title: data.title,
    excerpt: data.excerpt,
  });
}

/**
 * 使用每日章節更新 Widget
 */
export function updateTaoWidgetDaily(): void {
  const dailyChapter = getDailyChapter();
  updateTaoWidget(dailyChapter);
}

export default TaoWidget;
