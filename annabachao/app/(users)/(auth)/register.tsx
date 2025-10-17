import { View, Text, StyleSheet, Alert } from 'react-native'
import { useState } from 'react'
import { makeRequest } from '@/constants'
import Input from '@/components/Input'
import Button from '@/components/Button'

export default function UserRegister() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [phone, setPhone] = useState('')

    async function registerUser() {
        const response = await makeRequest('user/register', {
            name,
            email,
            password,
            phone,
        })
        const data = await response.json()
        if (!response.ok) {
            const error = data.error
            Alert.alert('Error', error)
        } else {
            Alert.alert('Account created!', `Account created with id : ${data.id}`)
            setUser(data)
        }
    }

    return (
        <View style={styles.container}>
            <View>
                <Text style={{ textAlign: 'center', fontSize: 30, marginVertical: 30 }}>User Registration</Text>
            </View>
            <View style={{ width: '100%', alignItems: 'center' }}>
                <Input value={name} onChangeText={setName} placeholder="Full Name" style={{ marginVertical: 10 }}/>
                <Input value={email} onChangeText={setEmail} inputMode="email" placeholder="Email" style={{ marginVertical: 10 }}/>
                <Input value={password} onChangeText={setPassword} secureTextEntry={true} placeholder="Password" style={{ marginVertical: 10 }}/>
                <Input value={phone} onChangeText={setPhone} inputMode="tel" placeholder="Phone" style={{ marginVertical: 10 }}/>
                <Button title="Sign Up" onPress={() => registerUser()}/>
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
