import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ExamAnswerCard from "@/components/exam/ExamAnswerCard";
import AsyncState from "@/components/ui/AsyncState";
import ScreenTopBar from "@/components/ui/ScreenTopBar";
import { ApiPath } from "@/constants/api";
import { Palette } from "@/constants/palette";
import { Font } from "@/constants/typography";
import { useApiResource } from "@/hooks/useApiResource";
import type { ExamAnswerPart } from "@/types/exam";

const EMPTY_TEXT = "Táto časť zatiaľ nemá žiadne otázky.";
const PART_LABEL = "Časť";
const TOPIC_LABEL = "Okruh";

export default function ExamAnswerPartScreen({
  courseId,
  part,
}: {
  courseId: string;
  part: string;
}) {
  const { data, error, loading, reload } = useApiResource<ExamAnswerPart>(
    ApiPath.examAnswerPart(courseId, part),
  );

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <ScreenTopBar title={`${PART_LABEL} ${data?.code ?? part}`} />

      {!data || data.topics.length === 0 ? (
        <AsyncState
          loading={loading}
          error={error}
          onRetry={reload}
          emptyText={EMPTY_TEXT}
        />
      ) : (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.subtitle}>{data.title}</Text>
          {data.topics.map((topic) => (
            <View key={topic.id} style={styles.topic}>
              <Text style={styles.topicTitle}>
                {TOPIC_LABEL} {data.code} – {topic.number}
              </Text>
              {topic.items.map((item) => (
                <ExamAnswerCard key={item.id} item={item} />
              ))}
            </View>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Palette.background },
  scrollContent: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 40 },
  subtitle: {
    fontFamily: Font.body,
    fontSize: 15,
    lineHeight: 21,
    color: Palette.textSecondary,
    marginBottom: 8,
  },
  topic: { marginTop: 12 },
  topicTitle: {
    fontFamily: Font.bodySemiBold,
    fontSize: 14,
    color: Palette.primary,
    marginBottom: 8,
  },
});
