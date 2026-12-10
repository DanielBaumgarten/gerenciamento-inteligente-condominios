import { Resend } from "resend";

export class EmailService {
  async enviarComunicado(
    titulo: string,
    mensagem: string,
    destinatarios: string[]
  ) {
    const apiKey = process.env.RESEND_API_KEY;
    const remetente = process.env.RESEND_FROM_EMAIL;

    if (!apiKey || !remetente) {
      throw new Error("Resend não configurado");
    }

    if (destinatarios.length === 0) {
      return {
        enviados: 0,
        erros: 0,
      };
    }

    const resend = new Resend(apiKey);

    let enviados = 0;
    let erros = 0;

    for (const email of destinatarios) {
      const { error } = await resend.emails.send({
        from: remetente,
        to: [email],
        subject: titulo,
        text: mensagem,
      });

      if (error) {
        console.error(
          `Falha ao enviar comunicado: ${error.name}`
        );
        erros++;
      } else {
        enviados++;
      }
    }

    return {
      enviados,
      erros,
    };
  }
}