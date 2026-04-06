export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const { name, email, message } = payload ?? {};

    if (!name || !email || !message) {
      return Response.json(
        { message: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    return Response.json(
      {
        message: "Contact request received.",
        data: {
          name,
          email,
          message,
          receivedAt: new Date().toISOString(),
        },
      },
      { status: 200 }
    );
  } catch {
    return Response.json({ message: "Invalid request payload." }, { status: 400 });
  }
}
