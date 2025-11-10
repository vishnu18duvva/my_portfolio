// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logo's
import vianeraLogo from './assets/company_logo/vianera.png';
import codeWorldLogo from './assets/company_logo/code_world1.png';
import codSoftLogo from './assets/company_logo/codsoft1.png'

// Education Section Logo's
import bmitLogo from './assets/education_logo/bmit.jpg';
import narayanaLogo from './assets/education_logo/narayana.jpg';
import vcemsLogo from './assets/education_logo/vcems.jpg';

// Project Section Logo's
import KiranaKingLogo from './assets/work_logo/KiranaKing.jpg';
import VyaparSetuLogo from './assets/work_logo/VyaparSetu.jpg';
import ElitestateLogo from './assets/work_logo/EliteStates.jpg';



export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'SASS', logo: sassLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'GSAP', logo: gsapLogo },
      { name: 'Material UI', logo: materialuiLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: vianeraLogo,
      role: "Software Developer",
      company: "Vianera",
      date: "Oct 2025 - Present",
      desc: "Developing dynamic and scalable web applications using the MERN stack, handling both frontend and backend development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "TypeScript",
        "Node JS",
        "Tailwind CSS",
        "MongoDb",
        "Redux",
        "Next Js",
      ],
    },
    {
      id: 1,
      img: codeWorldLogo,
      role: "Python Programming",
      company: "CodSoft",
      date: "Aug 2025 - Sep 2025",
      desc: "Contributed to innovative projects as a Fullstack Engineer, leading both frontend and backend development using technologies such as HTML, CSS, JavaScript, PHP, SQL, Bootstrap, and ReactJS. Worked closely with the team to deliver responsive, high-performance web applications and improve user experience through seamless integration of various technologies.",
      skills: [
        "Basic Python",
      ],
    },
    {
      id: 2,
      img: codSoftLogo,
      role: "MERN Stack Developer",
      company: "Code World Infotech Pvt Ltd",
      date: "Jan 2025 - April 2025",
      desc: "Worked as a Frontend Developer Intern, designing and implementing scalable UI components and responsive websites using HTML, CSS, JavaScript, Bootstrap, and Material UI. Collaborated with the design team to translate wireframes and prototypes from Figma into interactive, user-friendly web pages.",
      skills: [
        "HTML",
        "CSS",
        "Javascript",
        "React JS",
        "Node JS",
        "Express JS",
        "MongoDB",
        "Git",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: bmitLogo,
      school: "BMIT College, Solapur",
      date: "July 2021 - June 2025",
      grade: "8.24 CGPA",
      desc: "I have completed my Bachelor's degree (B.Tech) in Computer Science and Engineering from BMIT College, Solapur. During my time at BMIT, I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, and Software Engineering. I actively participated in various workshops and technical events, which enhanced my skills and knowledge. My experience at BMIT has been instrumental in shaping my technical abilities and professional growth.",
      degree: "Bachelor of Technology- B.Tech",
    },
    
    {
      id: 1,
      img: narayanaLogo,
      school: "Narayana Junior College, Hyderabad",
      date: "July 2019 - April 2021",
      grade: "83.8%",
      desc: "I completed my class 12 education from Narayana Junior College, Hyderabad under the SSC board, where I studied Physics, Chemistry, and Mathematics (PCM).",
      degree: "SSC(XII) - PCM ",
    },
    {
      id: 2,
      img: vcemsLogo,
      school: "VCEMS High School, Solapur",
      date: "Apr 2018 - June 2019",
      grade: "64%",
      desc: "I completed my class 10 education from Valentine Circle English Medium School, Solapur under the SSC board, where I studied Science with Computer.",
      degree: "SSC(X), Science with Computer ",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Elite-estates",
      description:
        "Built a responsive Real Estate Property Listing UI using React.js with dynamic property cards, filtering options, and modern design principles to provide a smooth browsing experience for use.",
      image: ElitestateLogo,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
      github: "https://github.com/codingmastr/GitHub-Profile-Search-App-Using-React-JS",
      webapp: "https://eliteestates18.netlify.app",
    },
    {
      id: 1,
      title: "KiranaKing ",
      description:
        "Smart Grocery is a full-stack MERN application that simplifies online grocery shopping with a seamless and user-friendly interface. The app allows users to browse grocery items, add them to their cart, place secure orders, and manage profiles — all in real time. It’s designed with scalability, performance, and a modern UI/UX focus in mind.",
      image: KiranaKingLogo,
      tags: ["React JS", "Node.js", "MongoDB", "Express", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/vishnu18duvva/KiranaKing",
      webapp: "https://kirana-kinggg.vercel.app",
    },
    {
      id: 2,
      title: "Vyapar Setu - SmartShop",
      description:
        "SmartShop AI is a modern multi-vendor e-commerce platform built with Next.js, enabling multiple sellers to register their stores, manage products, and reach customers through a single marketplace. What makes the platform unique is its AI-powered product management system — it automatically generates product titles, descriptions, and tags based on minimal vendor input, saving time and improving listing quality.",
      image: VyaparSetuLogo,
      tags: ["Next.js", "Tailwind CSS","React JS", "API", "HTML", "CSS", "JavaScript", "OPENAI","PostgreSQL"],
      github: "https://github.com/vishnu18duvva/VyaparSetu",
      webapp: "https://vyapar-setu-five.vercel.app",
    },
  ];  