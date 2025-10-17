import { View, Text, StyleSheet } from 'react-native'
import { useContext } from 'react'
import { Redirect } from 'expo-router'
import AuthContext from '../AuthContext.tsx'

export default function Home() {
    const { user } = useContext(AuthContext)

    return (
        <View style={styles.container}>
            <Text style={{ fontSize: 28, padding: 10 }}>Welcome {user.name}!</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 40
    }
})
