import { Tabs } from 'expo-router'

export default function Layout() {
    return (
        <Tabs screenOptions={{ headerShown: false }}>
            <Tabs.Screen name="index" options={{ title: 'Home' }}/>
            <Tabs.Screen name="donations" options={{ title: 'Donations' }}/>
            <Tabs.Screen name="profile" options={{ title: 'Profile' }}/>
        </Tabs>
    )
}
