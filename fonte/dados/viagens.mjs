export const instagram = 'https://www.instagram.com/sena_turturismo/';
export const whatsapp = 'https://wa.me/5581995254232';
export const alternate = 'https://wa.me/5581997996007';
export const consultants = 'https://beacons.ai/senaturturismo';
export const cc3 = 'https://creativecommons.org/licenses/by-sa/3.0/';
export const trips = [
  {
    id: 'posse-presidencial-brasilia', title: 'Posse presidencial em Brasília', place: 'Brasília, DF',
    date: 'Saída em 3 de janeiro de 2027', shortDate: '3 jan', month: '2027-01',
    type: 'Nacional', transport: 'Rodoviário',
    photo: 'destinos/brasilia.jpg', alt: 'Palácio do Congresso Nacional em Brasília',
    credit: ['Leonardo Sá / Agência Senado, via Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Imagens_de_Bras%C3%ADlia_-_Pal%C3%A1cio_do_Congresso_Nacional_(54578742790).jpg', 'https://creativecommons.org/licenses/by/2.0/', 'CC BY 2.0'],
    price: 2200,
    plan: 'A excursão sai em 3 de janeiro de 2027. A programação anunciada pela Sena Tur é acompanhar a posse presidencial de Luiz Inácio Lula da Silva em 5 de janeiro, em Brasília. A hospedagem tem opções de quarto duplo, triplo ou quádruplo.',
    included: ['Transporte em ônibus LD ou DD leito', 'Uma hospedagem com café da manhã', 'Camisa e boné personalizados', 'Coordenador da Sena Tur', 'Filmmaker para registrar a viagem'],
    payment: [
      ['À vista', 'R$ 2.200,00'],
      ['Boleto', 'R$ 2.400,00 no anúncio', 'Confirme a disponibilidade e os vencimentos com a equipe'],
      ['Cartão de crédito', 'Até 12×', 'Consulte as condições'],
    ],
  },
  {
    id: 'rota-das-8-cachoeiras', title: 'Rota das 8 Cachoeiras', place: 'São Benedito do Sul, PE',
    date: '28 de fevereiro de 2027', shortDate: '28 fev', month: '2027-02',
    type: 'Passeio bate-volta', transport: 'Rodoviário', duration: '1 dia',
    photo: 'destinos/cachoeira.jpg', alt: 'Cachoeira cercada de mata em São Benedito do Sul',
    credit: ['Diario de Pernambuco', 'https://www.diariodepernambuco.com.br/noticia/turismo/2019/12/turismo-rural-na-mata-sul.html'],
    post: 'Dgqkt7avCo4', price: 240,
    plan: 'Um domingo de caminhada pela Mata Sul, com trechos de trilha de nível moderado. A equipe da Sena Tur e um guia local acompanham o grupo.',
    boarding: ['Água Preta', 'Palmares', 'Ribeirão', 'Catende', 'Jaqueira'],
    included: ['Transporte', 'Entrada nas trilhas', 'Camisa da trilha', 'Kit lanche no embarque', 'Guia local e equipe da Sena Tur'],
    payment: [['À vista', 'R$ 240,00'], ['Cartão', '3 × R$ 94,00', 'Total de R$ 282,00'], ['Boleto', '2 × R$ 147,50', 'Total de R$ 295,00']],
  },
  {
    id: 'monte-verde', title: 'Inverno em Monte Verde', place: 'Monte Verde, MG',
    date: '30 de junho a 4 de julho de 2027', shortDate: '30 jun a 4 jul', month: '2027-06',
    type: 'Nacional', transport: 'Aéreo', duration: '4 diárias',
    photo: 'destinos/monte-verde.jpg', alt: 'Avenida principal de Monte Verde',
    credit: ['Msadp06, via Visite o Brasil', 'https://www.visiteobrasil.com.br/sudeste/minas-gerais/circuito-serras-verdes/fotos/camanducaia', cc3],
    post: 'Dge_5hzBM7e',
    plan: 'Quatro diárias na Serra da Mantiqueira, com city tour em Monte Verde. A equipe informa as opções de acomodação dupla ou tripla e o aeroporto de embarque.',
    included: ['Aéreo de ida e volta', '4 diárias com café da manhã', 'Traslado', 'City tour', 'Seguro viagem'],
  },
  {
    id: 'expedicao-amazone-se', title: 'Expedição Amazone-se', place: 'Manaus e Presidente Figueiredo, AM',
    date: '29 de julho a 2 de agosto de 2027', shortDate: '29 jul a 2 ago', month: '2027-07',
    type: 'Nacional', transport: 'Aéreo', duration: '5 dias',
    photo: 'destinos/amazonia.jpg', alt: 'Encontro do Rio Negro com o Solimões',
    credit: ['LecomteB, via Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Amazone_Manaus.jpg', cc3],
    post: 'Dge_tmoB9OL', price: 4099.99, until: '2026-12-10', promotionText: 'à vista ou no cartão',
    plan: 'Cinco dias entre Manaus e Presidente Figueiredo. O roteiro anunciado passa pelo Encontro das Águas e inclui passeios para conhecer as paisagens e a cultura da região.',
    included: ['Aéreo', 'Hospedagem', 'Traslados', 'Passeios do roteiro'],
  },
  {
    id: 'bariloche', title: 'Bariloche', place: 'Patagônia, Argentina',
    date: 'Agosto de 2027', shortDate: 'Agosto', month: '2027-08',
    type: 'Internacional', transport: 'Aéreo', duration: '5 dias',
    photo: 'destinos/bariloche.jpg', alt: 'Lago e montanhas na região de Bariloche',
    credit: ['bullit, via Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Lago_Nahuel_Huapi,_Bariloche_-_panoramio.jpg', 'https://creativecommons.org/licenses/by/3.0/'],
    post: 'DgfA4wEByW_', price: 5200, until: '2026-12-10',
    plan: 'Cinco dias em Bariloche com hospedagem, café da manhã e acompanhamento da Sena Tur. Consulte as datas exatas, o aeroporto de embarque e o roteiro com a equipe.',
    included: ['Passagem aérea de ida e volta', 'Taxas de embarque', 'Hospedagem', 'Café da manhã', 'Guia acompanhante da Sena Tur', 'Assistência 24 horas durante a viagem', 'Kit Sena Tur'],
  },
  {
    id: 'colombia', title: 'Três cidades na Colômbia', place: 'Bogotá, Medellín e Cartagena',
    date: '22 a 29 de novembro de 2027', shortDate: '22 a 29 nov', month: '2027-11',
    type: 'Internacional', transport: 'Aéreo', duration: '8 dias',
    photo: 'destinos/colombia.jpg', alt: 'Rua do centro histórico de Cartagena',
    credit: ['CONOCER, via Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:Cartagena_Old_City.JPG'],
    post: 'DgfADHIgTcH',
    plan: 'Do centro histórico de Bogotá ao Metrocable de Medellín e às ruas coloridas de Cartagena. O aéreo sai de Recife e o pacote inclui os voos entre as cidades.',
    boarding: ['Recife'],
    included: ['Aéreo saindo de Recife', 'Voos internos', 'Hospedagem com café da manhã', 'Traslados', 'Guia local', 'Seguro viagem'],
  },
];

export const videos = [
  { id: 'DgpnnTAhLOG', title: 'Pelas trilhas do Vale do Catimbau', kind: 'Trilhas e paisagens', cover: 'destinos/catimbau.jpg', size: [960, 717], alt: 'Paredões de arenito e vegetação do Vale do Catimbau', position: 'center 45%' },
  { id: 'DgpjrQ0paAa', title: 'O que a turma achou da viagem', kind: 'Depoimentos', cover: 'destinos/grupo-catimbau.jpg', size: [1080, 1440], alt: 'Grupo da Sena Tur reunido em uma gruta de arenito no Vale do Catimbau', position: 'center 38%' },
];

export const questions = [
  ['Como faço para pedir uma reserva?', 'Escolha uma viagem e envie o pedido pelo WhatsApp. A equipe confirma a disponibilidade, o preço e o pagamento diretamente com você.'],
  ['Posso escolher onde embarcar?', 'Nas saídas com mais de um embarque, a ficha mostra as cidades divulgadas. Combine o ponto exato e o horário com a equipe.'],
  ['Café da manhã e hospedagem estão inclusos?', 'Os itens variam conforme o pacote. Veja a lista de inclusões na ficha da viagem antes de reservar.'],
  ['A Sena Tur também monta roteiros personalizados?', 'Sim. Fale com uma consultora para combinar destino, datas e o tipo de viagem que você quer fazer.'],
];
