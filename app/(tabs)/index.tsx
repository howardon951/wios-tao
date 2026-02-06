import { Image } from "expo-image";
import { useEffect, useState } from "react";
import { Platform, Pressable, StyleSheet } from "react-native";

import { HelloWave } from "@/components/hello-wave";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import {
  getDailyChapter,
  TaoChapter,
  updateTaoWidgetDaily,
} from "../../widgets";

export default function HomeScreen() {
  const [todayChapter, setTodayChapter] = useState<TaoChapter | null>(null);

  // 啟動時更新 Widget
  useEffect(() => {
    const chapter = getDailyChapter();
    setTodayChapter(chapter);

    // 更新 iOS Widget
    if (Platform.OS === "ios") {
      setTimeout(() => {
        updateTaoWidgetDaily();
      }, 0);
    }
  }, []);

  const handleRefreshWidget = () => {
    if (Platform.OS === "ios") {
      setTimeout(() => {
        updateTaoWidgetDaily();
      }, 0);
      alert("Widget 已更新！");
    }
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">道德經</ThemedText>
        <HelloWave />
      </ThemedView>

      {/* 今日章節 */}
      {todayChapter && (
        <ThemedView style={styles.chapterContainer}>
          <ThemedText type="subtitle">
            第{todayChapter.chapter}章 · {todayChapter.title}
          </ThemedText>
          <ThemedText style={styles.excerpt}>{todayChapter.excerpt}</ThemedText>
          <ThemedText style={styles.content}>{todayChapter.content}</ThemedText>
        </ThemedView>
      )}

      {/* Widget 更新按鈕 */}
      {Platform.OS === "ios" && (
        <ThemedView style={styles.stepContainer}>
          <Pressable style={styles.button} onPress={handleRefreshWidget}>
            <ThemedText style={styles.buttonText}>更新 Widget</ThemedText>
          </Pressable>
          <ThemedText style={styles.hint}>
            回到主畫面，長按空白處，點擊 + 加入「道德經」Widget
          </ThemedText>
        </ThemedView>
      )}
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  chapterContainer: {
    gap: 12,
    marginBottom: 16,
    padding: 16,
    backgroundColor: "rgba(139, 69, 19, 0.1)",
    borderRadius: 12,
  },
  excerpt: {
    fontSize: 18,
    fontWeight: "600",
    color: "#8B4513",
  },
  content: {
    fontSize: 14,
    lineHeight: 22,
    color: "#2F4F4F",
  },
  button: {
    backgroundColor: "#8B4513",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  hint: {
    fontSize: 12,
    color: "#808080",
    textAlign: "center",
    marginTop: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
