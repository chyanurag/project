const BACKEND_URL = 'http://192.168.0.104:5000/api'

const makeRequest = async (url, body) => {
    const response = await fetch(`${BACKEND_URL}/${url}`, {
        method: 'post',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    })
    return response
}

export { makeRequest }
