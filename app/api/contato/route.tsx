import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, message } = body

    // Validação básica
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Nome, email e mensagem são obrigatórios" }, { status: 400 })
    }

    // Validação de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Email inválido" }, { status: 400 })
    }

    // Aqui você pode integrar com um serviço de email como:
    // - Resend (recomendado para Next.js)
    // - SendGrid
    // - Nodemailer
    // - AWS SES

    // Exemplo de estrutura do email que será enviado:
    const emailData = {
      to: "sac@kikitech.com.br",
      from: "noreply@kikitech.com.br", // Você precisará configurar um domínio verificado
      subject: `Novo contato de ${name}`,
      html: `
        <h2>Nova mensagem de contato</h2>
        <p><strong>Nome:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        ${phone ? `<p><strong>Telefone:</strong> ${phone}</p>` : ""}
        <p><strong>Mensagem:</strong></p>
        <p>${message.replace(/\n/g, "<br>")}</p>
      `,
    }

    // TODO: Implementar integração com serviço de email
    // Exemplo com Resend:
    // const { data, error } = await resend.emails.send(emailData)
    // if (error) throw error

    console.log("[v0] Contact form submission:", emailData)

    // Por enquanto, apenas retorna sucesso
    // Quando integrar com um serviço de email real, remova este comentário
    return NextResponse.json(
      {
        success: true,
        message: "Mensagem recebida com sucesso! Entraremos em contato em breve.",
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("[v0] Error processing contact form:", error)
    return NextResponse.json({ error: "Erro ao processar sua mensagem. Tente novamente." }, { status: 500 })
  }
}
