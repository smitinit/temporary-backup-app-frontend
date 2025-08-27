import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
} from "react-native";
import { useRouter } from "expo-router";
import { useUser } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { palette, spacing, typography, radii, shadows } from "@/design/styles";
import { NCard } from "@/ui/card";
import { NButton } from "@/ui/button";
import { useEffect, useState } from "react";
import {
  USERS_DETAILS_COLLECTION_ID,
  databases,
  DB_ID,
} from "../../../../appwriteConfig";
import { Query } from "react-native-appwrite";

export default function ProfileScreen() {
  const { user } = useUser();
  const router = useRouter();
  const [userDetails, setUserDetails] = useState({
    age: "",
    fullName: "",
    gender: "",
    bio: "",
    specialization: "",
    experience: "",
    rating: 4.8,
    totalConsultations: 156,
    activeClients: 23,
  });

  useEffect(() => {
    async function fetchUserDetails() {
      try {
        const res = await databases.listDocuments(
          DB_ID,
          USERS_DETAILS_COLLECTION_ID,
          [Query.equal("userId", user!.id)]
        );

        let userDoc = res.documents[0];
        if (userDoc) {
          const fullName = userDoc.firstName + " " + userDoc.lastName;
          setUserDetails((prev) => ({
            ...prev,
            age: userDoc.age,
            fullName,
            gender: userDoc.gender,
            bio:
              userDoc.bio ||
              "Dedicated nutrition specialist helping clients achieve their health goals through personalized meal plans and lifestyle changes.",
            specialization: userDoc.specialization || "Dietetics & Nutrition",
            experience: userDoc.experience || "5+ years",
          }));
        }
      } catch (err) {
        console.error("Error fetching user details:", err);
      }
    }

    if (user?.id) {
      fetchUserDetails();
    }
  }, [user]);

  const navigateToSettings = () => {
    router.push("/(auth)/(tabs)/profile/settings");
  };

  const navigateToEditProfile = () => {
    router.push("/(auth)/(tabs)/profile/edit");
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header with Settings */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <Pressable style={styles.settingsButton} onPress={navigateToSettings}>
          <Ionicons name="settings-outline" size={24} color={palette.text} />
        </Pressable>
      </View>

      {/* Profile Info Section */}
      <View style={styles.profileSection}>
        {/* Avatar and Basic Info */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarContainer}>
            <Image
              source={{
                uri:
                  user?.imageUrl ||
                  "https://via.placeholder.com/120x120/34C759/FFFFFF?text=DR",
              }}
              style={styles.avatar}
            />
            <View style={styles.statusIndicator} />
          </View>

          <Text style={styles.name}>
            {user?.fullName || userDetails.fullName || "Dr. Professional"}
          </Text>

          <Text style={styles.specialization}>
            {userDetails.specialization}
          </Text>

          <View style={styles.locationRow}>
            <Ionicons
              name="location-outline"
              size={16}
              color={palette.textMuted}
            />
            <Text style={styles.location}>Dubai, UAE</Text>
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {userDetails.totalConsultations}
            </Text>
            <Text style={styles.statLabel}>Consultations</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{userDetails.activeClients}</Text>
            <Text style={styles.statLabel}>Active Clients</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <View style={styles.ratingRow}>
              <Text style={styles.statNumber}>{userDetails.rating}</Text>
              <Ionicons name="star" size={16} color="#FFD700" />
            </View>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <NButton
            title="Edit Profile"
            variant="primary"
            style={styles.editButton}
            onPress={navigateToEditProfile}
          />
          <Pressable style={styles.shareButton}>
            <Ionicons name="share-outline" size={20} color={palette.primary} />
          </Pressable>
        </View>
      </View>

      {/* Bio Section */}
      <NCard style={styles.bioCard}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.bioText}>{userDetails.bio}</Text>

        <View style={styles.detailsGrid}>
          <View style={styles.detailItem}>
            <Ionicons
              name="briefcase-outline"
              size={16}
              color={palette.primary}
            />
            <Text style={styles.detailText}>
              Experience: {userDetails.experience}
            </Text>
          </View>
          <View style={styles.detailItem}>
            <Ionicons name="person-outline" size={16} color={palette.primary} />
            <Text style={styles.detailText}>
              Age: {userDetails.age || "N/A"}
            </Text>
          </View>
          <View style={styles.detailItem}>
            <Ionicons name="school-outline" size={16} color={palette.primary} />
            <Text style={styles.detailText}>Certified Nutritionist</Text>
          </View>
        </View>
      </NCard>

      {/* Quick Actions */}
      <NCard style={styles.quickActionsCard}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>

        <Pressable style={styles.actionItem}>
          <View style={styles.actionIcon}>
            <Ionicons
              name="calendar-outline"
              size={20}
              color={palette.primary}
            />
          </View>
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>Schedule Management</Text>
            <Text style={styles.actionSubtitle}>Manage your appointments</Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={palette.textMuted}
          />
        </Pressable>

        <Pressable style={styles.actionItem}>
          <View style={styles.actionIcon}>
            <Ionicons
              name="document-text-outline"
              size={20}
              color={palette.primary}
            />
          </View>
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>Client Reports</Text>
            <Text style={styles.actionSubtitle}>View progress reports</Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={palette.textMuted}
          />
        </Pressable>

        <Pressable style={styles.actionItem}>
          <View style={styles.actionIcon}>
            <Ionicons
              name="analytics-outline"
              size={20}
              color={palette.primary}
            />
          </View>
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>Analytics</Text>
            <Text style={styles.actionSubtitle}>View your performance</Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={palette.textMuted}
          />
        </Pressable>
      </NCard>

      {/* Achievement/Badges Section */}
      <NCard style={styles.achievementsCard}>
        <Text style={styles.sectionTitle}>Achievements</Text>

        <View style={styles.badgesGrid}>
          <View style={styles.badge}>
            <View
              style={[
                styles.badgeIcon,
                { backgroundColor: palette.success + "20" },
              ]}
            >
              <Ionicons name="trophy" size={20} color={palette.success} />
            </View>
            <Text style={styles.badgeTitle}>Top Rated</Text>
          </View>

          <View style={styles.badge}>
            <View
              style={[
                styles.badgeIcon,
                { backgroundColor: palette.info + "20" },
              ]}
            >
              <Ionicons name="people" size={20} color={palette.info} />
            </View>
            <Text style={styles.badgeTitle}>100+ Clients</Text>
          </View>

          <View style={styles.badge}>
            <View
              style={[
                styles.badgeIcon,
                { backgroundColor: palette.warning + "20" },
              ]}
            >
              <Ionicons name="star" size={20} color={palette.warning} />
            </View>
            <Text style={styles.badgeTitle}>Expert</Text>
          </View>
        </View>
      </NCard>

      {/* Bottom Spacing */}
      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.bg,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacing.screen,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },

  headerTitle: {
    ...typography.h3,
    color: palette.text,
  },

  settingsButton: {
    padding: spacing.xs,
    borderRadius: radii.sm,
  },

  // Profile Section
  profileSection: {
    alignItems: "center",
    paddingHorizontal: spacing.screen,
    paddingBottom: spacing.xl,
  },

  avatarSection: {
    alignItems: "center",
    marginBottom: spacing.lg,
  },

  avatarContainer: {
    position: "relative",
    marginBottom: spacing.md,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: palette.primary,
  },

  statusIndicator: {
    position: "absolute",
    bottom: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: palette.success,
    borderWidth: 3,
    borderColor: palette.card,
  },

  name: {
    ...typography.h2,
    color: palette.text,
    marginBottom: spacing.xxs,
  },

  specialization: {
    ...typography.bodyLarge,
    color: palette.primary,
    fontWeight: "600",
    marginBottom: spacing.xs,
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xxs,
  },

  location: {
    ...typography.bodySmall,
    color: palette.textMuted,
  },

  // Stats
  statsContainer: {
    flexDirection: "row",
    backgroundColor: palette.card,
    borderRadius: radii.lg,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.sm,
  },

  statItem: {
    flex: 1,
    alignItems: "center",
  },

  statDivider: {
    width: 1,
    backgroundColor: palette.border,
    marginHorizontal: spacing.md,
  },

  statNumber: {
    ...typography.h3,
    color: palette.text,
    marginBottom: spacing.xxs,
  },

  statLabel: {
    ...typography.captionSmall,
    color: palette.textMuted,
    textAlign: "center",
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xxs,
  },

  // Action Buttons
  actionButtons: {
    flexDirection: "row",
    gap: spacing.sm,
    width: "100%",
  },

  editButton: {
    flex: 1,
  },

  shareButton: {
    width: 48,
    height: 48,
    borderRadius: radii.button,
    backgroundColor: palette.card,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: palette.primary,
    ...shadows.sm,
  },

  // Cards
  bioCard: {
    margin: spacing.screen,
    gap: spacing.sm,
  },

  quickActionsCard: {
    margin: spacing.screen,
    marginTop: 0,
    gap: spacing.md,
  },

  achievementsCard: {
    margin: spacing.screen,
    marginTop: 0,
    gap: spacing.md,
  },

  sectionTitle: {
    ...typography.h5,
    color: palette.text,
  },

  bioText: {
    ...typography.body,
    color: palette.textSecondary,
    lineHeight: 22,
  },

  detailsGrid: {
    gap: spacing.sm,
    marginTop: spacing.md,
  },

  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
  },

  detailText: {
    ...typography.bodySmall,
    color: palette.textSecondary,
  },

  // Quick Actions
  actionItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: spacing.sm,
    borderRadius: radii.md,
    backgroundColor: palette.bgSecondary,
  },

  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: radii.sm,
    backgroundColor: palette.primary + "15",
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.sm,
  },

  actionContent: {
    flex: 1,
    gap: spacing.xxs,
  },

  actionTitle: {
    ...typography.label,
    color: palette.text,
  },

  actionSubtitle: {
    ...typography.captionSmall,
    color: palette.textMuted,
  },

  // Badges
  badgesGrid: {
    flexDirection: "row",
    gap: spacing.md,
  },

  badge: {
    flex: 1,
    alignItems: "center",
    gap: spacing.xs,
  },

  badgeIcon: {
    width: 48,
    height: 48,
    borderRadius: radii.circle,
    alignItems: "center",
    justifyContent: "center",
  },

  badgeTitle: {
    ...typography.captionSmall,
    color: palette.textSecondary,
    textAlign: "center",
  },

  bottomSpacing: {
    height: spacing.massive,
  },
});
