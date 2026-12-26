// Privacy policy text. Pages are only published once COMPANY.legalName is set in content.js.
import { COMPANY, EMAIL } from './content.js'

const contactLine = (tradingAs) => [`${COMPANY.legalName}, ${tradingAs} WebITLabs`, COMPANY.address, COMPANY.nif && `NIF ${COMPANY.nif}`, EMAIL].filter(Boolean).join(', ')

export const privacy = {
  en: {
    title: 'Privacy policy | WebITLabs',
    description: 'How WebITLabs handles the personal data you send through our website.',
    heading: 'Privacy policy',
    back: 'Back to the website',
    sections: [
      ['Who we are', `This website is run by ${contactLine('trading as')}. We are responsible for the personal data described here.`],
      ['What we collect', 'When you use the contact form, we receive your name, email address, the service you are interested in and your message. You choose what to send us. Our form provider may also record your IP address, browser type, the time of sending and the page you sent it from.'],
      ['Why we use it', 'We use these details only to answer your enquiry and, if you ask for one, to prepare a proposal. The legal basis is taking steps at your request before a contract, or our legitimate interest in answering messages.'],
      ['Who processes it', 'The form is delivered to our inbox by Web3Forms, and the website is hosted by Render. These providers may process data outside the European Economic Area. We do not sell your data.'],
      ['How long we keep it', 'We keep enquiries for as long as needed to deal with them, and for up to 12 months after our last contact, unless we start working together or the law requires longer.'],
      ['Your rights', `You can ask to see, correct, delete, restrict or receive a copy of your data, or object to its use, by writing to ${EMAIL}. You can also complain to the Portuguese data protection authority, CNPD (www.cnpd.pt).`],
    ],
  },
  pt: {
    title: 'Política de privacidade | WebITLabs',
    description: 'Como a WebITLabs trata os dados pessoais que nos envia através do website.',
    heading: 'Política de privacidade',
    back: 'Voltar ao website',
    sections: [
      ['Quem somos', `Este website é gerido por ${contactLine('que opera como')}. Somos responsáveis pelo tratamento dos dados pessoais aqui descritos.`],
      ['Que dados recolhemos', 'Quando utiliza o formulário de contacto, recebemos o seu nome, email, o serviço em que tem interesse e a sua mensagem. É o utilizador que decide o que nos envia. O nosso fornecedor do formulário pode também registar o seu endereço IP, o tipo de navegador, a hora de envio e a página de onde enviou a mensagem.'],
      ['Para que os usamos', 'Usamos estes dados apenas para responder ao seu pedido e, se o solicitar, preparar uma proposta. O fundamento legal são as diligências pré-contratuais a seu pedido ou o nosso interesse legítimo em responder às mensagens.'],
      ['Quem os trata', 'O formulário é entregue no nosso email através da Web3Forms e o website está alojado na Render. Estes fornecedores podem tratar dados fora do Espaço Económico Europeu. Não vendemos os seus dados.'],
      ['Durante quanto tempo', 'Guardamos os pedidos durante o tempo necessário para os tratar e até 12 meses após o último contacto, salvo se começarmos a trabalhar juntos ou se a lei exigir um prazo superior.'],
      ['Os seus direitos', `Pode pedir o acesso, a correção, o apagamento, a limitação ou a portabilidade dos seus dados, ou opor-se ao seu tratamento, escrevendo para ${EMAIL}. Pode também apresentar reclamação à CNPD (www.cnpd.pt).`],
    ],
  },
}
