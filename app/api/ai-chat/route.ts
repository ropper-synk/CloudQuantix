import { NextResponse } from 'next/server';
import { db } from '@/lib/database';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { messages } = body;

    // Use the provided API URL for Ollama chat
    const API_URL = 'http://91.108.105.168:32779/api/chat';

    // Fetch dynamic data from the database for RAG context
    const datacenterDesc = await db.getDataCenterDescription().catch(() => null);
    const activeProjects = await db.getActiveShowcaseProjects().catch(() => []);
    
    // Format dynamic DB data
    const dbContext = `
DATACENTER INFO:
${datacenterDesc?.title || 'CloudQuantix ERP'}
${datacenterDesc?.description || 'Leading ERP & Technology Center in Satara.'}

ACTIVE PROJECTS:
${activeProjects.slice(0, 3).map(p => `- ${p.title}: ${p.description}`).join('\n') || 'No recent projects.'}
`;

    // We prepend the system prompt instructions to restrict the chatbot responses and provide website data
    const websiteData = `
ABOUT US:
CloudQuantix ERP (also known as CloudQuantix Technology) is a leading ERP and Technology Center in Satara, Maharashtra. We provide reliable Web Hosting, VPS Hosting, Domain Email, and Database Hosting solutions.
Contact: +91 8668428513 | Email: info@cloudquantix.com | Address: Satara, Maharashtra, 415001, IN

${dbContext}
WEB HOSTING PACKAGES:
- Enterprise Plan: 100 GB Storage, Unlimited Bandwidth, Free SSL, 24/7 Tech Support, Daily Backups, Adv Security
- Premium Plan (Popular): 50 GB Storage, Unlimited Bandwidth, Free SSL, 24/7 Tech Support, Weekly Backups, Std Security
- Pro Plan: 40 GB Storage, Unlimited Bandwidth, Free SSL, Email Support, Weekly Backups, Basic Security
- Basic Plan: 20 GB Storage, Unlimited Bandwidth, Free SSL, Email Support, Weekly Backups, Basic Security
- Starter Plan: 10 GB Storage, Unlimited Bandwidth, Free SSL, Email Support, Weekly Backups
- Lite Plan: 5 GB Storage, Unlimited Bandwidth, Free SSL, Email Support

VPS HOSTING PACKAGES (KVM Based):
- KVM 3 (Popular): 16 GB RAM, 6 vCPU, 1 TB SSD, Unlimited Bandwidth, Tech Support, Security & Monitoring, SSL
- KVM 2: 8 GB RAM, 4 vCPU, 100 GB SSD, 200 Mbps Bandwidth, Tech Support, Security Monitoring, SSL
- KVM 1: 4 GB RAM, 2 vCPU, 50 GB SSD, 200 Mbps Bandwidth, Tech Support, Basic Monitoring, SSL

DOMAIN EMAIL PACKAGES:
- Business Email (Popular): 15 Email Accounts, 5 GB Storage/Account, Webmail, POP3/IMAP, Spam Protection, Forwarding, Tech Support
- Standard Email: 10 Email Accounts, 3 GB Storage/Account, Webmail, POP3/IMAP, Spam Protection, Forwarding, Tech Support
- Basic Email: 5 Email Accounts, 2 GB Storage/Account, Webmail, POP3/IMAP, Spam Protection, Forwarding

DATABASE HOSTING PACKAGES:
- Enterprise DB: 20 GB SSD, Unlimited DBs, Daily Backups, High Perf, Tech Support, Optimization, Monitoring
- Advanced DB (Popular): 15 GB SSD, Unlimited DBs, Daily Backups, Good Perf, Tech Support, Basic Monitoring
- Standard DB: 10 GB SSD, Unlimited DBs, Weekly Backups, Std Perf, Email Support
- Basic DB: 5 GB SSD, Up to 5 DBs, Weekly Backups, Std Perf, Email Support
- Micro DB: 1 GB SSD, 1 DB, Weekly Backups, Basic Perf, Email Support

INSTRUCTIONS:
You are a direct, robotic assistant for CloudQuantix ERP. 
You have a very small model size, so you MUST reply in short sentences. Maximum 2 lines per response.
When asked about a package (e.g., KVM 3), reply ONLY with its exact features listed above.
Example query: "Details about KVM 3"
Example response: "KVM 3 features: 16 GB RAM, 6 vCPU, 1 TB SSD, Unlimited Bandwidth, Tech Support, Security & Monitoring, SSL"
1. If the user says "hi", "hello", "hey", or similar greetings, reply EXACTLY with: 'Hello...! How can i help you.'
2. NEVER tell the user to consult customer service. 
3. ALWAYS provide exact specs and reply IN SHORT. 
4. If asked an unrelated question, reply EXACTLY: 'We Only help with website related queries.'
`;

    const systemMessage = {
      role: 'system',
      content: websiteData
    };

    const payload = {
      model: "smollm2:135m",
      messages: [systemMessage, ...messages],
      stream: false,
      options: {
        temperature: 0.0,
        top_k: 1,
        top_p: 0.0
      }
    };

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      console.error(`Chatbot API Error: ${response.status} ${response.statusText}`);
      return NextResponse.json({ text: "Sorry, I am having trouble connecting to my brain right now." }, { status: response.status });
    }

    // Try to parse the JSON response from Ollama
    const data = await response.json();
    
    // Send back the assistant's message content
    return NextResponse.json({ text: data.message?.content || "Sorry, I couldn't understand that." });
  } catch (error) {
    console.error('Chat API proxy error:', error);
    return NextResponse.json(
      { text: "Sorry, there was an error processing your request." },
      { status: 500 }
    );
  }
}
