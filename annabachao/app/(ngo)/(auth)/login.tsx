import { View, Text, StyleSheet, Alert } from 'react-native'
import { useState, useContext } from 'react'
import { useRouter, Link, Redirect } from 'expo-router'
import { makeRequest } from '@/constants'
import Input from '@/components/Input'
import Button from '@/components/Button'
import AuthContext from '../AuthContext.tsx'

export default function NGOLogin() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const router = useRouter()
    const { user, setUser } = useContext(AuthContext)
    if (user) {
        return <Redirect href="../(home)/"/>
    }

    async function loginUser() {
        const response = await makeRequest('ngo/verify', {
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
                <Text style={{ textAlign: 'center', fontSize: 30, marginVertical: 30 }}>NGO Login</Text>
            </View>
            <View style={{ width: '100%', alignItems: 'center' }}>
                <Input value={email} onChangeText={setEmail} inputMode="email" placeholder="Email" style={{ marginVertical: 10 }}/>
                <Input value={password} onChangeText={setPassword} secureTextEntry={true} placeholder="Password" style={{ marginVertical: 10 }}/>
                <Button title="Log In" onPress={() => loginUser()}/>
            </View>
            <View style={{ flexDirection: 'row' }}>
                <Text>NGO not registered yet?</Text>
                <Link href="./register.tsx">
                    <Text>Register</Text>
                </Link>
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
