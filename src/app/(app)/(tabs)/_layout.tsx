import AntDesign from "@expo/vector-icons/AntDesign";
import { Tabs } from "expo-router";
import React from "react";

export default function Layout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ ...props }) => <AntDesign name="home" {...props} />,
        }}
      />

      <Tabs.Screen
        name="exercises"
        options={{
          title: "Exercises",
          headerShown: false,
          tabBarIcon: ({ ...props }) => <AntDesign name="book" {...props} />,
        }}
      />

      <Tabs.Screen
        name="workout"
        options={{
          title: "Workout",
          headerShown: false,
          tabBarIcon: ({ ...props }) => (
            <AntDesign name="plus-circle" {...props} />
          ),
        }}
      />

      <Tabs.Screen
        name="active-workout"
        options={{
          title: "Active Workout",
          headerShown: false,
          href: null,
          tabBarStyle: {
            display: "none",
          },
        }}
      />

      <Tabs.Screen
        name="history"
        options={{
          title: "History",
          headerShown: false,
          tabBarIcon: ({ ...props }) => (
            <AntDesign name="clock-circle" {...props} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          headerShown: false,
          //   tabBarIcon: ({ ...props }) => (
          //     <Image
          //       source={user?.imageUrl ?? user?.externalAccounts[0]?.imageUrl}
          //       className="rounded-full"
          //       style={{ width: 28, height: 28, borderRadius: 100 }}
          //     />
          //   ),
        }}
      />
    </Tabs>
  );
}
