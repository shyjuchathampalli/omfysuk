import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const { name, email, inquiry, message } = body

    const data = await resend.emails.send({
      from: "OMFYS <onboarding@resend.dev>", // change later to your domain
      to: ["hello@omfys.co.uk"], // where YOU receive
      subject: `New Contact Form Submission`,
      headers: {
    "Reply-To": email,
  },


      html: `
        <h2>New Inquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Inquiry:</strong> ${inquiry}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    })

    return Response.json({ success: true })
  } catch (error) {
    return Response.json({ error: "Failed to send email" }, { status: 500 })
  }
}