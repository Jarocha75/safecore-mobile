import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

import PressableScale from "@/components/ui/PressableScale";
import { ApiPath } from "@/constants/api";
import { CardStyles } from "@/constants/card-styles";
import { Palette } from "@/constants/palette";
import { Font } from "@/constants/typography";
import { useApiResource } from "@/hooks/useApiResource";
import type { ExamAnswerPartsResponse } from "@/types/exam";
import { topicCountLabel } from "@/utils/exam";

const SECTION_TITLE = "Vypracované otázky";
const SECTION_HINT = "Odpovedz sám a potom si zobraz vypracovanú odpoveď.";
const PART_LABEL = "Časť";

/** Sekcia vypracovaných otázok na skúšku (časti A–E) v zozname testov kurzu Z. */
export default function ExamAnswerPartsSection({
  courseId,
}: {
  courseId: string;
}) {
  const { data, error, loading, reload } = useApiResource<ExamAnswerPartsResponse>(
    ApiPath.examAnswerParts(courseId),
  );
  const parts = data?.parts ?? [];

  return (
    <View style={styles.section}>
      <Text style={styles.heading}>{SECTION_TITLE}</Text>
      <Text style={styles.hint}>{SECTION_HINT}</Text>

      {loading ? (
        <ActivityIndicator
          color={Palette.primary}
          style={styles.loader}
          accessibilityLabel="Načítavam"
        />
      ) : error ? (
        <PressableScale
          style={CardStyles.listCard}
          onPress={reload}
          accessibilityRole="button"
          accessibilityLabel={`${error} Skúsiť znova`}
        >
          <Text style={styles.error}>{error} Skúsiť znova</Text>
        </PressableScale>
      ) : (
        parts.map((part) => (
          <PressableScale
            key={part.code}
            style={CardStyles.listCard}
            onPress={() => router.push(`/exam-answers/${courseId}/${part.code}`)}
            accessibilityRole="button"
            accessibilityLabel={`${PART_LABEL} ${part.code}, ${part.title}, ${topicCountLabel(part.topicCount)}`}
          >
            <View style={CardStyles.iconBox}>
              <Text style={styles.code}>{part.code}</Text>
            </View>
            <View style={styles.texts}>
              <Text style={styles.title}>
                {PART_LABEL} {part.code}
              </Text>
              <Text style={styles.subtitle} numberOfLines={2}>
                {part.title}
              </Text>
              <Text style={styles.meta}>{topicCountLabel(part.topicCount)}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={Palette.icon} />
          </PressableScale>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 16 },
  heading: {
    fontFamily: Font.displayBold,
    fontSize: 22,
    color: Palette.text,
  },
  hint: {
    fontFamily: Font.body,
    fontSize: 14,
    color: Palette.textSecondary,
    marginTop: 2,
    marginBottom: 12,
  },
  loader: { marginVertical: 16 },
  error: {
    flex: 1,
    fontFamily: Font.body,
    fontSize: 15,
    color: Palette.danger,
  },
  code: {
    fontFamily: Font.displayBold,
    fontSize: 22,
    color: Palette.primary,
  },
  texts: { flex: 1 },
  title: {
    fontFamily: Font.bodySemiBold,
    fontSize: 17,
    lineHeight: 22,
    color: Palette.text,
  },
  subtitle: {
    fontFamily: Font.body,
    fontSize: 14,
    lineHeight: 19,
    color: Palette.textSecondary,
    marginTop: 2,
  },
  meta: {
    fontFamily: Font.body,
    fontSize: 13,
    color: Palette.textSecondary,
    marginTop: 4,
  },
});
