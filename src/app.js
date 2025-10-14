// leitor de qr code
const qrcode = require('qrcode-terminal');
const { Client, Buttons, List, MessageMedia, LocalAuth } = require('whatsapp-web.js'); // Mudança Buttons
const client = new Client({
        puppeteer: {
            headless: true,
            args: [ '--no-sandbox', '--disable-gpu', ],
        },
    });
// serviço de leitura do qr code
client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
});
// apos isso ele diz que foi tudo certo
client.on('ready', () => {
    console.log('Tudo certo! WhatsApp conectado.');
});
// E inicializa tudo 
client.initialize();

const delay = ms => new Promise(res => setTimeout(res, ms)); // Função que usamos para criar o delay entre uma ação e outra

// Funil

client.on('message', async msg => {

    if (msg.body.match(/(menu|Menu|dia|tarde|noite|oi|Oi|Olá|olá|ola|Ola)/i) && msg.from.endsWith('@c.us')) {

        const chat = await msg.getChat();

        await delay(2000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(2000); //Delay de 2000 milisegundos mais conhecido como 3 segundos
        const contact = await msg.getContact(); //Pegando o contato
        const name = contact.pushname; //Pegando o nome do contato
        await client.sendMessage(msg.from, 'Olá, ' + name.split(" ")[0] + '! Sou o Produce, assistente virtual do Creative. Como posso ajudá-lo hoje? Por favor, digite uma das opções abaixo:\n\n1 - Como funciona o time\n2 - Como vejo minhas escalas?\n3 - Preciso falar com os lideres\n4 - Como faço parte do time?\n5 - Solicitar demandas\n6 - Cadastrar evento no APP Voluts!'); //Primeira mensagem de texto
        // await delay(2000); //delay de 3 segundos
        // await chat.sendStateTyping(); // Simulando Digitação
        // await delay(5000); //Delay de 5 segundoss     
    }

    if (msg.body !== null && msg.body === '1' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(2000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(2000);
        await client.sendMessage(msg.from, 'Bem-vindos ao Creative!\nAqui, talentos se unem em harmonia para criar experiências de culto inesquecíveis.');


        await delay(2000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(2000);
        await client.sendMessage(msg.from, 'Nosso time abrange: Áudio, Iluminação, Projeção / LED, Backstage, Direção do Evento / Culto, Transmissão Online: Direção de Vídeo, Operação de Câmeras e Switch. Cada detalhe é cuidadosamente orquestrado para elevar nossa adoração e conectar nossa comunidade, seja presencialmente ou online. Junte - se a nós e descubra como a tecnologia pode realçar a beleza da nossa fé.');
    }

    if (msg.body !== null && msg.body === '2' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(2000); //Delay de 2000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(2000);
        const contact = await msg.getContact(); //Pegando o contato
        const name = contact.pushname; //Pegando o nome do contato
        await client.sendMessage(msg.from, name.split(" ")[0] + ', atualmente utilizamos o app Voluts.\n\nGostariamos de mostrar suas escalas diretamente aqui, mas ainda o APP Voluts não tem essa opção!');

        await delay(2000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(2000);
        await client.sendMessage(msg.from, 'Mas vamos fazer o seguinte! Eu vou ficar se olho no APP e quando identificar sua escala, eu te envio! Pode ser!?');
    }

    if (msg.body !== null && msg.body === '3' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(2000); //Delay de 2000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(2000);
        await client.sendMessage(msg.from, 'Os nossos lideres são o Renato e a Thais');

        await delay(2000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(2000);
        await client.sendMessage(msg.from, 'Se precisar entrar em contato com eles, mande uma mensagem no telefone: 11 98783-6402');
    }

    if (msg.body !== null && msg.body === '4' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(2000); //Delay de 2000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(2000);
        await client.sendMessage(msg.from, 'Para ser voluntários do CRTV, precisa finalizar todas as etapas do voluntário: Ter feito integração de Novos Membros > Ser Batizado > Ter feito cursos de Homem ao Máaximo ou Mulher Única > Ter feito o curos de voluntário');

        await delay(2000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(2000);
        await client.sendMessage(msg.from, 'Só assim você pode ser tornar um voluntário na Igreja Além do Véu!');
    }

    if (msg.body !== null && msg.body === '5' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(2000); //Delay de 2000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(2000);
        await client.sendMessage(msg.from, 'Para solicitar que o Creative esteja presente no seu evento ou culto, mande aqui um brefing de como será o evento, data e horário. Importante já ter no evento criado na agenda oficial do seu Campus!');
    }

    if (msg.body !== null && msg.body === '6' && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(2000); //Delay de 2000 milisegundos mais conhecido como 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(2000);
        await client.sendMessage(msg.from, 'Para solicitar a criação de um Evento no APP Voluts, preciso de algumas informações para passar pro time de Direção do Culto/Evento...');

        await delay(2000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(2000);
        await client.sendMessage(msg.from, 'Nome do Culto/Evento: Exemplo Culto Shine \n\n Data do Evento: Exemplo 13/04/2025 \n\n Campus: Santo André \n\n Quais times preciso para o meu evento: Exemplo (Base, Creative, Hub, Kids e Louvor)');

        await delay(2000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(2000);
        await client.sendMessage(msg.from, 'Assim que você essas informações, vou cadastrar no APP Voluts! Qualquer coisa estou aqui pra te servir!');

    }

    if (msg.body.match(/(data|culto|evento)/i) && msg.from.endsWith('@c.us')) {
        const chat = await msg.getChat();

        await delay(2000); //delay de 3 segundos
        await chat.sendStateTyping(); // Simulando Digitação
        await delay(2000);
        await client.sendMessage(msg.from, 'Recebi sua solicitação! Vou cadastrar o seu evento! Embreve estará no APP Voluts!');
    }



});