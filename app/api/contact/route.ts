import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  const {
    firstName,
    lastName,
    company,
    email,
    subject,
    message,
  } = await request.json();

  try {
    const data = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: "tramthibichngo@gmail.com",
      replyTo: email,
      subject: subject,
      html: `
        <h2 classname="text-pink-200">New Portfolio Contact</h2>

        <p><strong>First Name:</strong> ${firstName}</p>
        <p><strong>Last Name:</strong> ${lastName}</p>
        <p><strong>Company:</strong> ${company}</p>
        <p><strong>Email:</strong> ${email}</p>

        <hr>

        <p>${message}</p>
      `,
    });

    console.log("RESEND RESPONSE:", data);

    return Response.json({
      success: true,
      data,
    });

  } catch (error) {
    console.error("EMAIL ERROR:", error);

    return Response.json(
      {
        success: false,
        error,
      },
      {
        status: 500,
      }
    );
  }
}