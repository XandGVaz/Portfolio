export type Lang = 'pt' | 'en'
export type Localized<T = string> = Record<Lang, T>

export type Area = 'embedded' | 'backend' | 'iot'

export interface Project {
  id: string
  title: Localized
  context: string | Localized
  short: Localized
  journey?: string
  period: string
  areas: Area[]
  stack: string[]
  summary: Localized
  highlights: Localized<string[]>
  badge?: { icon: 'trophy' | 'target' | 'antenna' | 'growth' | 'speed' | 'lpwan' | 'bridge' | 'sensor'; title: Localized; detail: Localized }
  repo?: string
  site?: string
}

export type JourneyIcon = 'iot' | 'rocket' | 'cart' | 'chip'

export interface Experience {
  slug: string
  role: Localized
  org: Localized
  unit: string
  icon: JourneyIcon
  period: Localized
  points: Localized<string[]>
}

export const profile = {
  name: 'Vitor Alexandre Garcia Vaz',
  location: 'São Carlos, SP — Brasil',
  email: 'vitorgarciavaz@gmail.com',
  github: 'https://github.com/XandGVaz',
  linkedin: 'https://www.linkedin.com/in/vitor-alexandre-garcia-vaz-6757962aa/',
}

export const ui = {
  pt: {
    nav: { about: 'Sobre', projects: 'Projetos', openSource: 'Open Source', experience: 'Jornada', skills: 'Tecnologias', contact: 'Contato' },
    role: 'Engenharia de Computação · USP São Carlos',
    tagline: 'Do Hardware à Nuvem',
    pipelineAlt: 'Animação em estilo terminal: um sensor envia uma leitura de temperatura e umidade por rádio para a nuvem, que a passa por um broker de mensagens, a guarda num banco de dados e a entrega por HTTPS a um computador, que atualiza o painel.',
    headline: ['Desenvolvimento Web, IoT e Sistemas\u00a0Embarcados'],
    summary:
      'Sou apaixonado por **IoT**, **aviônica** e **resolução de problemas**. Gosto de enxergar o sistema inteiro, do sensor no campo ao dado na tela, e de transformar desafios técnicos em soluções que funcionam de verdade.',
    ctaProjects: 'Ver projetos',
    ctaContact: 'Entrar em contato',
    downloadCv: 'Baixar CV',
    cvMenuLabel: 'Escolha a área do currículo',
    cvEnglishOnly: 'disponível em inglês',
    projectsEyebrow: 'Portfólio',
    projectsTitle: ['Projetos', 'em destaque'],
    projectsLead: 'Os projetos que mais aparecem nos meus currículos.',
    filters: { all: 'Todos', embedded: 'Embarcados', backend: 'Back-end & Dados', iot: 'IoT' },
    privateCode: 'Código privado',
    viewCode: 'Ver código',
    viewMonitor: 'Acessar o monitor',
    openSourceEyebrow: 'Comunidade',
    openSourceTitle: ['Contribuições', 'Open Source'],
    openSourceRepo: 'Repositório oficial',
    openSourceStatus: { merged: 'Integrada ao projeto', open: 'Em avaliação' },
    aboutEyebrow: 'Formação & trajetória',
    aboutTitle: ['Sobre', 'Mim'],
    aboutFile: '~/sobre/vitor_vaz.md',
    heroFile: '~/inicio/monitor.sh',
    aboutGroups: 'Grupos de extensão',
    aboutSeeJourney: 'Ver a jornada',
    experienceEyebrow: 'Linha do tempo',
    experienceTitle: ['Jornada', 'Profissional'],
    journeyMore: 'Ver a jornada completa',
    journeyProjectOpen: 'Ver projeto',
    journeyBack: 'Voltar para a jornada',
    journeyStack: 'Tecnologias',
    statSeeCheckpoint: 'ver na linha do tempo',
    statSeeFlight: 'ver no gráfico do voo',
    flightTitle: 'O voo do Atlas',
    flightLead: 'Altitude medida no voo da LASC 2026. Escolha uma fase, ou um dos números acima, para ver o trecho correspondente.',
    flightStagesLabel: 'Fases do voo',
    flightOurs: 'Altitude do Atlas',
    flightRef: 'Altímetro comercial (referência no apogeu)',
    flightSeeAtlas: 'Ver o Atlas na linha do tempo',
    flightEvents: { liftoff: 'Decolagem', burnout: 'Fim da queima', apogee: 'Apogeu', apogeeRef: 'Altímetro comercial', drogue: 'Drogue', main: 'Principal', landing: 'Pouso' },
    flightLocale: 'pt-BR',
    archTitle: 'O caminho de uma leitura',
    archLead: 'Do nó em campo à interface: cada ponto é uma leitura, na cor do seu protocolo. Escolha uma camada, ou clique nela no diagrama, para ver como funciona.',
    archFile: '~/lasdpc/testbed/fluxo-de-dados',
    archPartsLabel: 'Camadas da arquitetura',
    archPlay: 'Reproduzir o fluxo',
    archPause: 'Pausar o fluxo',
    archAlt: 'Diagrama animado da arquitetura do testbed, em camadas: nós mioty, LoRaWAN, NB-IoT/CAT-M e Sigfox enviam leituras aos network servers, que as passam por MQTT à bridge; a bridge as entrega por TCP ao servidor de aplicação, e a interface web as consulta por HTTP. O monitoramento acompanha o servidor de aplicação.',
    archDevices: 'Dispositivos {p}',
    archDevicesShort: 'dispositivos',
    statSeeArch: 'ver na arquitetura',
    flightFile: '~/topus/atlas/voo_lasc2026.log',
    flightPlay: 'Reproduzir o voo',
    flightPause: 'Pausar',
    flightReplay: 'Reproduzir de novo',
    flightSpeed: 'Velocidade da reprodução',
    flightRealTime: 'o tempo real',
    flightSeek: 'Tempo de voo',
    flightAlt: 'ALT',
    flightPad: 'Na rampa',
    flightIgnition: 'Ignição',
    checkpoint: 'Checkpoint',
    photosPrev: 'Fotos anteriores',
    photosNext: 'Próximas fotos',
    photoOpen: 'Ampliar foto',
    journeyPrev: 'Anterior',
    journeyNext: 'Próxima',
    journeyNotFound: 'Esta parte da jornada não existe.',
    closeImage: 'Fechar imagem',
    awardsEyebrow: 'Conquistas',
    awardsTitle: ['Prêmios', 'e Reconhecimentos'],
    awardsLead: 'Clique em um prêmio para ver o artigo ou o projeto por trás dele.',
    awardsNewTab: '(abre em nova aba)',
    skillsEyebrow: 'Stack técnica',
    skillsTitle: ['Tecnologias', 'e Ferramentas'],
    skillsLead: 'Clique numa tecnologia para ver onde eu a usei.',
    skillUsedIn: 'Onde usei',
    skillProjects: 'Projetos',
    skillJourney: 'Jornada',
    skillClear: 'Fechar',
    contactTitle: 'Vamos conversar',
    contactLead: 'Aberto a trabalhos e projetos de computação e engenharia.',
    themeToggle: 'Alternar tema',
    langToggle: 'Switch to English',
    footer: 'Feito com React + TypeScript · hospedado no GitHub Pages',
  },
  en: {
    nav: { about: 'About', projects: 'Projects', openSource: 'Open Source', experience: 'Journey', skills: 'Skills', contact: 'Contact' },
    role: 'Computer Engineering · University of São Paulo',
    tagline: 'From Hardware to the Cloud',
    pipelineAlt: 'Terminal-style animation: a sensor sends a temperature and humidity reading over radio to the cloud, which passes it through a message broker, stores it in a database and delivers it over HTTPS to a computer that updates its dashboard.',
    headline: ['Web Development, IoT and Embedded\u00a0Systems'],
    summary:
      "I'm passionate about **IoT**, **avionics** and **problem solving**. I like to see the whole system, from the sensor in the field to the data on the screen, and to turn technical challenges into solutions that actually work.",
    ctaProjects: 'See projects',
    ctaContact: 'Get in touch',
    downloadCv: 'Download resume',
    cvMenuLabel: 'Choose the resume focus',
    cvEnglishOnly: 'English only',
    projectsEyebrow: 'Portfolio',
    projectsTitle: ['Featured', 'Projects'],
    projectsLead: 'The projects that show up most across my resumes.',
    filters: { all: 'All', embedded: 'Embedded', backend: 'Back-end & Data', iot: 'IoT' },
    privateCode: 'Private code',
    viewCode: 'View code',
    viewMonitor: 'Open the monitor',
    openSourceEyebrow: 'Community',
    openSourceTitle: ['Open Source', 'Contributions'],
    openSourceRepo: 'Official repository',
    openSourceStatus: { merged: 'Part of the project', open: 'Under review' },
    aboutEyebrow: 'Education & background',
    aboutTitle: ['About', 'Me'],
    aboutFile: '~/about/vitor_vaz.md',
    heroFile: '~/home/monitor.sh',
    aboutGroups: 'Student teams',
    aboutSeeJourney: 'See the journey',
    experienceEyebrow: 'Career timeline',
    experienceTitle: ['Professional', 'Journey'],
    journeyMore: 'See the full story',
    journeyProjectOpen: 'See project',
    journeyBack: 'Back to the journey',
    journeyStack: 'Stack',
    statSeeCheckpoint: 'see it on the timeline',
    statSeeFlight: 'see it on the flight chart',
    flightTitle: 'The Atlas flight',
    flightLead: 'Altitude measured during the LASC 2026 flight. Pick a phase, or one of the numbers above, to see that stretch.',
    flightStagesLabel: 'Flight phases',
    flightOurs: 'Atlas altitude',
    flightRef: 'Commercial altimeter (apogee reference)',
    flightSeeAtlas: 'See Atlas on the timeline',
    flightEvents: { liftoff: 'Lift-off', burnout: 'Burnout', apogee: 'Apogee', apogeeRef: 'Commercial altimeter', drogue: 'Drogue', main: 'Main', landing: 'Landing' },
    flightLocale: 'en-US',
    archTitle: 'The path of a reading',
    archLead: 'From the node in the field to the interface: each dot is a reading, in the color of its protocol. Pick a layer, or click it in the diagram, to see how it works.',
    archFile: '~/lasdpc/testbed/data-flow',
    archPartsLabel: 'Architecture layers',
    archPlay: 'Play the flow',
    archPause: 'Pause the flow',
    archAlt: 'Animated layered diagram of the testbed architecture: mioty, LoRaWAN, NB-IoT/CAT-M and Sigfox sensor devices send readings to the network servers, which pass them over MQTT to the bridge; the bridge delivers them over TCP to the application server, and the web interface queries them over HTTP. Monitoring watches the application server.',
    archDevices: '{p} devices',
    archDevicesShort: 'devices',
    statSeeArch: 'see it in the architecture',
    flightFile: '~/topus/atlas/flight_lasc2026.log',
    flightPlay: 'Play the flight',
    flightPause: 'Pause',
    flightReplay: 'Play again',
    flightSpeed: 'Playback speed',
    flightRealTime: 'real time',
    flightSeek: 'Flight time',
    flightAlt: 'ALT',
    flightPad: 'On the pad',
    flightIgnition: 'Ignition',
    checkpoint: 'Checkpoint',
    photosPrev: 'Previous photos',
    photosNext: 'Next photos',
    photoOpen: 'Enlarge photo',
    journeyPrev: 'Previous',
    journeyNext: 'Next',
    journeyNotFound: 'This part of the journey does not exist.',
    closeImage: 'Close image',
    awardsEyebrow: 'Achievements',
    awardsTitle: ['Awards', '& Recognition'],
    awardsLead: 'Click an award to see the paper or the project behind it.',
    awardsNewTab: '(opens in a new tab)',
    skillsEyebrow: 'Tech stack',
    skillsTitle: ['Skills', '& Tools'],
    skillsLead: 'Click a technology to see where I used it.',
    skillUsedIn: 'Where I used',
    skillProjects: 'Projects',
    skillJourney: 'Journey',
    skillClear: 'Close',
    contactTitle: "Let's talk",
    contactLead: 'Open to jobs and projects in computing and engineering.',
    themeToggle: 'Toggle theme',
    langToggle: 'Mudar para português',
    footer: 'Built with React + TypeScript · hosted on GitHub Pages',
  },
} satisfies Record<Lang, unknown>

export type UI = (typeof ui)['pt']

const LPWAN_MONITOR = 'http://andromeda.lasdpc.icmc.usp.br:8052/'

export const projects: Project[] = [
  {
    id: 'iot-platform',
    site: LPWAN_MONITOR,
    badge: {
      icon: 'lpwan',
      title: { pt: 'Monitor em funcionamento', en: 'Monitor up and running' },
      detail: { pt: 'LPWAN Monitor, no ar no servidor do LaSDPC', en: "LPWAN Monitor, live on LaSDPC's server" },
    },
    title: {
      pt: 'Plataforma de Monitoramento IoT na Cafeicultura',
      en: 'IoT Monitoring Platform for Coffee Farming',
    },
    context: 'LaSDPC',
    short: { pt: 'Monitoramento IoT', en: 'IoT Monitoring' },
    journey: 'lasdpc',
    period: '06/2026 – 12/2026',
    areas: ['backend', 'iot'],
    stack: ['Java 21', 'Spring Boot', 'Swagger', 'Kafka', 'PostgreSQL', 'TimescaleDB', 'MQTT', 'JavaScript', 'Docker', 'Docker Compose', 'Prometheus'],
    summary: {
      pt: 'Plataforma que ingere, processa e armazena em tempo real os dados de sensores LoRaWAN no campo.',
      en: 'Platform that ingests, processes and stores LoRaWAN field-sensor data in real time.',
    },
    highlights: {
      pt: [
        'O problema: os sensores no campo enviam leituras o tempo todo, e elas não podem se perder quando o processamento atrasa.',
        'A solução enfileira as leituras no Kafka, grava no TimescaleDB com um serviço em Spring Boot e as entrega por uma API REST com JWT.',
        'Ganho: leituras e comandos aos dispositivos em uma só plataforma, com a operação acompanhada no Prometheus.',
      ],
      en: [
        'The problem: field sensors send readings all the time, and none can be lost when processing falls behind.',
        'The solution queues readings in Kafka, stores them in TimescaleDB through a Spring Boot service and serves them over a REST API with JWT.',
        'Gain: readings and device commands in a single platform, with operations tracked in Prometheus.',
      ],
    },
  },
  {
    id: 'ground-station',
    title: { pt: 'Flex Ground Station', en: 'Flex Ground Station' },
    context: { pt: 'TOPUS Projetos Aeroespaciais', en: 'TOPUS Aerospace Projects' },
    short: { pt: 'Flex Ground Station', en: 'Flex Ground Station' },
    journey: 'topus',
    period: '05/2026 – 09/2026',
    areas: ['embedded'],
    stack: ['ESP32', 'C++', 'FreeRTOS', 'LoRa', 'KiCad', 'I2C/SPI'],
    summary: {
      pt: 'Estação de solo portátil, com PCB e firmware próprios, que recebe a telemetria dos foguetes do grupo.',
      en: "Portable ground station, with its own PCB and firmware, that receives the group's rocket telemetry.",
    },
    highlights: {
      pt: [
        'O problema: acompanhar foguetes em campo exige uma estação portátil que não perca pacotes durante o voo.',
        'A solução reúne ESP32, rádio LoRa, display e bateria em uma PCB própria, com tasks do FreeRTOS que separam a recepção da interface.',
        'Ganho: a telemetria continua chegando mesmo se a interface travar, e o rádio pode ser ajustado em campo, em tempo real.',
      ],
      en: [
        'The problem: following rockets in the field takes a portable station that does not drop packets during the flight.',
        'The solution brings ESP32, LoRa radio, display and battery together on a custom PCB, with FreeRTOS tasks that keep reception apart from the interface.',
        'Gain: telemetry keeps arriving even if the interface stalls, and the radio can be tuned in the field, in real time.',
      ],
    },
    badge: {
      icon: 'antenna',
      title: { pt: '2 km de alcance de telemetria', en: '2 km telemetry range' },
      detail: {
        pt: 'link mantido com o foguete em voo, em tempo real',
        en: 'link held with the rocket in flight, in real time',
      },
    },
  },
  {
    id: 'telemetry-dashboard',
    title: { pt: 'Painel de Telemetria em Tempo Real', en: 'Real-Time Telemetry Dashboard' },
    context: { pt: 'TOPUS Projetos Aeroespaciais', en: 'TOPUS Aerospace Projects' },
    short: { pt: 'Painel de Telemetria', en: 'Telemetry Dashboard' },
    journey: 'topus',
    period: '09/2025 – 08/2026',
    areas: ['backend', 'embedded'],
    stack: ['Python', 'FastAPI', 'WebSocket', 'React', 'TypeScript', 'HTML', 'CSS', 'Docker Compose'],
    summary: {
      pt: 'Interface web que acompanha o voo do foguete ao vivo, alimentada pela estação de solo.',
      en: "Web interface that follows the rocket's flight live, fed by the ground station.",
    },
    highlights: {
      pt: [
        'O problema: os dados do foguete chegam em formato bruto a um único computador, o que dificulta acompanhar o voo.',
        'A solução lê a estação pela serial e transmite os dados por WebSocket a uma interface em React, com gráficos ao vivo e a atitude em 3D.',
        'Ganho: várias pessoas acompanham o voo ao mesmo tempo, e os dados ficam gravados para análise.',
      ],
      en: [
        'The problem: rocket data arrives in raw form at a single computer, which makes the flight hard to follow.',
        'The solution reads the station over serial and streams the data over WebSocket to a React interface, with live charts and 3D attitude.',
        'Gain: several people follow the flight at the same time, and the data is recorded for analysis.',
      ],
    },
    badge: {
      icon: 'trophy',
      title: { pt: '2º lugar — categoria CubeSat', en: '2nd place — CubeSat category' },
      detail: { pt: 'Latin American Space Challenge 2026', en: 'Latin American Space Challenge 2026' },
    },
  },
  {
    id: 'saecomp-store',
    title: { pt: 'Back-End da Loja SAEComp', en: 'SAEComp Store Back-End' },
    context: 'SAEComp — USP',
    short: { pt: 'Back-End da Loja', en: 'Store Back-End' },
    journey: 'saecomp',
    period: '08/2025 – 02/2026',
    areas: ['backend'],
    stack: ['Node.js', 'TypeScript', 'Express', 'PostgreSQL', 'Zod', 'Swagger'],
    summary: {
      pt: 'Back-end da loja on-line da secretaria acadêmica, em produção, com pagamentos PIX.',
      en: "Back-end of the student association's online store, in production, with PIX payments.",
    },
    highlights: {
      pt: [
        'O problema: os pagamentos da secretaria eram conferidos manualmente.',
        'A solução integra o PIX do Mercado Pago a uma API em camadas, com confirmação em tempo real e cancelamento automático dos pedidos não pagos.',
        'Ganho: fim da conferência manual e uma gestão mais simples de estoque, preços e pedidos pela equipe.',
      ],
      en: [
        "The problem: the student association's payments were checked by hand.",
        "The solution connects Mercado Pago's PIX to a layered API, with real-time confirmation and automatic cancellation of unpaid orders.",
        'Gain: no more manual checking, and simpler management of stock, prices and orders for the team.',
      ],
    },
    badge: {
      icon: 'growth',
      title: { pt: '75× no lucro da secretaria', en: "75× growth in the office's profit" },
      detail: {
        pt: 'loja on-line em produção com pagamentos PIX',
        en: 'online store in production with PIX payments',
      },
    },
    repo: 'https://github.com/SAEComp/site-saecomp-back-lojinha',
  },
  {
    id: 'lpwan-firmware',
    title: { pt: 'Firmware LPWAN Multiprotocolo', en: 'Multiprotocol LPWAN Firmware' },
    context: 'LaSDPC',
    short: { pt: 'Firmware LPWAN', en: 'LPWAN Firmware' },
    journey: 'lasdpc',
    period: '01/2026 – 12/2026',
    areas: ['embedded', 'iot'],
    stack: ['ESP32', 'C++', 'FreeRTOS', 'PlatformIO', 'LoRaWAN', 'NB-IoT', 'CAT-M', 'MQTT'],
    summary: {
      pt: 'Firmware dos nós sensores da pesquisa, que enviam as leituras do campo por LoRaWAN, NB-IoT ou CAT-M.',
      en: "Firmware for the research's sensor nodes, which send field readings over LoRaWAN, NB-IoT or CAT-M.",
    },
    highlights: {
      pt: [
        'O problema: comparar protocolos LPWAN exige nós equivalentes, mas cada rede usa rádio, conexão e bibliotecas próprias.',
        'A solução reúne os três em um só projeto, com o protocolo escolhido na configuração e as mesmas tasks do FreeRTOS, sensores e formato binário de mensagens.',
        'Ganho: a mesma base de código para todos os nós, com deep sleep para poupar bateria, consumo de energia medido a cada ciclo e intervalos ajustáveis à distância.',
      ],
      en: [
        'The problem: comparing LPWAN protocols takes equivalent nodes, but each network uses its own radio, connection and libraries.',
        'The solution brings all three into one project, with the protocol chosen in the configuration and the same FreeRTOS tasks, sensors and binary message format.',
        'Gain: the same codebase for every node, with deep sleep to save battery, energy use measured on each cycle and intervals that can be adjusted remotely.',
      ],
    },
    badge: {
      icon: 'sensor',
      title: { pt: '3 protocolos em um só firmware', en: '3 protocols in a single firmware' },
      detail: { pt: 'LoRaWAN, NB-IoT e CAT-M', en: 'LoRaWAN, NB-IoT and CAT-M' },
    },
  },
  {
    id: 'lpwan-bridge',
    site: LPWAN_MONITOR,
    badge: {
      icon: 'bridge',
      title: { pt: 'Bridge no ar', en: 'Bridge up and running' },
      detail: { pt: 'ligando as redes LPWAN ao LPWAN Monitor', en: 'connecting the LPWAN networks to LPWAN Monitor' },
    },
    title: { pt: 'Bridge LPWAN', en: 'LPWAN Bridge' },
    context: 'LaSDPC',
    short: { pt: 'Bridge LPWAN', en: 'LPWAN Bridge' },
    journey: 'lasdpc',
    period: '05/2026 – 12/2026',
    areas: ['backend', 'iot'],
    stack: ['Python', 'MQTT', 'Pydantic', 'Redis', 'Prometheus', 'Docker Compose'],
    summary: {
      pt: 'Serviço que liga as redes LPWAN à aplicação nos dois sentidos, das leituras recebidas aos comandos enviados aos dispositivos.',
      en: 'Service that links the LPWAN networks to the application in both directions, from incoming readings to commands sent to the devices.',
    },
    highlights: {
      pt: [
        'O problema: os dispositivos enviam bytes compactos, e cada rede os identifica e entrega à sua maneira, o que a aplicação não entende.',
        'A solução decodifica os bytes recebidos e codifica os comandos enviados, normaliza os pacotes com Pydantic, mapeia as identidades no Redis e atribui a latência de cada protocolo.',
        'Ganho: diferentes protocolos de comunicação IoT em uma mesma aplicação, além de mensagens menores, em bytes puros, e observabilidade para acompanhar e comparar a latência de cada protocolo.',
      ],
      en: [
        'The problem: devices send compact bytes, and each network identifies and delivers them in its own way, which the application does not understand.',
        'The solution decodes incoming bytes and encodes outgoing commands, normalizes packets with Pydantic, maps identities in Redis and assigns the latency of each protocol.',
        'Gain: different IoT communication protocols in a single application, plus smaller messages, in raw bytes, and observability to track and compare the latency of each protocol.',
      ],
    },
  },
  {
    id: 'atlas',
    title: { pt: 'Computador de Voo — Foguete Atlas 3 km', en: 'Flight Computer — Atlas 3 km Rocket' },
    context: { pt: 'TOPUS Projetos Aeroespaciais', en: 'TOPUS Aerospace Projects' },
    short: { pt: 'Computador de Voo', en: 'Flight Computer' },
    journey: 'topus',
    period: '03/2026 – 10/2026',
    areas: ['embedded'],
    stack: ['ESP32', 'C++', 'FreeRTOS', 'CMake', 'KiCad', 'Kalman', 'Madgwick', 'LoRa', 'GNSS'],
    summary: {
      pt: 'Aviônica do foguete Atlas, lançado na Latin American Space Challenge 2026.',
      en: 'Avionics for the Atlas rocket, launched at the Latin American Space Challenge 2026.',
    },
    highlights: {
      pt: [
        'O problema: uma falha ou um atraso do computador de bordo em pleno voo pode comprometer a abertura dos paraquedas.',
        'A solução divide as tarefas entre os dois núcleos do ESP32 com FreeRTOS, estima o voo com filtros de Kalman e Madgwick e salva o estado em EEPROM.',
        'Ganho: o sistema retoma a fase do voo após um reboot, e o apogeu calculado a bordo ficou a 2,0 m do medido pelo altímetro comercial.',
      ],
      en: [
        'The problem: a failure or delay in the onboard computer mid-flight can compromise parachute deployment.',
        'The solution splits the work across both ESP32 cores with FreeRTOS, estimates the flight with Kalman and Madgwick filters and saves its state to EEPROM.',
        'Gain: the system resumes the flight phase after a reboot, and the apogee computed on board was within 2.0 m of the commercial altimeter.',
      ],
    },
    badge: {
      icon: 'target',
      title: { pt: '99,89% de exatidão no apogeu', en: '99.89% apogee accuracy' },
      detail: {
        pt: 'vs. altímetro certificado — voo de 3 km na LASC 2026',
        en: 'vs. certified altimeter — 3 km flight at LASC 2026',
      },
    },
  },
  {
    id: 'parallel-stats',
    title: { pt: 'Pipeline Estatístico Paralelo', en: 'Parallel Statistics Pipeline' },
    context: 'ICMC-USP',
    short: { pt: 'Pipeline Paralelo', en: 'Parallel Pipeline' },
    period: '03/2026 – 04/2026',
    areas: ['backend'],
    stack: ['C', 'OpenMP', 'Linux', 'CMake'],
    summary: {
      pt: 'Agregação estatística em 4 níveis (aluno, cidade, região, país) sobre 3 bilhões de notas.',
      en: '4-level statistics aggregation (student, city, region, country) over three billion grades.',
    },
    highlights: {
      pt: [
        'O problema: calcular estatísticas de 3 bilhões de notas em sequência é lento e deixa núcleos do processador ociosos.',
        'A solução combina reduções SIMD nos laços e omp task nas agregações independentes, com a paralelização ajustada a cada etapa.',
        'Ganho: processamento 2,9× mais rápido que o sequencial, sem gastar threads em laços pequenos demais para compensar.',
      ],
      en: [
        'The problem: computing statistics over three billion grades sequentially is slow and leaves processor cores idle.',
        'The solution combines SIMD reductions in the loops with omp task for independent aggregations, tuning parallelization at each stage.',
        'Gain: processing 2.9× faster than sequential, without spending threads on loops too small to pay off.',
      ],
    },
    badge: {
      icon: 'speed',
      title: { pt: '2,9× de speedup sobre o sequencial', en: '2.9× speedup over sequential' },
      detail: {
        pt: '3 bilhões de notas processadas com OpenMP',
        en: 'three billion grades processed with OpenMP',
      },
    },
  },
]

// "MM/AAAA – MM/AAAA" vira "AAAAMM" do fim + "AAAAMM" do início
const periodKey = (p: Project) =>
  p.period
    .split(' – ')
    .reverse()
    .map((d) => d.split('/').reverse().join(''))
    .join('')

export const projectsByDate = [...projects].sort((a, b) => periodKey(b).localeCompare(periodKey(a)))

export const experience: Experience[] = [
  {
    role: { pt: 'Iniciação Científica', en: 'Undergraduate Research' },
    slug: 'lasdpc',
    org: { pt: 'LaSDPC', en: 'LaSDPC' },
    unit: 'ICMC-USP',
    icon: 'iot',
    period: { pt: '04/2025 – Atual', en: '04/2025 – Present' },
    points: {
      pt: [
        'Firmware único em C++/FreeRTOS para nós LoRaWAN, NB-IoT e CAT-M, com economia de bateria e medição de energia',
        'Bridge em Python que leva os diferentes protocolos à mesma aplicação, normaliza as mensagens e atribui a latência de cada um',
        'LPWAN Monitor, em Spring Boot, Kafka e React, que armazena as leituras em tempo real e compara sinal, latência e energia',
      ],
      en: [
        'Single C++/FreeRTOS firmware for LoRaWAN, NB-IoT and CAT-M nodes, with battery saving and energy measurement',
        'Python bridge that brings the different protocols into the same application, normalizes messages and assigns the latency of each one',
        'LPWAN Monitor, built with Spring Boot, Kafka and React, which stores readings in real time and compares signal, latency and energy',
      ],
    },
  },
  {
    role: { pt: 'Coordenador de Aviônica', en: 'Avionics Coordinator' },
    slug: 'topus',
    org: { pt: 'TOPUS Projetos Aeroespaciais', en: 'TOPUS Aerospace Projects' },
    unit: 'EESC-USP',
    icon: 'rocket',
    period: { pt: '05/2025 – 09/2026', en: '05/2025 – 09/2026' },
    points: {
      pt: [
        'Firmware em C++/FreeRTOS usado em 5 lançamentos de foguetes: sensores, máquina de estados de voo e sistemas críticos',
        'Padronizei a comunicação por rádio e a persistência de dados em bibliotecas C++ reutilizáveis',
      ],
      en: [
        'C++/FreeRTOS firmware used in 5 rocket launches: sensors, flight state machine and critical systems',
        'Standardized radio communication and data persistence into reusable C++ libraries',
      ],
    },
  },
  {
    role: { pt: 'Gerente de Projeto', en: 'Project Manager' },
    slug: 'saecomp',
    org: { pt: 'SAEComp', en: 'SAEComp' },
    unit: 'USP',
    icon: 'cart',
    period: { pt: '05/2025 – 03/2026', en: '05/2025 – 03/2026' },
    points: {
      pt: [
        'Levantei requisitos, modelei o banco PostgreSQL e coordenei a equipe da loja on-line em Node.js/TypeScript',
        'Integrei PIX com confirmação automática, eliminando a conferência manual; a loja aumentou o lucro em 75 vezes',
      ],
      en: [
        'Gathered requirements, modeled the PostgreSQL database and led the Node.js/TypeScript online store team',
        'Integrated PIX with automatic confirmation, removing manual reconciliation; the store grew profit 75-fold',
      ],
    },
  },
  {
    role: { pt: 'Diretor do Departamento de Embarcados', en: 'Embedded Systems Department Director' },
    slug: 'zenith',
    org: { pt: 'Zenith Aerospace', en: 'Zenith Aerospace' },
    unit: 'EESC-USP',
    icon: 'chip',
    period: { pt: '03/2024 – 06/2025', en: '03/2024 – 06/2025' },
    points: {
      pt: [
        'Capacitei novos membros e geri o subsistema de embarcados',
        'Camada de abstração reutilizável em C para STM32, Arduino e ESP32, eliminando drivers duplicados',
      ],
      en: [
        'Trained new members and managed the embedded subsystem',
        'Reusable C abstraction layer across STM32, Arduino and ESP32, removing duplicated drivers',
      ],
    },
  },
]

export const about = {
  title: {
    pt: 'Engenheiro de Computação em Formação',
    en: 'Computer Engineer in Training',
  },
  paragraphs: {
    pt: [
      'Moro em São Carlos (SP) e curso Engenharia de Computação na USP, um curso compartilhado entre a Escola de Engenharia de São Carlos (EESC) e o Instituto de Ciências Matemáticas e de Computação (ICMC). Desde 2024 participo de grupos de extensão: dirigi o departamento de embarcados da Zenith Aerospace, coordenei a aviônica da TOPUS e gerenciei o projeto da loja on-line da SAEComp.',
      'Na iniciação científica no LaSDPC, trabalho com redes LPWAN aplicadas à cafeicultura, do firmware e da PCB do nó sensor ao testbed de campo e à plataforma de dados que recebe as leituras. Também sou coautor de um artigo premiado com Best Paper no IEEE SmartIoT 2026.',
      'No dia a dia, uso agentes de IA como parte do meu processo de engenharia. Trabalho em um ADE (Agentic Development Environment), onde coordeno vários agentes em paralelo, e uso skills para padronizar tarefas como revisão de código. Na orquestração, divido o problema em partes bem delimitadas, escolho o modelo adequado para cada uma e acompanho o custo. As decisões técnicas, a revisão e a integração continuam comigo.',
    ],
    en: [
      "I live in São Carlos, Brazil, and study Computer Engineering at the University of São Paulo, a program shared between the São Carlos School of Engineering (EESC) and the Institute of Mathematical and Computer Sciences (ICMC). Since 2024 I've been part of student engineering teams: I directed Zenith Aerospace's embedded department, coordinated TOPUS's avionics and managed SAEComp's online store project.",
      "In my undergraduate research at LaSDPC, I work on LPWAN networks for coffee farming, from the sensor node's firmware and PCB to the field testbed and the data platform that receives its readings. I'm also a co-author of a paper that won the Best Paper Award at IEEE SmartIoT 2026.",
      'Day to day, I use AI agents as part of my engineering process. I work in an ADE (Agentic Development Environment), where I coordinate several agents in parallel, and I use skills to standardize tasks such as code review. When orchestrating, I split the problem into well-bounded parts, choose the right model for each one and keep track of the cost. Technical decisions, review and integration stay with me.',
    ],
  } satisfies Localized<string[]>,
  minis: [
    {
      icon: 'rocket',
      label: { pt: 'Aviônica', en: 'Avionics' },
      detail: {
        pt: 'Coordenei a aviônica do Atlas, foguete de 3 km lançado na LASC 2026: computador de voo em pilha de PCBs próprias, FreeRTOS nos dois núcleos do ESP32, filtros de Kalman e Madgwick e 99,89% de exatidão no apogeu.',
        en: 'I coordinated the avionics of Atlas, a 3 km rocket launched at LASC 2026: a flight computer on a stack of custom PCBs, FreeRTOS on both ESP32 cores, Kalman and Madgwick filters and 99.89% apogee accuracy.',
      },
    },
    {
      icon: 'firmware',
      label: { pt: 'Firmware', en: 'Firmware' },
      detail: {
        pt: 'Firmware em C/C++ com FreeRTOS para ESP32 e STM32: computadores de voo, estações de solo, nós LoRaWAN de baixo consumo e bibliotecas de LoRa, EEPROM e filtro de Kalman usadas por toda a TOPUS.',
        en: 'C/C++ firmware with FreeRTOS for ESP32 and STM32: flight computers, ground stations, low-power LoRaWAN nodes, and LoRa, EEPROM and Kalman filter libraries used across TOPUS.',
      },
    },
    {
      icon: 'chip',
      label: { pt: 'Hardware & PCBs', en: 'Hardware & PCBs' },
      detail: {
        pt: 'Projeto de PCBs no KiCad: a pilha modular do computador de voo do Atlas, a estação de solo portátil e o nó sensor LoRaWAN da pesquisa, numa caixa à prova de intempéries.',
        en: "PCB design in KiCad: the Atlas flight computer's modular stack, the portable ground station and the research's LoRaWAN sensor node, in a weatherproof enclosure.",
      },
    },
    {
      icon: 'web',
      label: { pt: 'Web', en: 'Web' },
      detail: {
        pt: 'APIs e interfaces web: o back-end da loja SAEComp em Node.js/TypeScript com PIX, a plataforma IoT em Spring Boot e o painel de telemetria em React e FastAPI.',
        en: "APIs and web interfaces: the SAEComp store's Node.js/TypeScript back end with PIX, the Spring Boot IoT platform and the React and FastAPI telemetry dashboard.",
      },
    },
    {
      icon: 'iot',
      label: { pt: 'Pesquisador de IoT', en: 'IoT Researcher' },
      detail: {
        pt: 'Iniciação científica com bolsa FAPESP no LaSDPC (ICMC-USP), comparando protocolos LPWAN para a cafeicultura de precisão. Coautor de um artigo premiado com Best Paper no IEEE SmartIoT 2026.',
        en: 'FAPESP-funded undergraduate research at LaSDPC (ICMC-USP), comparing LPWAN protocols for precision coffee farming. Co-author of a paper that won the Best Paper Award at IEEE SmartIoT 2026.',
      },
    },
    {
      icon: 'sparkles',
      label: { pt: 'Open Source', en: 'Open Source' },
      detail: {
        pt: 'Contribuo com o Alethe, projeto aberto de agentes de IA para programação: ampliei os agentes compatíveis com a skill de orquestração e tive melhorias de terminal, interface e integração com o OpenCode aceitas no ADE.',
        en: 'I contribute to Alethe, an open project for AI coding agents: I expanded the agents supported by its orchestration skill and had terminal, interface and OpenCode integration improvements accepted into the ADE.',
      },
    },
  ] as {
    icon: 'rocket' | 'firmware' | 'chip' | 'web' | 'sparkles' | 'iot'
    label: Localized
    detail: Localized
  }[],
  background: [
    {
      period: { pt: '2023 – 2027', en: '2023 – 2027' },
      place: 'São Carlos, SP',
      title: { pt: 'Universidade de São Paulo (USP)', en: 'University of São Paulo (USP)' },
      subtitle: { pt: 'Bacharelado em Engenharia de Computação', en: "Bachelor's in Computer Engineering" },
      note: { pt: 'EESC e ICMC · conclusão prevista para 2027', en: 'EESC and ICMC · expected graduation in 2027' },
      groups: ['zenith', 'topus', 'saecomp'],
    },
    {
      period: { pt: '2025 – atual', en: '2025 – present' },
      place: 'ICMC-USP',
      title: { pt: 'LaSDPC', en: 'LaSDPC' },
      subtitle: { pt: 'Iniciação Científica', en: 'Undergraduate Research' },
      note: { pt: 'Redes LPWAN e IoT aplicadas à cafeicultura', en: 'LPWAN networks and IoT for coffee farming' },
      href: '#/journey/lasdpc',
    },
  ] as {
    period: Localized
    place: string
    title: Localized
    subtitle: Localized
    note: Localized
    href?: string
    groups?: string[]
  }[],
}

export interface Award {
  icon: 'paper' | 'satellite'
  title: Localized
  event: string
  year: string
  detail: Localized
  href: string
  external?: boolean
  cta: Localized
}

const PAPER_TITLE = 'From Deployment to Operation: A Reproducible IoT Testbed for Smart-Building HVAC with OTA and Observability'

export const awards: Award[] = [
  {
    icon: 'paper',
    title: { pt: 'Best Paper Award', en: 'Best Paper Award' },
    event: 'IEEE SmartIoT 2026',
    year: '2026',
    detail: {
      pt: `Coautor de “${PAPER_TITLE}”, sobre um testbed IoT reprodutível e observável, da implantação à operação.`,
      en: `Co-author of “${PAPER_TITLE}”, on a reproducible, observable IoT testbed, from deployment to operation.`,
    },
    href: 'https://ieeexplore.ieee.org/document/11677784',
    external: true,
    cta: { pt: 'Ler o artigo no IEEE Xplore', en: 'Read the paper on IEEE Xplore' },
  },
  {
    icon: 'satellite',
    title: { pt: '2º lugar na categoria CubeSat', en: '2nd place, CubeSat category' },
    event: 'Latin American Space Challenge',
    year: '2026',
    detail: {
      pt: 'Com o Atena, CubeSat 2U da TOPUS que voou a bordo do foguete Atlas. Co-desenvolvi o firmware e projetei a telemetria LoRa bidirecional.',
      en: "With Atena, TOPUS's 2U CubeSat that flew aboard the Atlas rocket. I co-developed its firmware and designed its two-way LoRa telemetry.",
    },
    href: '#/journey/topus/atena',
    cta: { pt: 'Ver na jornada da TOPUS', en: 'See it in the TOPUS journey' },
  },
]

export type SkillIcon = 'code' | 'iot' | 'data' | 'front' | 'tools' | 'ai'

export type Skill = string | Localized
export const skillKey = (s: Skill) => (typeof s === 'string' ? s : s.en)
export const skillName = (s: Skill, lang: Lang) => (typeof s === 'string' ? s : s[lang])

const ai = {
  orchestration: { pt: 'Orquestração de agentes', en: 'Agent orchestration' },
  skills: 'Agent Skills',
  multiAgent: { pt: 'Multiagentes', en: 'Multi-agent' },
  mcp: 'MCP',
  cost: { pt: 'Controle de custo de LLMs', en: 'LLM cost control' },
} satisfies Record<string, Skill>

export const skills: { icon: SkillIcon; group: Localized; items: Skill[] }[] = [
  { icon: 'code', group: { pt: 'Linguagens', en: 'Languages' }, items: ['C', 'C++', 'Python', 'TypeScript', 'JavaScript', 'Java', 'SQL'] },
  {
    icon: 'iot',
    group: { pt: 'Embarcados & IoT', en: 'Embedded & IoT' },
    items: ['ESP32', 'STM32', 'Raspberry Pi', 'FreeRTOS', 'PlatformIO', 'KiCad', 'LoRa / LoRaWAN', 'MQTT', 'OpenMP'],
  },
  {
    icon: 'data',
    group: { pt: 'Back-end & Dados', en: 'Back-end & Data' },
    items: ['Node.js', 'Express', 'Spring Boot', 'FastAPI', 'PostgreSQL', 'TimescaleDB', 'Redis', 'Apache Kafka'],
  },
  { icon: 'front', group: { pt: 'Front-end', en: 'Front-end' }, items: ['React', 'HTML', 'CSS'] },
  {
    icon: 'tools',
    group: { pt: 'DevOps & Ferramentas', en: 'DevOps & Tools' },
    items: ['Docker', 'Docker Compose', 'Prometheus', 'Git', 'Linux', 'CMake', 'Swagger'],
  },
  { icon: 'ai', group: { pt: 'IA & Agentes', en: 'AI & Agents' }, items: Object.values(ai) },
]

export interface Resume {
  id: string
  label: Localized
  files: { pt?: string; en: string }
}

export const resumes: Resume[] = [
  {
    id: 'development',
    label: { pt: 'Desenvolvimento', en: 'Software Development' },
    files: { pt: 'cv/vitor-vaz-cv-desenvolvimento.pdf', en: 'cv/vitor-vaz-resume-development.pdf' },
  },
  {
    id: 'systems',
    label: { pt: 'Engenharia de Sistemas', en: 'Systems Engineering' },
    files: { pt: 'cv/vitor-vaz-cv-engenharia-de-sistemas.pdf', en: 'cv/vitor-vaz-resume-systems-engineer.pdf' },
  },
  {
    id: 'embedded',
    label: { pt: 'Sistemas Embarcados', en: 'Embedded Systems' },
    files: { pt: 'cv/vitor-vaz-cv-embarcados.pdf', en: 'cv/vitor-vaz-resume-embedded.pdf' },
  },
]

export interface Contribution {
  pr: number
  status: 'merged' | 'open'
  title: Localized
  points: Localized<string[]>
}

export interface OpenSourceRepo {
  name: string
  label: string
  url: string
  icon: 'agents' | 'desktop'
  title: Localized
  year: string
  stack: string[]
  ai: Skill[]
  summary: Localized
  contributions: Contribution[]
}

export const openSource: OpenSourceRepo[] = [
  {
    name: 'alethe-orchestrate-skill',
    label: 'Alethe Orchestrate · Skill',
    url: 'https://github.com/Kc1t/alethe-orchestrate-skill',
    icon: 'agents',
    title: { pt: 'Skill de orquestração de agentes', en: 'Agent orchestration skill' },
    year: '2026',
    stack: ['Python'],
    ai: [ai.orchestration, ai.skills, ai.multiAgent, ai.cost],
    summary: {
      pt: 'Skill que ensina um agente de IA a liderar outros: ele divide a tarefa, entrega cada parte ao modelo mais adequado e relata o resultado e o custo. Nela, ampliei os agentes compatíveis, reforcei os limites de segurança e trabalhei na estimativa de gastos.',
      en: 'Skill that teaches an AI agent to lead others: it splits the task, hands each part to the best-suited model and reports the result and the cost. I expanded the supported agents, tightened the safety limits and worked on spend estimates.',
    },
    contributions: [
      {
        pr: 21,
        status: 'merged',
        title: {
          pt: 'Suporte a novos agentes, como OpenCode e Copilot',
          en: 'Support for new agents, such as OpenCode and Copilot',
        },
        points: {
          pt: [
            'Identifiquei a limitação: só alguns agentes funcionavam bem, e conectar outros exigia configuração manual a cada uso.',
            'A solução integra OpenCode e Copilot de forma nativa e permite conectar outros agentes com uma configuração reutilizável.',
            'Ganho: mais liberdade para escolher o agente e o modelo de cada tarefa, com limites de segurança também para os novos agentes.',
          ],
          en: [
            'I identified the limitation: only some agents worked well, and connecting others took manual setup on every use.',
            'The solution supports OpenCode and Copilot natively and lets other agents be connected with a reusable setup.',
            'Gain: more freedom to choose the agent and model for each task, with safety limits for the new agents too.',
          ],
        },
      },
      {
        pr: 21,
        status: 'merged',
        title: {
          pt: 'Worktrees para agentes sem isolamento nativo',
          en: 'Worktrees for agents without native isolation',
        },
        points: {
          pt: [
            'Identifiquei o risco: agentes sem isolamento próprio podiam alterar arquivos fora da cópia de trabalho reservada a eles.',
            'A solução estende o uso de worktrees a esses agentes, inclui os submódulos na cópia e compara o projeto original antes e depois da execução.',
            'Ganho: vários agentes trabalham em paralelo no mesmo projeto, e qualquer alteração fora do lugar é sinalizada.',
          ],
          en: [
            'I identified the risk: agents without isolation of their own could change files outside the working copy set aside for them.',
            'The solution extends worktrees to these agents, includes submodules in the copy and compares the original project before and after each run.',
            'Gain: several agents work in parallel on the same project, and any change made outside the right place is flagged.',
          ],
        },
      },
      {
        pr: 21,
        status: 'merged',
        title: {
          pt: 'Modo somente leitura para agentes que não o oferecem',
          en: 'Read-only mode for agents that do not offer one',
        },
        points: {
          pt: [
            'Identifiquei a limitação: alguns agentes não têm um modo somente leitura confiável e podiam editar arquivos durante uma simples análise.',
            'A solução executa essas tarefas em um worktree descartável e verifica, ao final, se algo foi alterado.',
            'Ganho: mais agentes podem analisar e revisar código sem colocar o projeto original em risco.',
          ],
          en: [
            'I identified the limitation: some agents have no reliable read-only mode and could edit files during a simple analysis.',
            'The solution runs these tasks in a disposable worktree and checks at the end whether anything was changed.',
            'Gain: more agents can analyze and review code without putting the original project at risk.',
          ],
        },
      },
      {
        pr: 24,
        status: 'open',
        title: {
          pt: 'Estimativa de custo nos relatórios de execução',
          en: 'Cost estimates in run reports',
        },
        points: {
          pt: [
            'Identifiquei a lacuna: o relatório mostrava custo zero para agentes que não informam o próprio gasto.',
            'A solução estima esse valor pelos preços oficiais e inclui o gasto do agente que coordena os demais.',
            'Ganho: uma visão mais completa do custo de cada execução, com estimativas sempre separadas dos valores informados.',
          ],
          en: [
            'I identified the gap: the report showed zero cost for agents that do not report their own spend.',
            'The solution estimates that amount from official prices and includes the spend of the agent coordinating the others.',
            'Gain: a fuller view of what each run costs, with estimates always kept apart from reported amounts.',
          ],
        },
      },
    ],
  },
  {
    name: 'alethe-agents',
    label: 'Alethe Agents · ADE',
    url: 'https://github.com/Kc1t/alethe-agents',
    icon: 'desktop',
    title: { pt: 'Ambiente de desenvolvimento com agentes', en: 'Agentic development environment' },
    year: '2026',
    stack: ['TypeScript', 'React', 'Rust'],
    ai: [ai.orchestration, ai.mcp, ai.skills, ai.multiAgent],
    summary: {
      pt: 'ADE (Agentic Development Environment) para desktop, onde Claude Code, Codex, Copilot e terminais trabalham lado a lado na mesma janela. Aqui meu foco é a experiência de uso e a integração com o OpenCode: terminal mais ágil no Linux, melhor aproveitamento de telas grandes, limites de uso do OpenCode Go e editor visual de playbooks.',
      en: 'Desktop ADE (Agentic Development Environment) where Claude Code, Codex, Copilot and terminals work side by side in one window. Here I focus on the user experience and the OpenCode integration: a more responsive terminal on Linux, better use of large screens, OpenCode Go usage limits and the visual playbook editor.',
    },
    contributions: [
      {
        pr: 407,
        status: 'merged',
        title: {
          pt: 'Correção do atraso de digitação no terminal do Linux',
          en: 'Fix for typing lag in the Linux terminal',
        },
        points: {
          pt: [
            'Encontrei a origem da lentidão: no Linux, desenhar o terminal exigia trabalho extra do computador a cada tecla.',
            'A solução usa no Linux um modo de exibição mais leve, sem alterar o funcionamento no Windows.',
            'Ganho: nos meus testes no Ubuntu, o texto voltou a aparecer na hora, tanto no terminal quanto nos agentes.',
          ],
          en: [
            'I found the source of the slowdown: on Linux, drawing the terminal took extra work from the computer on every keystroke.',
            'The solution uses a lighter display mode on Linux, with no change to how it works on Windows.',
            'Gain: in my tests on Ubuntu, text went back to appearing instantly, in both the terminal and the agents.',
          ],
        },
      },
      {
        pr: 396,
        status: 'merged',
        title: {
          pt: 'Janela de preferências maximizável',
          en: 'Preferences window that can be maximized',
        },
        points: {
          pt: [
            'Identifiquei o incômodo: a janela tinha tamanho fixo e deixava o editor de playbooks apertado em telas grandes.',
            'A solução permite maximizar a janela, que já abre ampliada no editor de playbooks.',
            'Ganho: mais espaço para trabalhar em telas grandes, com o tamanho escolhido lembrado na próxima abertura.',
          ],
          en: [
            'I identified the friction: the window had a fixed size and left the playbook editor cramped on large screens.',
            'The solution lets the window be maximized, and it opens large on the playbook editor.',
            'Gain: more room to work on large screens, with the chosen size remembered the next time it opens.',
          ],
        },
      },
      {
        pr: 427,
        status: 'merged',
        title: {
          pt: 'Limites de uso do OpenCode Go no painel',
          en: 'OpenCode Go usage limits on the dashboard',
        },
        points: {
          pt: [
            'Identifiquei a lacuna: o aplicativo mostrava o consumo de outros agentes, mas não o do OpenCode Go.',
            'A solução lê os limites que o próprio OpenCode expõe localmente, sem gastar tokens, e os exibe nas janelas de 5 horas, semana e mês.',
            'Ganho: o uso do OpenCode Go fica visível ao lado dos demais, com instruções claras quando falta login ou assinatura.',
          ],
          en: [
            'I identified the gap: the app showed usage for other agents, but not for OpenCode Go.',
            'The solution reads the limits OpenCode exposes locally, at no token cost, and shows them over 5-hour, weekly and monthly windows.',
            'Gain: OpenCode Go usage sits next to the other providers, with clear steps when sign-in or a subscription is missing.',
          ],
        },
      },
      {
        pr: 428,
        status: 'merged',
        title: {
          pt: 'Integração do OpenCode 2.x com o ADE',
          en: 'OpenCode 2.x integration with the ADE',
        },
        points: {
          pt: [
            'Encontrei a origem da falha: no OpenCode 2.x, o plugin de integração não carregava e, mesmo carregado, não conseguia se comunicar com o Alethe.',
            'A solução adapta o plugin ao novo formato do OpenCode e entrega a ele o endereço e o token de acesso em cada terminal.',
            'Ganho: o Alethe volta a saber quando o OpenCode está trabalhando ou ocioso, sem afetar a sessão se o aplicativo estiver fechado.',
          ],
          en: [
            'I found the source of the failure: in OpenCode 2.x, the integration plugin did not load and, even when loaded, could not reach Alethe.',
            "The solution adapts the plugin to OpenCode's new format and passes it the endpoint and access token in every terminal.",
            'Gain: Alethe once again knows when OpenCode is working or idle, without breaking the session if the app is closed.',
          ],
        },
      },
      {
        pr: 395,
        status: 'open',
        title: {
          pt: 'Editor visual de playbooks em dia com a skill',
          en: 'Visual playbook editor in step with the skill',
        },
        points: {
          pt: [
            'Encontrei a origem da perda de dados: o editor não reconhecia opções mais novas da skill e as apagava ao salvar.',
            'A solução atualiza a skill incluída no aplicativo e faz o editor preservar todas as configurações.',
            'Ganho: playbooks editados visualmente sem perder ajustes, já com OpenCode e Copilot entre as opções.',
          ],
          en: [
            'I found the source of the data loss: the editor did not recognize newer skill options and erased them on save.',
            'The solution updates the skill bundled with the app and makes the editor preserve every setting.',
            'Gain: playbooks can be edited visually without losing settings, with OpenCode and Copilot among the options.',
          ],
        },
      },
    ],
  },
]
