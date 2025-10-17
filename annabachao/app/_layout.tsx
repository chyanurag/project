import { Stack } from "expo-router";
import { useState } from 'react'

export default function RootLayout() {
    const [user, setUser] = useState(null)

    return (
        <Stack screenOptions={{ headerShown: false }}/>
    )
}
