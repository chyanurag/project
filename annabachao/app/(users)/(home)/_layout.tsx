import { Tabs } from 'expo-router'

export default function Layout() {
    return (
        <Tabs screenOptions={{ headerShown: false }}>
            <Tabs.Screen name="index" options={{ title: 'Home' }}/>
            <Tabs.Screen name="donate" options={{ title: 'Add Donation' }}/>
            <Tabs.Screen name="profile" options={{ title: 'Profile' }}/>
        </Tabs>
    )
}
