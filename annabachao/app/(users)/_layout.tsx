import { useState } from 'react'
import AuthContext from './AuthContext.tsx'
import { Stack } from 'expo-router'

export default function Layout() {
    const [user, setUser] = useState(null)

    return (
        <AuthContext.Provider value={{ user, setUser }}>
            <Stack screenOptions={{ headerShown: false }}/>
        </AuthContext.Provider>
    )
}
