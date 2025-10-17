import { Text, View, Pressable, StyleSheet } from "react-native";
import { useRouter } from 'expo-router'
import Material from '@react-native-vector-icons/material-icons'

export default function Index() {
    const router = useRouter()

    return (
        <View style={{ marginTop: 80 }}>
            <View style={{ alignItems: 'center' }}>
                <Text style={{ fontSize: 40 }}>Annabachao</Text>
                <Text style={{ fontSize: 20 }}>Donate for good!</Text>
            </View>
            <View>
                <Pressable style={styles.card} onPress={() => router.replace('./(users)/')}>
                    <Material name="person" size={120} color="green"/>
                    <Text style={{ fontSize: 20 }}>User</Text>
                </Pressable>
                <Pressable style={styles.card} onPress={() => router.replace('./(ngo)/')}>
                    <Material name="apartment" size={128} color="green" />
                    <Text style={{ fontSize: 20 }}>NGO</Text>
                </Pressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        padding: 10,
        alignItems: 'center',
        marginVertical: 10
    }
})
