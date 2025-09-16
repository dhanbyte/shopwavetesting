import { NextResponse } from 'next/server'
import { getDatabase } from '@/lib/db'

interface Customer {
  id: string
  name: string
  email: string
  phone: string
  orders: number
  totalSpent: number
  lastOrder: string | null
  createdAt?: string
  isActive?: boolean
}

// Mock data for development
const mockCustomers: Customer[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+91 98765 43210',
    orders: 5,
    totalSpent: 12500,
    lastOrder: '2023-09-15',
    createdAt: '2023-01-15T10:30:00Z',
    isActive: true
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '+91 98765 12345',
    orders: 3,
    totalSpent: 8500,
    lastOrder: '2023-09-10',
    createdAt: '2023-02-20T14:45:00Z',
    isActive: true
  },
  {
    id: '3',
    name: 'Bob Johnson',
    email: 'bob@example.com',
    phone: '+91 98765 67890',
    orders: 2,
    totalSpent: 4500,
    lastOrder: '2023-09-05',
    createdAt: '2023-03-10T09:15:00Z',
    isActive: true
  }
]

export async function GET() {
  try {
    // In production, you would fetch from the database
    // const db = await getDatabase()
    // const customers = await db.collection('customers').find({}).toArray()
    // return NextResponse.json(customers)
    
    // For now, return mock data
    const sortedCustomers = [...mockCustomers].sort((a, b) => 
      new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    )
    
    return NextResponse.json(sortedCustomers)
  } catch (error) {
    console.error('Error fetching customers:', error)
    return NextResponse.json(
      { error: 'Failed to fetch customers' }, 
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const newCustomer = await request.json()
    
    // In production, you would save to the database
    // const db = await getDatabase()
    // const result = await db.collection('customers').insertOne(newCustomer)
    // const createdCustomer = { id: result.insertedId, ...newCustomer }
    
    // For now, add to mock data
    const createdCustomer: Customer = {
      id: (mockCustomers.length + 1).toString(),
      name: newCustomer.name || 'New Customer',
      email: newCustomer.email || '',
      phone: newCustomer.phone || '',
      orders: 0,
      totalSpent: 0,
      lastOrder: null,
      createdAt: new Date().toISOString(),
      isActive: true
    }
    
    // In a real app, you would save to the database here
    // mockCustomers.push(createdCustomer)
    
    return NextResponse.json(createdCustomer, { status: 201 })
  } catch (error) {
    console.error('Error creating customer:', error)
    return NextResponse.json(
      { error: 'Failed to create customer' },
      { status: 500 }
    )
  }
}