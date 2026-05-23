import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/database'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const bill = await db.getBill(id)
    if (!bill) {
      return NextResponse.json(
        { error: 'Bill not found' },
        { status: 404 }
      )
    }
    return NextResponse.json(bill)
  } catch (error) {
    console.error('Error fetching bill:', error)
    return NextResponse.json(
      { error: 'Failed to fetch bill' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    
    // Check if request contains FormData (for image uploads)
    const contentType = request.headers.get('content-type') || ''
    let body: any = {}
    let imageUrl: string | undefined
    let imageName: string | undefined

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData()
      
      // Extract standard fields
      if (formData.has('description')) body.description = formData.get('description') as string
      if (formData.has('amount')) body.amount = parseFloat(formData.get('amount') as string)
      if (formData.has('date')) body.date = formData.get('date') as string
      if (formData.has('category')) body.category = formData.get('category') as string
      if (formData.has('vendor')) body.vendor = formData.get('vendor') as string
      if (formData.has('status')) body.status = formData.get('status') as string
      if (formData.has('notes')) body.notes = formData.get('notes') as string

      // Handle image file if present
      const imageFile = formData.get('image') as File | null
      if (imageFile && imageFile.size > 0) {
        try {
          imageName = formData.get('imageName') as string || imageFile.name
          
          const bytes = await imageFile.arrayBuffer()
          const buffer = Buffer.from(bytes)
          const base64 = buffer.toString('base64')
          const mimeType = imageFile.type || 'image/jpeg'
          imageUrl = `data:${mimeType};base64,${base64}`
          
          body.imageUrl = imageUrl
          body.imageName = imageName
        } catch (uploadError) {
          console.error('Error processing image:', uploadError)
        }
      }
    } else {
      // Handle JSON
      body = await request.json()
    }
    
    // Validate amount if provided
    if (body.amount !== undefined && (typeof body.amount !== 'number' || body.amount <= 0 || isNaN(body.amount))) {
      return NextResponse.json(
        { error: 'Amount must be a positive number' },
        { status: 400 }
      )
    }

    const updatedBill = await db.updateBill(id, body)
    if (!updatedBill) {
      return NextResponse.json(
        { error: 'Bill not found' },
        { status: 404 }
      )
    }
    return NextResponse.json(updatedBill)
  } catch (error) {
    console.error('Error updating bill:', error)
    return NextResponse.json(
      { error: 'Failed to update bill' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const success = await db.deleteBill(id)
    if (!success) {
      return NextResponse.json(
        { error: 'Bill not found' },
        { status: 404 }
      )
    }
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting bill:', error)
    return NextResponse.json(
      { error: 'Failed to delete bill' },
      { status: 500 }
    )
  }
}
