import { View, Text, StyleSheet, ActivityIndicator } from 'react-native'
import { useContext, useEffect, useState } from 'react'
import Button from '@/components/Button'
import AuthContext from '../AuthContext.tsx'
import { makeRequest } from '@/constants'

function DonationCard({ donation }) {
    return (
        <View style={{ width: '90%', padding: 15, borderWidth: 1, borderRadius: 5, margin: 10 }}>
            <Text style={{ fontSize: 25 }}>{donation.title}</Text>
            <Text style={{ fontSize: 15 }}>{donation.description}</Text>
        </View>
    )
}

function DonationList({ donations }) {
    if (donations.length == 0) {
        return (
            <View style={{ alignItems: 'center', width: '100%' }}>
                <Text style={{ fontSize: 20 }}>You currently have no donations</Text>
            </View>
        )
    }

    return (
        <View style={{ alignItems: 'center' }}>
            {donations.map(donation => <DonationCard key={donation.id} donation={donation}/>)}
        </View>
    )
}

export default function Profile() {
    const { user } = useContext(AuthContext)
    const [loading, setLoading] = useState(false)
    const [donations, setDonations] = useState([])

    useEffect(() => {
        (async function () {
            const response = await makeRequest('user/donations', {
                id: user.id
            })
            const data = await response.json()
            setDonations(data)
        })()
    })

    return (
        <View style={styles.container}>
            <Text style={{ fontSize: 30, padding: 10 }}>View Your Profile</Text>
            {loading ? <ActivityIndicator /> : <DonationList donations={donations}/>}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 40
    }
})
