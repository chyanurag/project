import { View, Text, StyleSheet, Alert } from 'react-native'
import { useState, useContext } from 'react'
import { useRouter } from 'expo-router'
import { makeRequest } from '@/constants'
import Input from '@/components/Input'
import Button from '@/components/Button'
import AuthContext from '../AuthContext.tsx'

export default function UserLogin() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const router = useRouter()
    const { setUser } = useContext(AuthContext)

    async function loginUser() {
        const response = await makeRequest('user/verify', {
            email,
            password,
        })
        const data = await response.json()
        if (!response.ok) {
            const error = data.error
            Alert.alert('Error', error)
        } else {
            Alert.alert('Login success!', `You have been logged in!`)
            setUser(data)
            router.replace('../(home)/')
        }
    }

    return (
        <View style={styles.container}>
            <View>
                <Text style={{ textAlign: 'center', fontSize: 30, marginVertical: 30 }}>User Login</Text>
            </View>
            <View style={{ width: '100%', alignItems: 'center' }}>
                <Input value={email} onChangeText={setEmail} inputMode="email" placeholder="Email" style={{ marginVertical: 10 }}/>
                <Input value={password} onChangeText={setPassword} secureTextEntry={true} placeholder="Password" style={{ marginVertical: 10 }}/>
                <Button title="Log In" onPress={() => loginUser()}/>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        marginTop: '20%'
    }
})
