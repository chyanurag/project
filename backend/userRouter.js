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
    const existingUser = await client.user.findUnique({
        where: {
            email
        }
    })
    if (existingUser) {
        return sendError(res, 401, "Email already exists")
    }
    try {
        const user = await prisma.user.create({
            data: {
                name,
                email,
                phone,
                password
            }
        })
        return res.json(user)
    } catch (e) {
        console.error(e)
        return sendError(res, 500, "Something went wrong")
    }
})

router.post('/verify', async (req, res) => {
    const { email, password } = req.body
    const user = await prisma.user.findUnique({
        where: {
            email
        }
    })
    if (!user) {
        return sendError(res, 400, "No user with that email")
    }
    if (user.password != password) {
        return sendError(res, 400, "Wrong password")
    }
    return res.json(user)
})

router.post('/donations', async (req, res) => {
    const { id } = req.body
    if (!id) {
        return sendError(res, 401, "id required")
    }
    try {
        const donations = await prisma.donation.findMany({
            where: {
                donorId: id
            }
        })
        return res.json(donations)
    } catch (e) {
        console.error(e)
        return sendError(res, 500, "Something went wrong")
    }
})

router.post('/donate', async (req, res) => {
    const { title, description, quantity, donorId } = req.body;

    try {
        await prisma.donation.create({
            data: {
                title,
                description,
                quantity,
                donorId
            }
        });

        return res.json({
            message: "Donation added successfully",
        });
    } catch (e) {
        console.error(e);
        return sendError(res, 401, "Something went wrong");
    }
});


export default router
