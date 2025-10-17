import AuthContext from './AuthContext.tsx'
import { useContext } from 'react'
import { Redirect } from 'expo-router'

export default function Index() {
    const { user } = useContext(AuthContext)
    
    if (user) {
        return <Redirect href="./(home)/"/>
    } else {
        return <Redirect href="./(auth)/login"/>
    }
}
