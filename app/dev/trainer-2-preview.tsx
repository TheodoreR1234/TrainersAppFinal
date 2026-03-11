import { type ReactNode, useState } from "react";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { AuthContext, type UserRole } from "@/contexts/auth-context";
import * as Auth from "@/lib/_core/auth";

import TrainerHomeScreen from "@/app/(trainer)/index";

// ---------------------------------------------------------------------------
// Mock trainer profiles used for dev preview
// ---------------------------------------------------------------------------
type MockTrainer = {
  label: string;
  user: Auth.User;
};

const NOW = new Date().toISOString();
const MOCK_STATUS_TIME = "9:41";

const MOCK_TRAINERS: MockTrainer[] = [
  {
    label: "Trainer 1",
    user: {
      id: "dev-trainer-1",
      openId: "seed_campaign_demo_trainer_1",
      name: "Campaign Demo Trainer 1",
      email: "campaign.trainer1@loco.test",
      phone: null,
      photoUrl: null,
      loginMethod: "email",
      role: "trainer" as UserRole,
      username: "trainer1",
      bio: "Fitness coach helping clients reach their goals.",
      specialties: ["strength", "cardio"],
      socialLinks: null,
      trainerId: null,
      active: true,
      metadata: null,
      createdAt: NOW,
      updatedAt: NOW,
      lastSignedIn: NOW,
    },
  },
  {
    label: "Trainer 2",
    user: {
      id: "dev-trainer-2",
      openId: "seed_campaign_demo_trainer_2",
      name: "Campaign Demo Trainer 2",
      email: "campaign.trainer2@loco.test",
      phone: null,
      photoUrl: null,
      loginMethod: "email",
      role: "trainer" as UserRole,
      username: "trainer2",
      bio: "Personal trainer specializing in weight loss and nutrition.",
      specialties: ["weight-loss", "nutrition"],
      socialLinks: null,
      trainerId: null,
      active: true,
      metadata: null,
      createdAt: NOW,
      updatedAt: NOW,
      lastSignedIn: NOW,
    },
  },
  {
    label: "Trainer 3",
    user: {
      id: "dev-trainer-3",
      openId: "seed_campaign_demo_trainer_3",
      name: "Campaign Demo Trainer 3",
      email: "campaign.trainer3@loco.test",
      phone: null,
      photoUrl: null,
      loginMethod: "email",
      role: "trainer" as UserRole,
      username: "trainer3",
      bio: "HIIT and functional fitness expert.",
      specialties: ["hiit", "functional"],
      socialLinks: null,
      trainerId: null,
      active: true,
      metadata: null,
      createdAt: NOW,
      updatedAt: NOW,
      lastSignedIn: NOW,
    },
  },
];

// ---------------------------------------------------------------------------
// Mock auth context provider
// ---------------------------------------------------------------------------
function MockAuthProvider({
  trainer,
  children,
}: {
  trainer: MockTrainer;
  children: ReactNode;
}) {
  const u = trainer.user;
  const role: UserRole = "trainer";

  const mockValue = {
    user: u,
    hasSession: true,
    profileHydrated: true,
    loading: false,
    error: null,
    isAuthenticated: true,
    refresh: async () => {},
    logout: async () => {},
    role,
    isTrainer: true,
    isClient: false,
    isManager: false,
    isCoordinator: false,
    canManage: false,
    impersonatedUser: null,
    isImpersonating: false,
    startImpersonation: () => {},
    stopImpersonation: () => {},
    effectiveUser: u,
    effectiveRole: role,
    navigationFrozen: false,
  };

  return <AuthContext.Provider value={mockValue}>{children}</AuthContext.Provider>;
}

// ---------------------------------------------------------------------------
// Phone frame with bezels, notch, and home indicator
// ---------------------------------------------------------------------------
function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <View style={styles.phoneOuter}>
      {/* Side buttons */}
      <View style={[styles.sideButton, styles.sideButtonVolUp]} />
      <View style={[styles.sideButton, styles.sideButtonVolDown]} />
      <View style={[styles.sideButton, styles.sideButtonPower]} />

      {/* Screen area */}
      <View style={styles.phoneScreen}>
        {/* Status bar / notch row */}
        <View style={styles.notchRow}>
          <Text style={styles.statusTime}>{MOCK_STATUS_TIME}</Text>
          <View style={styles.notchPill} />
          <View style={styles.statusIcons}>
            {/* Signal bars */}
            <View style={styles.signalGroup}>
              {[3, 5, 7, 9].map((h, i) => (
                <View key={i} style={[styles.signalBar, { height: h }]} />
              ))}
            </View>
            {/* Battery */}
            <View style={styles.battery}>
              <View style={styles.batteryFill} />
            </View>
          </View>
        </View>

        {/* App content */}
        <View style={styles.phoneContent}>{children}</View>

        {/* Home indicator */}
        <View style={styles.homeIndicatorRow}>
          <View style={styles.homeIndicator} />
        </View>
      </View>
    </View>
  );
}

// ---------------------------------------------------------------------------
// Profile switcher pill row
// ---------------------------------------------------------------------------
function ProfileSwitcher({
  trainers,
  selectedIndex,
  onSelect,
}: {
  trainers: MockTrainer[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}) {
  return (
    <View style={styles.switcherRow}>
      {trainers.map((t, i) => (
        <Pressable
          key={t.user.id}
          style={[styles.switcherPill, i === selectedIndex && styles.switcherPillActive]}
          onPress={() => onSelect(i)}
          accessibilityRole="button"
          accessibilityLabel={`Preview as ${t.label}`}
        >
          <Text
            style={[styles.switcherPillText, i === selectedIndex && styles.switcherPillTextActive]}
          >
            {t.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

// ---------------------------------------------------------------------------
// Main dev preview page
// ---------------------------------------------------------------------------
export default function Trainer2PreviewPage() {
  const [selectedIndex, setSelectedIndex] = useState(1); // Default to Trainer 2

  if (Platform.OS !== "web") {
    return (
      <View style={styles.nativeNotice}>
        <Text style={styles.nativeNoticeText}>
          This dev preview page is only available on web.
        </Text>
      </View>
    );
  }

  const selectedTrainer = MOCK_TRAINERS[selectedIndex];

  return (
    <ScrollView
      style={styles.pageScroll}
      contentContainerStyle={styles.pageContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Page header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Trainer Home Preview</Text>
        <Text style={styles.headerSubtitle}>
          Mock mobile frame — API calls use the dev server.
        </Text>
      </View>

      {/* Profile switcher */}
      <ProfileSwitcher
        trainers={MOCK_TRAINERS}
        selectedIndex={selectedIndex}
        onSelect={setSelectedIndex}
      />

      {/* Active profile info badge */}
      <View style={styles.profileBadge}>
        <Text style={styles.profileBadgeLabel}>Active profile</Text>
        <Text style={styles.profileBadgeName}>{selectedTrainer.user.name}</Text>
        <Text style={styles.profileBadgeEmail}>{selectedTrainer.user.email}</Text>
      </View>

      {/* Mobile phone frame */}
      <PhoneFrame>
        <MockAuthProvider trainer={selectedTrainer}>
          <TrainerHomeScreen />
        </MockAuthProvider>
      </PhoneFrame>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Navigate to{" "}
          <Text style={styles.footerLink}>/dev/trainer-2-preview</Text> to revisit this page.
          {"\n"}Route guarded by dev layout — not accessible in production builds.
        </Text>
      </View>
    </ScrollView>
  );
}

// ---------------------------------------------------------------------------
// Styles
// ---------------------------------------------------------------------------
const PHONE_WIDTH = 375;
const PHONE_HEIGHT = 812;
const BEZEL = 12;
const BORDER_RADIUS = 44;
const SCREEN_RADIUS = BORDER_RADIUS - BEZEL;

const PAGE_BG = "#0d0d1a";
const BEZEL_COLOR = "#1c1c2e";
const BEZEL_INNER = "#000";
const NOTCH_COLOR = "#000";
const STATUS_TEXT = "rgba(255,255,255,0.9)";
const MUTED_TEXT = "rgba(255,255,255,0.45)";
const ACCENT = "#60A5FA";

const styles = StyleSheet.create({
  pageScroll: {
    flex: 1,
    backgroundColor: PAGE_BG,
  },
  pageContent: {
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 60,
    gap: 20,
  },

  // Header
  header: {
    alignItems: "center",
    gap: 6,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#f0f4ff",
    letterSpacing: 0.3,
  },
  headerSubtitle: {
    fontSize: 13,
    color: MUTED_TEXT,
    textAlign: "center",
  },

  // Profile switcher
  switcherRow: {
    flexDirection: "row",
    gap: 8,
  },
  switcherPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(96,165,250,0.3)",
    backgroundColor: "rgba(96,165,250,0.06)",
  },
  switcherPillActive: {
    backgroundColor: ACCENT,
    borderColor: ACCENT,
  },
  switcherPillText: {
    fontSize: 13,
    fontWeight: "600",
    color: "rgba(255,255,255,0.6)",
  },
  switcherPillTextActive: {
    color: "#000",
  },

  // Profile info badge
  profileBadge: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(96,165,250,0.2)",
    backgroundColor: "rgba(96,165,250,0.06)",
    paddingHorizontal: 20,
    paddingVertical: 12,
    alignItems: "center",
    gap: 2,
    width: PHONE_WIDTH,
  },
  profileBadgeLabel: {
    fontSize: 11,
    color: MUTED_TEXT,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  profileBadgeName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#f0f4ff",
  },
  profileBadgeEmail: {
    fontSize: 12,
    color: MUTED_TEXT,
  },

  // Phone outer shell (bezel)
  phoneOuter: {
    width: PHONE_WIDTH,
    height: PHONE_HEIGHT,
    backgroundColor: BEZEL_COLOR,
    borderRadius: BORDER_RADIUS,
    padding: BEZEL,
    // Web-compatible shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.7,
    shadowRadius: 50,
    // Subtle highlight ring
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },

  // Side hardware buttons
  sideButton: {
    position: "absolute",
    backgroundColor: BEZEL_COLOR,
    borderRadius: 3,
  },
  sideButtonVolUp: {
    left: -4,
    top: 120,
    width: 4,
    height: 32,
  },
  sideButtonVolDown: {
    left: -4,
    top: 162,
    width: 4,
    height: 32,
  },
  sideButtonPower: {
    right: -4,
    top: 140,
    width: 4,
    height: 52,
  },

  // Screen (inner black area)
  phoneScreen: {
    flex: 1,
    backgroundColor: BEZEL_INNER,
    borderRadius: SCREEN_RADIUS,
    overflow: "hidden",
  },

  // Notch/status bar row
  notchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 44,
    paddingHorizontal: 20,
    backgroundColor: "#000",
    zIndex: 10,
  },
  statusTime: {
    fontSize: 12,
    fontWeight: "700",
    color: STATUS_TEXT,
    width: 40,
  },
  notchPill: {
    width: 120,
    height: 34,
    backgroundColor: NOTCH_COLOR,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#1a1a1a",
  },
  statusIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    width: 40,
    justifyContent: "flex-end",
  },
  signalGroup: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 1.5,
    height: 10,
  },
  signalBar: {
    width: 3,
    backgroundColor: STATUS_TEXT,
    borderRadius: 1,
  },
  battery: {
    width: 16,
    height: 9,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: STATUS_TEXT,
    padding: 1.5,
  },
  batteryFill: {
    flex: 1,
    backgroundColor: STATUS_TEXT,
    borderRadius: 1,
  },

  // Scrollable app content
  phoneContent: {
    flex: 1,
    overflow: "hidden",
  },

  // Home indicator
  homeIndicatorRow: {
    height: 24,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
  },
  homeIndicator: {
    width: 130,
    height: 5,
    backgroundColor: "rgba(255,255,255,0.35)",
    borderRadius: 3,
  },

  // Footer
  footer: {
    marginTop: 8,
  },
  footerText: {
    fontSize: 12,
    color: MUTED_TEXT,
    textAlign: "center",
    lineHeight: 18,
  },
  footerLink: {
    color: ACCENT,
    fontWeight: "600",
  },

  // Native (non-web) fallback
  nativeNotice: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: PAGE_BG,
    padding: 24,
  },
  nativeNoticeText: {
    color: MUTED_TEXT,
    fontSize: 16,
    textAlign: "center",
  },
});
