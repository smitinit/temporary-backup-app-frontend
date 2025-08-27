import React, { useRef, useCallback } from "react";
import { useAuth } from "@clerk/clerk-expo";
import { Redirect, Tabs } from "expo-router";
import { View } from "react-native";
import * as Haptics from "expo-haptics";
import { ActionsBottomSheetModal } from "@/components/ActionsBottomSheet";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import BottomBarClassic from "@/components/BottomBarClassic";

export default function TabsLayout() {
  const { isSignedIn } = useAuth();
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

  const handlePresentModalPress = useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  const handleCenterPress = useCallback(() => {
    Haptics.selectionAsync();
    handlePresentModalPress();
  }, [handlePresentModalPress]);

  if (!isSignedIn) {
    return <Redirect href="/(public)/sign-in" />;
  }

  return (
    <View style={{ flex: 1 }}>
      <Tabs
        tabBar={(props) => (
          <BottomBarClassic {...props} onCenterPress={handleCenterPress} />
        )}
        screenOptions={{
          tabBarShowLabel: false,
          headerShown: false,
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: "Home",
          }}
        />

        <Tabs.Screen
          name="chat"
          options={{
            title: "Chat",
          }}
        />

        <Tabs.Screen
          name="dailytask"
          options={{
            title: "Daily Task",
          }}
        />

        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
          }}
        />
      </Tabs>

      <ActionsBottomSheetModal ref={bottomSheetModalRef} />
    </View>
  );
}
