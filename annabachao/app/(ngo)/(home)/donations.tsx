import { View, Text, StyleSheet, Alert } from 'react-native'
import { useState, useContext, useEffect } from 'react'
import { useRouter } from 'expo-router'
import { makeRequest } from '@/constants'
import Input from '@/components/Input'
import Button from '@/components/Button'
import AuthContext from '../AuthContext.tsx'

function Donation({ donation }) {
    return (
        <View style={{ borderWidth: 1, margin: 10, padding: 10, backgroundColor: 'white', borderRadius: 10 }}>
            <Text style={{ fontSize: 20 }}>{donation.title}</Text>
            <Text style={{ fontSize: 15 }}>{donation.quantity}</Text>
            <Text style={{ fontSize: 15 }}>{donation.description}</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Button title="Accept Donation"/>
                <Button type="secondary" title="View Donation"/>
            </View>
        </View>
    )
}

function Donations({ data }) {
    return (
        <View>
            {data.length == 0 ? <Text>No recent donations!</Text> : data.map(donation => <Donation key={donation.id} donation={donation}/>)}
        </View>
    )
}

export default function Donate() {
    const [data, setData] = useState([])
    const router = useRouter()
    const { user } = useContext(AuthContext)

    useEffect(() => {
        (async function () {
            const response = await makeRequest('ngo/donations')
            const data = await response.json()
            setData(data)
        })()
    })

    return (
        <View style={styles.container}>
            <View style={{ marginVertical: 40 }}>
                <Text style={{ fontSize: 30, textAlign: 'center' }}>View Recent Donations</Text>
            </View>
            <Donations data={data} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 40,
        backgroundColor: 'lightgreen'
    }
})
