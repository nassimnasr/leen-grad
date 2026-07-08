import { NextResponse } from 'next/server';
import { Resend } from 'resend';

interface RSVPData {
  name: string;
  attending: 'yes' | 'no';
  guests: number;
  message: string;
}

export async function POST(request: Request) {
  try {
    const body: RSVPData = await request.json();
    const { name, attending, guests, message } = body;

    // Validate required fields
    if (!name || !attending) {
      return NextResponse.json(
        { error: 'Name and attendance are required' },
        { status: 400 }
      );
    }

    // Get Resend API key from environment
    const resendApiKey = process.env.RESEND_API_KEY;

    if (!resendApiKey) {
      console.error('RESEND_API_KEY is not configured');
      return NextResponse.json(
        { error: 'Email service not configured. Please contact the host.' },
        { status: 500 }
      );
    }

    const resend = new Resend(resendApiKey);

    // Determine the email recipient
    // Change this to your email address
    const recipientEmail = process.env.RSVP_RECIPIENT_EMAIL || 'your-email@example.com';

    const attendingText = attending === 'yes'
      ? `✅ WILL ATTEND (${guests} guest${guests > 1 ? 's' : ''})`
      : '❌ REGRETS';

    const messageText = message
      ? `\n\nMessage:\n${message}`
      : '';

    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body {
              font-family: 'Helvetica Neue', Arial, sans-serif;
              background-color: #0A1A33;
              color: #FFF4F7;
              padding: 40px;
            }
            .container {
              max-width: 600px;
              margin: 0 auto;
              background: #1C2F57;
              padding: 40px;
              border-radius: 8px;
            }
            h1 {
              color: #E7B7C6;
              font-size: 24px;
              margin-bottom: 20px;
            }
            .details {
              background: rgba(10, 26, 51, 0.5);
              padding: 20px;
              border-radius: 4px;
              margin: 20px 0;
            }
            .detail-row {
              margin: 10px 0;
              padding: 8px 0;
              border-bottom: 1px solid rgba(231, 183, 198, 0.2);
            }
            .label {
              color: #6E87A6;
              font-size: 12px;
              text-transform: uppercase;
              letter-spacing: 1px;
            }
            .value {
              color: #FFF4F7;
              font-size: 16px;
              margin-top: 4px;
            }
            .attending-yes {
              color: #4ADE80;
              font-weight: bold;
            }
            .attending-no {
              color: #F87171;
              font-weight: bold;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <h1>🎓 New RSVP Received</h1>

            <div class="details">
              <div class="detail-row">
                <div class="label">Guest Name</div>
                <div class="value">${name}</div>
              </div>

              <div class="detail-row">
                <div class="label">Attendance</div>
                <div class="value attending-${attending}">${attendingText}</div>
              </div>

              ${attending === 'yes' ? `
              <div class="detail-row">
                <div class="label">Number of Guests</div>
                <div class="value">${guests}</div>
              </div>
              ` : ''}

              ${message ? `
              <div class="detail-row">
                <div class="label">Message</div>
                <div class="value">${message}</div>
              </div>
              ` : ''}
            </div>

            <p style="color: #6E87A6; font-size: 12px;">
              Sent from Dr. Leen Zraiqat's Graduation RSVP Site
            </p>
          </div>
        </body>
      </html>
    `;

    // Send the email
    const { data, error } = await resend.emails.send({
      from: 'Leen Graduation RSVP <onboarding@resend.dev>',
      to: [recipientEmail],
      subject: `RSVP: ${name} - ${attending === 'yes' ? 'Attending' : 'Declined'}`,
      html: emailHtml,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json(
        { error: 'Failed to send email' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('RSVP submission error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}