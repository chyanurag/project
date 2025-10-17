import { Router } from 'express'
import client from './db.js'

const router = Router()

function sendError(res, status, error) {
    res.status(status).json({
        error
    })
}

function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function isValidIndianPhone(number) {
  const regex = /^[6-9]\d{9}$/;
  return regex.test(number);
}

router.post('/register', async (req, res) => {
    const { name, email, phone, password } = req.body
    if (!name || name.trim() == "") {
        return sendError(res, 401, "Name must be at least 3 characters")
    }
    if (!email || !isValidEmail(email)) {
        return sendError(res, 401, "Provide a valid email")
    }
    if (!phone || !isValidIndianPhone(phone)) {
        return sendError(res, 401, "Enter a valid phone number")
    }
    if (!password || password.trim().length <= 6) {
        return sendError(res, 401, "Password should be at least 6 characters long")
    }
    const existingNgo = await client.ngo.findUnique({
        where: {
            email
        }
    })
    if (existingNgo) {
        return sendError(res, 401, "Email already exists")
    }
    try {
        const ngo = await prisma.ngo.create({
            data: {
                name,
                email,
                phone,
                password
            }
        })
        return res.status(201).json(ngo)
    } catch (e) {
        console.error(e)
        return sendError(res, 500, "Something went wrong")
    }
})

router.post('/verify', async (req, res) => {
    const { email, password } = req.body
    const ngo = await prisma.ngo.findUnique({
        where: {
            email
        }
    })
    if (!ngo) {
        return sendError(res, 400, "No user with that email")
    }
    if (ngo.password != password) {
        return sendError(res, 400, "Wrong password")
    }
    return res.json(ngo)
})

router.post('/accept', async (req, res) => {
    const { donationId, ngoId } = req.body
    try {
        const donation = await prisma.donation.update({
            where: {
                id: donationId,
                status: 'PENDING'
            },
            data: {
                status: 'ACCEPTED',
                ngoId
            }
        })
        return res.json(donation)
    } catch (e) {
        console.error(e)
        return sendError(res, 500, "Something went wrong")
    }
})

router.post('/reject', async (req, res) => {
    const { donationId } = req.body
    try {
        const donation = await prisma.donation.update({
            where: {
                id: donationId,
                status: 'ACCEPTED'
            },
            data: {
                status: 'REJECTED'
            }
        })
        return res.json(donation)
    } catch (e) {
        console.error(e)
        return sendError(res, 500, "Something went wrong")
    }
})

router.post('/complete', async (req, res) => {
    const { donationId } = req.body
    try {
        const donation = await prisma.donation.update({
            where: {
                id: donationId,
                status: 'ACCEPTED'
            },
            data: {
                status: 'COMPLETED'
            }
        })
        return res.json(donation)
    } catch (e) {
        console.error(e)
        return sendError(res, 500, "Something went wrong")
    }
})

router.post('/donations', async (req, res) => {
    try {
        const donations = await prisma.donation.findMany({
            where: {
                status: 'PENDING'
            }
        })
        return res.json(donations)
    } catch (e) {
        console.error(e)
        return sendError(res, 500, "Something went wrong")
    }
})

router.post('/donations/:id', async (req, res) => {
    const ngoId = parseInt(req.params.id)
    try {
        const donations = await prisma.donation.findMany({
            where: {
                ngoId
            }
        })
        return res.json(donations)
    } catch (e) {
        console.error(e)
        return sendError(res, 500, "Something went wrong")
    }
})

export default router
