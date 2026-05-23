import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

export interface InvoiceData {
  invoiceNumber: string
  clientName: string
  clientEmail: string
  clientAddress?: string
  issueDate: string
  dueDate: string
  status: string
  items: Array<{
    description: string
    quantity: number
    unitPrice: number
    totalPrice: number
  }>
  subtotal: number
  taxRate: number
  taxAmount: number
  totalAmount: number
  notes?: string
}

export const generateInvoicePDF = async (invoice: InvoiceData) => {
  try {
    const doc = new jsPDF()

    // Colors (now Maroon #5b0e2d)
    const primaryBlue: [number, number, number] = [91, 14, 45]
    const blue: [number, number, number] = [91, 14, 45]

    const addWatermark = async () => {
      const pageWidth = doc.internal.pageSize.width
      const pageHeight = doc.internal.pageSize.height
      const imgWidth = 120
      const imgHeight = 80 // Adjusted for landscape logo aspect ratio 1.5
      const x = (pageWidth - imgWidth) / 2
      const y = (pageHeight - imgHeight) / 2

      doc.saveGraphicsState()
      // @ts-ignore - Set opacity to 0.1 for a subtle but visible watermark
      if (doc.setGState) {
        // @ts-ignore
        doc.setGState(new doc.GState({ opacity: 0.1 }))
      }
      try {
        const logo = await loadImage('/Logo.png')
        doc.addImage(logo, 'PNG', x, y, imgWidth, imgHeight, undefined, 'FAST')
      } catch (e) {
        console.warn('Watermark logo failed to load')
      }
      doc.restoreGraphicsState()
    }

    // Helper to load image
    const loadImage = (url: string): Promise<HTMLImageElement> => {
      return new Promise((resolve, reject) => {
        const img = new Image()
        img.crossOrigin = 'Anonymous'
        img.onload = () => resolve(img)
        img.onerror = () => reject(new Error(`Failed to load image: ${url}`))
        img.src = url
      })
    }

    // ==================== PAGE 1: INVOICE ====================
    await addWatermark()

    // Decorative Top Bar
    doc.setFillColor(primaryBlue[0], primaryBlue[1], primaryBlue[2])
    doc.rect(0, 0, doc.internal.pageSize.width, 8, 'F')

    // Add company logo
    try {
      // Using the newer Logo.png for CloudQuantix branding with correct 1.5 aspect ratio
      const logo = await loadImage('/Logo.png')
      doc.addImage(logo, 'PNG', 20, 15, 39, 26)
    } catch (e) {
      console.error('Logo loading failed:', e)
      // Fallback to text if logo fails
      doc.setFillColor(primaryBlue[0], primaryBlue[1], primaryBlue[2])
      doc.circle(35, 28, 12, 'F')
      doc.setTextColor(255, 255, 255)
      doc.setFontSize(10)
      doc.setFont('helvetica', 'bold')
      doc.text('CQX', 35, 29, { align: 'center' })
    }

    // Company information
    doc.setTextColor(0, 0, 0)
    doc.setFontSize(18)
    doc.setFont('helvetica', 'bold')
    doc.text('CloudQuantix Technology', 65, 24)

    doc.setFontSize(9)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(blue[0], blue[1], blue[2])
    doc.text('SOFTWARE SERVICES', 65, 29)

    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(80, 80, 80)
    doc.text('Satara, Maharashtra - 415001', 65, 35)
    doc.text('Email: shindesaurabh0321@gmail.com', 65, 39)
    doc.text('Phone: +91 8668428513', 65, 43)

    // INVOICE title & info on Top Right
    doc.setTextColor(blue[0], blue[1], blue[2])
    doc.setFontSize(26)
    doc.setFont('helvetica', 'bold')
    doc.text('INVOICE', 190, 26, { align: 'right' })

    doc.setTextColor(0, 0, 0)
    doc.setFontSize(10)
    doc.text('Invoice No:', 135, 35, { align: 'left' })
    doc.setFont('helvetica', 'normal')
    doc.text(invoice.invoiceNumber, 190, 35, { align: 'right' })

    doc.setFont('helvetica', 'bold')
    doc.text('Date:', 135, 40, { align: 'left' })
    doc.setFont('helvetica', 'normal')
    doc.text(new Date(invoice.issueDate).toLocaleDateString('en-IN'), 190, 40, { align: 'right' })

    if (invoice.status) {
      doc.setFont('helvetica', 'bold')
      doc.text('Status:', 135, 45, { align: 'left' })
      doc.setFont('helvetica', 'normal')

      // Color code the status
      if (invoice.status.toLowerCase() === 'paid') {
        doc.setTextColor(0, 128, 0) // Green
      } else if (invoice.status.toLowerCase() === 'overdue') {
        doc.setTextColor(220, 20, 60) // Red
      } else {
        doc.setTextColor(255, 140, 0) // Orange
      }
      doc.text(invoice.status.toUpperCase(), 190, 45, { align: 'right' })
      doc.setTextColor(0, 0, 0) // Reset
    }

    // Bill To section
    let y = 60

    // Light gray background for BILL TO header
    doc.setFillColor(245, 247, 250)
    doc.rect(20, y - 5, 80, 7, 'F')

    doc.setFontSize(10)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(blue[0], blue[1], blue[2])
    doc.text('BILL TO', 22, y)

    y += 6
    doc.setTextColor(0, 0, 0)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(11)
    doc.text(invoice.clientName, 22, y)

    y += 5
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9.5)
    doc.setTextColor(60, 60, 60)
    if (invoice.clientAddress) {
      const addressLines = doc.splitTextToSize(invoice.clientAddress, 76)
      doc.text(addressLines, 22, y)
      y += (addressLines.length * 4)
    }

    if (invoice.clientEmail) {
      doc.text(invoice.clientEmail, 22, y)
      y += 4
    }

    // Items table using autoTable
    y = Math.max(y + 8, 85)

    const tableData = invoice.items.map((item, index) => {
      // Clean up description text (remove tabs which break jsPDF width calculations)
      const cleanDesc = (item.description || '').replace(/\t/g, ' ').replace(/\s+/g, ' ').trim()
      
      return [
        (index + 1).toString(),
        cleanDesc,
        item.quantity.toString(),
        item.unitPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
        item.totalPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
      ]
    })

    autoTable(doc, {
      startY: y,
      head: [['Sr. No.', 'Description', 'Qty', 'Rate (Rs)', 'Amount (Rs)']],
      body: tableData,
      theme: 'grid',
      headStyles: {
        fillColor: primaryBlue,
        textColor: [255, 255, 255] as [number, number, number],
        fontSize: 9.5,
        fontStyle: 'bold',
        halign: 'center'
      },
      styles: {
        fontSize: 9,
        cellPadding: 4,
        lineColor: [230, 230, 230] as [number, number, number],
        lineWidth: 0.1,
      },
      alternateRowStyles: {
        fillColor: [249, 250, 252] as [number, number, number]
      },
      columnStyles: {
        0: { cellWidth: 18, halign: 'center' },
        1: { cellWidth: 72, halign: 'left' },
        2: { cellWidth: 18, halign: 'center' },
        3: { cellWidth: 30, halign: 'right' },
        4: { cellWidth: 32, halign: 'right', fontStyle: 'bold' }
      },
      margin: { left: 20, right: 20 }
    })

    // Get final Y position after table
    y = (doc as any).lastAutoTable.finalY + 10

    // Check if there is enough space for totals, if not add page
    if (y > 230) {
      doc.addPage()
      await addWatermark()
      y = 20
    }

    // Totals (professional layout on right side)
    const boxHeight = 28
    doc.setFillColor(249, 250, 252)
    doc.rect(120, y, 70, boxHeight, 'F')
    doc.setDrawColor(230, 230, 230)
    doc.rect(120, y, 70, boxHeight, 'S')

    let totalY = y + 7
    doc.setTextColor(0, 0, 0)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.text('Subtotal:', 125, totalY)
    doc.text('Rs ' + invoice.subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }), 185, totalY, { align: 'right' })

    totalY += 7
    doc.text(`Tax (${invoice.taxRate}%):`, 125, totalY)
    doc.text('Rs ' + invoice.taxAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }), 185, totalY, { align: 'right' })

    totalY += 5
    doc.setDrawColor(200, 200, 200)
    doc.line(125, totalY, 185, totalY)

    totalY += 6
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(11)
    doc.setTextColor(blue[0], blue[1], blue[2])
    doc.text('TOTAL:', 125, totalY)
    doc.text('Rs ' + invoice.totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }), 185, totalY, { align: 'right' })

    y += boxHeight + 5

    // Amount in Words
    const amountInWords = (amount: number) => {
      const units = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
      const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
      const convert = (n: number): string => {
        if (n < 20) return units[n];
        if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 !== 0 ? ' ' + units[n % 10] : '');
        if (n < 1000) return units[Math.floor(n / 100)] + ' Hundred' + (n % 100 !== 0 ? ' and ' + convert(n % 100) : '');
        if (n < 100000) return convert(Math.floor(n / 1000)) + ' Thousand' + (n % 1000 !== 0 ? ' ' + convert(n % 1000) : '');
        if (n < 10000000) return convert(Math.floor(n / 100000)) + ' Lakh' + (n % 100000 !== 0 ? ' ' + convert(n % 100000) : '');
        return convert(Math.floor(n / 10000000)) + ' Crore' + (n % 10000000 !== 0 ? ' ' + convert(n % 10000000) : '');
      };
      if (amount === 0) return 'Zero Rupees Only';
      const [rupees, paise] = amount.toFixed(2).split('.').map(Number);
      let result = convert(rupees) + ' Rupees';
      if (paise > 0) result += ' and ' + convert(paise) + ' Paise';
      return result + ' Only';
    };

    y += 10
    doc.setFontSize(10)
    doc.setTextColor(0, 0, 0)
    doc.setFont('helvetica', 'bold')
    doc.text('Amount in Words:', 20, y)
    doc.setFont('helvetica', 'normal')
    doc.text(amountInWords(invoice.totalAmount), 55, y)

    y += 12

    // Notes section (if exists and space available)
    if (invoice.notes && y < 230) {
      doc.setTextColor(0, 0, 0)
      doc.setFontSize(9)
      doc.setFont('helvetica', 'bold')
      doc.text('Notes:', 20, y)

      y += 5
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(8)
      const noteLines = doc.splitTextToSize(invoice.notes, 170)
      doc.text(noteLines.slice(0, 3), 20, y) // Max 3 lines

      y += 15
    }

    // Signature lines (bottom of page 1)
    y = 250

    // Add signature on Right side
    doc.setFontSize(10)
    doc.setFont('helvetica', 'bold')
    doc.text('Founder,', 165, y, { align: 'center' })
    doc.setFont('helvetica', 'normal')
    doc.text('CloudQuantix Technology', 165, y + 5, { align: 'center' })

    // Add signature image (placeholder for future use)

    // ==================== PAGE 2: TERMS & CONDITIONS ====================
    doc.addPage()
    await addWatermark()

    // Decorative Top Bar (matches Page 1)
    doc.setFillColor(primaryBlue[0], primaryBlue[1], primaryBlue[2])
    doc.rect(0, 0, 210, 8, 'F')

    // Add logo on page 2
    try {
      const logoImg = await loadImage('/Logo.png')
      doc.addImage(logoImg, 'PNG', 20, 15, 33, 22)
    } catch (e) {
      doc.setFillColor(primaryBlue[0], primaryBlue[1], primaryBlue[2])
      doc.circle(35, 26, 10, 'F')
      doc.setTextColor(255, 255, 255)
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(10)
      doc.text('CQX', 35, 27, { align: 'center' })
    }

    // Company name in header (Maroon)
    doc.setTextColor(primaryBlue[0], primaryBlue[1], primaryBlue[2])
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(18)
    doc.text('CloudQuantix Technology', 60, 24)

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10)
    doc.setTextColor(80, 80, 80)
    doc.text('"Power to solution betterment of future"', 60, 30)

    // Title with Background #5b0e2d and White text
    doc.setFillColor(primaryBlue[0], primaryBlue[1], primaryBlue[2])
    doc.rect(20, 42, 170, 10, 'F')

    doc.setTextColor(255, 255, 255)
    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.text('TERMS & CONDITIONS', 105, 49, { align: 'center' })

    y = 60

    // Terms in two columns for beautiful layout
    const leftX = 20
    const rightX = 115
    const colWidth = 75
    const startY = 65

    // LEFT COLUMN
    let yL = startY

    // Term 1
    doc.setTextColor(blue[0], blue[1], blue[2])
    doc.setFontSize(10.5)
    doc.setFont('helvetica', 'bold')
    doc.text('1. PAYMENT TERMS', leftX, yL)

    yL += 6
    doc.setTextColor(80, 80, 80)
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    const term1 = doc.splitTextToSize('Payment is due within 30 days from the invoice date. Late payments may incur additional charges of 1.5% per month on the outstanding balance.', colWidth)
    doc.text(term1, leftX, yL)

    // Term 2
    yL += (term1.length * 4.5) + 8
    doc.setTextColor(blue[0], blue[1], blue[2])
    doc.setFontSize(10.5)
    doc.setFont('helvetica', 'bold')
    doc.text('2. PAYMENT METHODS', leftX, yL)

    yL += 6
    doc.setTextColor(80, 80, 80)
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    const term2 = doc.splitTextToSize('We accept payment via Bank Transfer, UPI, NEFT, RTGS, and Cheque. Please include the invoice number as payment reference.', colWidth)
    doc.text(term2, leftX, yL)

    // Term 3
    yL += (term2.length * 4.5) + 8
    doc.setTextColor(blue[0], blue[1], blue[2])
    doc.setFontSize(10.5)
    doc.setFont('helvetica', 'bold')
    doc.text('3. SERVICES', leftX, yL)

    yL += 6
    doc.setTextColor(80, 80, 80)
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    const term3 = doc.splitTextToSize('Services will be provided as per the agreed specifications. Any changes or modifications may result in additional charges.', colWidth)
    doc.text(term3, leftX, yL)

    // RIGHT COLUMN
    let yR = startY

    // Term 4
    doc.setTextColor(blue[0], blue[1], blue[2])
    doc.setFontSize(10.5)
    doc.setFont('helvetica', 'bold')
    doc.text('4. REFUND POLICY', rightX, yR)

    yR += 6
    doc.setTextColor(80, 80, 80)
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    const term4 = doc.splitTextToSize('Refunds are subject to our refund policy. Please contact our support team for refund requests within 7 days of service delivery.', colWidth)
    doc.text(term4, rightX, yR)

    // Term 5
    yR += (term4.length * 4.5) + 8
    doc.setTextColor(blue[0], blue[1], blue[2])
    doc.setFontSize(10.5)
    doc.setFont('helvetica', 'bold')
    doc.text('5. SUPPORT', rightX, yR)

    yR += 6
    doc.setTextColor(80, 80, 80)
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    const term5 = doc.splitTextToSize('Technical support is available 24/7 via email and phone. Response time may vary based on the service package.', colWidth)
    doc.text(term5, rightX, yR)

    // Term 6
    yR += (term5.length * 4.5) + 8
    doc.setTextColor(blue[0], blue[1], blue[2])
    doc.setFontSize(10.5)
    doc.setFont('helvetica', 'bold')
    doc.text('6. GOVERNING LAW', rightX, yR)

    yR += 6
    doc.setTextColor(80, 80, 80)
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    const term6 = doc.splitTextToSize('This invoice and all services are governed by the laws of India. Jurisdiction: Satara, Maharashtra.', colWidth)
    doc.text(term6, rightX, yR)

    // Contact section (Attractive Premium Banner fixed to bottom to avoid watermark overlap)
    const bannerY = 250 // Fixed near the bottom of the page (footer is at 282)
    doc.setFillColor(blue[0], blue[1], blue[2])
    doc.rect(20, bannerY, 170, 22, 'F')

    doc.setTextColor(255, 255, 255)
    doc.setFontSize(11)
    doc.setFont('helvetica', 'bold')
    doc.text('HAVE ANY QUERIES? WE ARE HERE TO HELP', 105, bannerY + 9, { align: 'center' })

    doc.setTextColor(230, 230, 230)
    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    doc.text('Email: datacenter@ycis.ac.in   |   Phone: +91 8668428513', 105, bannerY + 16, { align: 'center' })

    // Footer on both pages
    doc.setPage(1)
    addFooter(doc, 1, 2)

    doc.setPage(2)
    addFooter(doc, 2, 2)

    // Save
    doc.save(invoice.invoiceNumber + '.pdf')
    console.log('PDF downloaded successfully!')

  } catch (error) {
    console.error('PDF Generation Error:', error)
    throw error
  }
}

// Helper function to add footer to pages
const addFooter = (doc: jsPDF, pageNum: number, totalPages: number) => {
  const pageHeight = doc.internal.pageSize.height

  // Maroon footer bar
  doc.setFillColor(91, 14, 45) // Maroon (matching header)
  doc.rect(0, pageHeight - 15, 210, 15, 'F')

  // Footer text
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(8)
  doc.setFont('helvetica', 'bold')
  doc.text('CloudQuantix Technology', 10, pageHeight - 9)
  doc.setFont('helvetica', 'italic')
  doc.setFontSize(7)
  doc.text('"Power to solution betterment of future"', 10, pageHeight - 5)

  // Page number
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  doc.text('Page ' + pageNum + ' of ' + totalPages, 200, pageHeight - 7, { align: 'right' })


}

// Intern Student Letter PDF Generator
export interface InternStudentData {
  id: string
  name: string
  email: string
  branch: string
  passoutYear: number
  performance?: 'excellent' | 'good' | 'average' | 'bad'
  createdAt?: string
}

export const generateInternLetterPDF = async (
  student: InternStudentData,
  letterType: 'offer' | 'completion' | 'experience',
  logoBase64?: string,
  experienceYears?: number,
  startDate?: string,
  endDate?: string,
  duration?: string
): Promise<Buffer> => {
  try {
    const doc = new jsPDF()
    const pageWidth = doc.internal.pageSize.getWidth()
    const pageHeight = doc.internal.pageSize.getHeight()

    const addWatermark = () => {
      if (!logoBase64) return;

      const imgWidth = 120
      const imgHeight = 80 // Aspect ratio 1.5
      const x = (pageWidth - imgWidth) / 2
      const y = (pageHeight - imgHeight) / 2

      doc.saveGraphicsState()
      // @ts-ignore
      if (doc.setGState) {
        // @ts-ignore
        doc.setGState(new doc.GState({ opacity: 0.1 })) // Increased opacity for visibility
      }
      doc.addImage(logoBase64, 'PNG', x, y, imgWidth, imgHeight, undefined, 'FAST')
      doc.restoreGraphicsState()
    }

    addWatermark()

    const margin = 20
    const contentWidth = pageWidth - margin * 2
    const primaryBlue: [number, number, number] = [91, 14, 45]
    const blue: [number, number, number] = [91, 14, 45] // Maroon #5b0e2d
    const gray: [number, number, number] = [90, 90, 90]
    const gold: [number, number, number] = [255, 193, 7]

    // Simple header similar to invoice
    doc.setFillColor(245, 247, 250)
    doc.rect(0, 0, pageWidth, 60, 'F')

    // Add professional top ribbon for certificates
    if (letterType === 'completion' || letterType === 'experience') {
      doc.setFillColor(primaryBlue[0], primaryBlue[1], primaryBlue[2])
      doc.rect(0, 0, pageWidth, 8, 'F')
      doc.setFillColor(gold[0], gold[1], gold[2])
      doc.rect(0, 8, pageWidth, 2, 'F')
    }

    if (logoBase64) {
      try {
        // Adjusted for aspect ratio 1.5
        doc.addImage(logoBase64, 'PNG', margin, 15, 30, 20)
      } catch {
        doc.setFillColor(primaryBlue[0], primaryBlue[1], primaryBlue[2])
        doc.circle(margin + 15, 30, 12, 'F')
      }
    } else {
      doc.setFillColor(primaryBlue[0], primaryBlue[1], primaryBlue[2])
      doc.circle(margin + 15, 30, 12, 'F')
      doc.setTextColor(255, 255, 255)
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(10)
      doc.text('CQX', margin + 15, 33, { align: 'center' })
    }

    doc.setTextColor(blue[0], blue[1], blue[2])
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(18)
    doc.text('CloudQuantix Technologys', pageWidth / 2 + 10, 22, { align: 'center' })
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10)
    doc.setTextColor(80, 80, 80)

    doc.setDrawColor(230, 230, 230)
    doc.line(margin, 70, pageWidth - margin, 70)

    // Title
    let y = 85
    const titles = {
      offer: 'Internship Offer Letter',
      completion: 'Internship Completion Certificate',
      experience: 'Experience Certificate'
    }
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(16)
    doc.setTextColor(blue[0], blue[1], blue[2])
    doc.text(titles[letterType], pageWidth / 2, y, { align: 'center' })

    y += 12
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10)
    doc.setTextColor(gray[0], gray[1], gray[2])

    // Add Certificate Number on the left for completion/experience
    if (letterType === 'completion' || letterType === 'experience') {
      const year = student.createdAt ? new Date(student.createdAt).getFullYear() : new Date().getFullYear()
      const certNo = `CERT/${year}/${student.id.slice(-4).padStart(4, '0')}`
      doc.setFont('helvetica', 'bold')
      doc.text(`Certificate No: ${certNo}`, margin, y, { align: 'left' })
      doc.setFont('helvetica', 'normal')
    }

    doc.text(`Date: ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}`, pageWidth - margin, y, { align: 'right' })

    y += 15
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(11)
    doc.setTextColor(0, 0, 0)
    doc.text(`Dear ${student.name},`, margin, y)

    y += 10
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10.5)
    doc.setTextColor(40, 40, 40)

    let content = ''

    const formattedStartDate = startDate
      ? new Date(startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
      : '5 April 2026';

    const formattedEndDate = endDate
      ? new Date(endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
      : '6 May 2026';

    if (letterType === 'offer') {
      const durationText = duration ? ` for a duration of ${duration}` : ''
      content = `We are pleased to offer you an internship opportunity at YCIS Data & Technology Center as a student of the ${student.branch} Department. Your internship will commence on ${formattedStartDate} and conclude on ${formattedEndDate}${durationText}.

During this period, you will gain valuable hands-on experience by working on live projects, engaging with cloud platforms, and developing a strong understanding of core data center operations. This program is designed to help you effectively apply your academic knowledge to real-world infrastructure challenges.

We look forward to welcoming you to our team and are committed to supporting your professional growth and learning throughout the duration of this internship.`
    } else if (letterType === 'completion') {
      const dateRangeText = startDate && endDate ? ` from ${formattedStartDate} to ${formattedEndDate}` : ''
      content = `This is to certify that ${student.name} (${student.email}) has successfully completed the internship program at YCIS Data & Technology Center in the ${student.branch} department${dateRangeText}.

During the internship period, the student contributed to assigned projects, participated in reviews, and adhered to our quality and documentation standards. The exposure to production systems and guided mentoring has equipped the student with practical knowledge of IT operations.

We appreciate the dedication shown during the program and wish ${student.name} the very best for future academic and professional endeavours.`
    } else {
      const yearsText = experienceYears
        ? experienceYears === 1
          ? '1 year'
          : `${experienceYears} years`
        : 'the internship period'

      content = `${student.name} (${student.email}) completed an internship with YCIS Data & Technology Center in the ${student.branch} department.

The internship involved daily interaction with our engineering team, working on live data-center tasks, and learning standard operating procedures for monitoring, troubleshooting, and deployment.

This letter certifies that ${student.name} has ${yearsText} of hands-on experience at YCIS Data & Technology Center. We trust that the skills acquired will support ${student.name}'s transition into industry roles.`
    }

    // Content with proper paragraph justification (don't justify last line)
    const paragraphs = content.split('\n\n')
    let currentY = y

    for (const paragraph of paragraphs) {
      const lines = doc.splitTextToSize(paragraph, contentWidth - 10)

      for (let i = 0; i < lines.length; i++) {
        if (currentY > pageHeight - 60) {
          doc.addPage()
          currentY = margin + 10
        }

        // Only justify if it's not the last line of the paragraph
        if (i === lines.length - 1) {
          doc.text(lines[i], margin + 5, currentY)
        } else {
          doc.text(lines[i], margin + 5, currentY, { maxWidth: contentWidth - 10, align: 'justify' })
        }
        currentY += 6 // line height
      }
      currentY += 4 // paragraph spacing
    }

    y = currentY + 15

    // Ensure we have enough space for signatures
    if (y > pageHeight - 50) {
      doc.addPage()
      y = margin + 10
    }

    y += 20;

    // Add signature on Left side
    doc.setTextColor(0, 0, 0)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'bold')
    doc.setFont('helvetica', 'normal')


    // Add signature on Right side
    doc.setTextColor(0, 0, 0)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'bold')
    doc.text('Founder,', pageWidth - margin - 30, y, { align: 'center' })
    doc.setFont('helvetica', 'normal')
    doc.text('CloudQuantix Technology', pageWidth - margin - 30, y + 5, { align: 'center' })


    // ==================== PREMIUM FOOTER ====================
    // Footer background
    doc.setFillColor(primaryBlue[0], primaryBlue[1], primaryBlue[2])
    doc.rect(0, pageHeight - 22, pageWidth, 22, 'F')

    // Footer content
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'bold')
    doc.text('YCIS Data & Technology Center', pageWidth / 2, pageHeight - 14, { align: 'center' })

    doc.setFontSize(8)
    doc.setFont('helvetica', 'normal')
    doc.text('Satara, Maharashtra - 415001 | Phone: +91 8668428513 | Email: datacenter@ycis.ac.in', pageWidth / 2, pageHeight - 8, { align: 'center' })

    doc.setFontSize(7)
    doc.setTextColor(220, 220, 220)
    const generatedText = `Generated: ${new Date().toLocaleDateString('en-IN')} ${new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`
    doc.text(generatedText, pageWidth / 2, pageHeight - 3, { align: 'center' })

    // ==================== DECORATIVE BORDERS ====================
    // Outer decorative border
    doc.setDrawColor(primaryBlue[0], primaryBlue[1], primaryBlue[2])
    doc.setLineWidth(2.5)
    doc.rect(4, 4, pageWidth - 8, pageHeight - 8, 'D')

    // Convert to buffer
    const pdfOutput = doc.output('arraybuffer')
    return Buffer.from(pdfOutput)
  } catch (error) {
    console.error('Error generating intern letter PDF:', error)
    throw error
  }
}
