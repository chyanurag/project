import { View, Text, StyleSheet, Alert, Image, ScrollView } from 'react-native'
import { useState, useContext } from 'react'
import { useRouter } from 'expo-router'

import { makeRequest } from '@/constants'
import Input from '@/components/Input'
import Button from '@/components/Button'
import AuthContext from '../AuthContext.tsx'

export default function Donate() {
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [quantity, setQuantity] = useState('')
    const router = useRouter()
    const { user } = useContext(AuthContext)

    async function donate() {
        if (!title || !description || !quantity) {
            Alert.alert("Error", "Please fill all fields");
            return;
        }

        try {
            const response = await makeRequest(`user/donate`, {
                title,
                description,
                quantity,
                donorId: user.id
            })
            const data = await response.json();

            if (!response.ok) {
                Alert.alert("Error", data.error || "Something went wrong");
            } else {
                Alert.alert("Donation Added!", "Thank you for your donation");
                router.navigate("./profile");
            }
        } catch (err) {
            console.error(err);
            Alert.alert("Error", "Failed to upload donation");
        }
    }


    return (
        <View style={styles.container}>
            <View style={{ marginVertical: 40 }}>
                <Text style={{ fontSize: 30, textAlign: 'center' }}>Donate Food</Text>
            </View>
            <View style={{ alignItems: 'center' }}>
                <Input value={title} onChangeText={setTitle} style={{ marginVertical: 10 }} placeholder="Name"/>
                <Input value={description} onChangeText={setDescription} style={{ marginVertical: 10 }} placeholder="Description"/>
                <Input value={quantity} onChangeText={setQuantity} style={{ marginVertical: 10 }} placeholder="Quantity"/>
                <Button onPress={() => donate()} title="Donate" />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {

    }
})
