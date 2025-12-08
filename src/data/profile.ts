export const profileData = {
  profile: {
    name: "Hitheswar Naidu",
    location: "Madanapalle, Andhra Pradesh",
    phone: "9346434149",
    email: "hitheswar.26@gmail.com",
    linkedin: "www.linkedin.com/in/hitheswar-naidu",
    github: "github.com/HitheswarNaidu",
    role: "Data Analyst / ML Engineer"
  },
  projects: [
    {
      id: 1,
      variant: 'bento' as const,
      name: "Covid-19 Dashboard",
      client: "Personal Project",
      year: "2024",
      category: "Data Visualization",
      tools: ["Tableau", "Data Visualisation"],
      images: [
        "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=2000", // Main
        "https://images.unsplash.com/photo-1576091160550-2187d80a1f44?auto=format&fit=crop&q=80&w=800", // Detail 1
        "https://images.unsplash.com/photo-1583324113626-70df0f4deaab?auto=format&fit=crop&q=80&w=800"  // Detail 2
      ],
      description1: "Designed an interactive COVID-19 dashboard using Tableau. Processed and visualized a dataset containing 650,001 rows and 19 columns to track regional case variations and statistical trends.",
      description2: "Used filters, maps, graphs, and histograms to represent the impact of the pandemic dynamically.",
      link: "View Dashboard"
    },
    {
      id: 2,
      variant: 'split' as const,
      name: "Sales Dashboard",
      client: "Nike Analysis",
      year: "2024",
      category: "Business Intelligence",
      tools: ["Tableau", "Excel", "Data Analysis & Visualisation"],
      images: [
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=2000", // Shoe
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2000"  // Charts
      ],
      description1: "Created an interactive Tableau dashboard to analyse Nike's sales data. Processed 9,360+ transactions to identify key sales trends and insights.",
      description2: "Analysed product/retailer performance, sales channel efficiency (in-store vs online), and seasonal trends to optimize inventory planning.",
      link: "View Analysis"
    },
    {
      id: 3,
      variant: 'gallery' as const,
      name: "Video Game Sales EDA",
      client: "Market Research",
      year: "2024",
      category: "Exploratory Analysis",
      tools: ["Python", "Pandas", "Matplotlib", "Seaborn"],
      images: [
        "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=2000", // Main Console
        "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&q=80&w=800", // Code
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800", // Graphs
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800", // Retro Game
        "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800"  // Matrix Code
      ],
      description1: "Conducted an in-depth exploratory data analysis (EDA) on video game sales data. Imported, cleaned, and analysed the dataset to identify trends in sales across platforms, genres, and regions.",
      description2: "Used Python libraries like Pandas, Matplotlib, and Seaborn to create bar plots and statistical summaries that uncovered key market insights.",
      link: "View Notebook"
    }
  ],
  certificates: [
    {
      name: "R Programming",
      institution: "John Hopkins University (Coursera)",
      date: "May 2024",
      count: "Cert"
    },
    {
      name: "Excel Skills for Data Analytics",
      institution: "Macquarie University (Coursera)",
      date: "Apr 2024",
      count: "Cert"
    },
    {
      name: "Machine Learning & DS",
      institution: "GeeksforGeeks",
      date: "Jul 2024",
      count: "Course"
    }
  ],
  technicalSkills: {
    languages: ["C++", "Java", "Python", "C", "R"],
    technologies: ["HTML", "CSS", "MySQL", "Microsoft Excel", "Tableau"],
    skills: ["Data Manipulation & Analysis", "Data Visualisation", "Data Cleaning & Processing"]
  },
  education: [
    {
      role: "B.Tech in CSE",
      institution: "Lovely Professional University",
      year: "2022-Present"
    },
    {
      role: "12th Grade (Maths)",
      institution: "Sri Siddartha Junior College",
      year: "2020-2022"
    },
    {
      role: "Matriculation",
      institution: "Vijaya Bharathi English Medium High School",
      year: "2019-2020"
    }
  ]
};
