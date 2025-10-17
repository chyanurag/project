import { TextInput } from 'react-native'

export default function Input({ style, ...props }) {
    return (
        <TextInput style={{ width: '80%', backgroundColor: '#F0FFF4', color: '#212121', borderColor: '#d1d5db', padding: 12, borderWidth: 1, borderRadius: 8, ...style }} autoCapitalize={'none'} placeholderTextColor='#9ca3af' {...props}/>
    )
}
