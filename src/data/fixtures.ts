export default {
  author: "Sam Xie",
  hero: {
    subtitle: "Software Engineer at Cash App.",
    description: ["Engineering large scale software by day.", "Launching boutique products by night."],
    cta: "Browse Products",
  },
  navigation: [
    { name: "Blog", route: "/blog", icon: "fas fa-pen" },
    { name: "Projects", route: "/projects", icon: "fas fa-code" },
    { name: "Other", route: "/other", icon: "fas fa-ellipsis-h" },
  ],
  aboutMe: {
    heading: "About Me",
    text: "Software engineer with a passion for building thoughtful products. By day, I work on large-scale systems at Cash App. By night, I experiment with side projects and write about what I learn.",
    otherLinkText: "Learn more about me",
  },
  blogPosts: {
    featured: [
      {
        title: "Building Scalable Systems",
        date: "2025-12-15",
        summary: "Lessons learned from scaling backend services at Cash App, from handling millions of transactions to designing resilient architectures.",
        tags: ["Engineering", "Backend"],
        url: "/blog/building-scalable-systems"
      },
      {
        title: "Side Projects as a Creative Outlet",
        date: "2025-11-02",
        summary: "Why I build side projects, how they keep me sharp, and what I've learned from shipping products outside of work.",
        tags: ["Personal", "Projects"],
        url: "/blog/side-projects-creative-outlet"
      },
      {
        title: "The Neumorphic Design Trend",
        date: "2025-09-20",
        summary: "A deep dive into neumorphic design, its strengths, weaknesses, and how I built this portfolio site with soft UI principles.",
        tags: ["Design", "Frontend"],
        url: "/blog/neumorphic-design-trend"
      }
    ]
  },
  products: {
    featured: [
      {
        name: "DoubleText",
        medium: "React · GraphQL · Golang",
        summary: "The #1 Texting Analysis App",
        copy: [
          "Learn from millions of your messages, without giving up your data or privacy."
        ],
        links: {
          color: "#363636",
          primary: {
            name: "Discover",
            url: "https://doubletext.me/"
          }
        },
        images: [
          "/doubletext/0.jpg",
          "/doubletext/1.jpg",
          "/doubletext/2.jpg",
          "/doubletext/3.jpg",
        ]
      },
    ],
    minor: [
      {
        name: "Volunteer Portal",
        description: "Find and track volunteer opportunities.",
        link: {
          name: "Github",
          url: "https://github.com/zendesk/volunteer_portal"
        }
      },
      {
        name: "Weightless VR",
        description: "Short survival experience on an abandoned planet.",
        link: {
          name: "Download",
          url: "https://samzx.itch.io/weightless-vr"
        }
      },
      {
        name: "Soft Portfolio",
        description: "Neumorphic personal portfolio website.",
        link: {
          name: "Github",
          url: "https://github.com/samzx/soft-portfolio"
        }
      }
    ]
  },
  logoSection: {
    title: "As hired by",
    logos: [
      {
        src: "/logos/unimelb.svg",
        url: "https://unimelb.edu.au/",
        alt: "Unimelb"
      },
      {
        src: "/logos/zendesk.svg",
        url: "https://www.zendesk.com/",
        alt: "Zendesk"
      },
      {
        src: "/logos/cashapp.svg",
        url: "https://cash.app/",
        alt: "Cash App"
      }
  ]
  },
  footer: {
    tagline: "Sam Zhong Sheng Xie — Melbourne, Australia",
    links: [
      {
        name: "Twitter",
        url: "https://twitter.com/samxstudio",
        fa: "fab fa-twitter"
      },
      {
        name: "Medium",
        url: "https://medium.com/@samxie",
        fa: "fab fa-medium"
      },
      {
        name: "Github",
        url: "https://github.com/samzx",
        fa: "fab fa-github"
      },
      {
        name: "Linkedin",
        url: "https://www.linkedin.com/in/xiesam/",
        fa: "fab fa-linkedin"
      },
      {
        name: "Email",
        url: "mailto:contact@samxie.net",
        fa: "fa fa-envelope"
      },
    ]
  }
}
