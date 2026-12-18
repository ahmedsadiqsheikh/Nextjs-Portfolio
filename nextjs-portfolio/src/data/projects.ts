export type Project = {
  id: number;
  title: string;
  tag: string;
  description: string;
  live?: string;
  github: string;
  img: string;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "PETBOT E-Commerce Store",
    tag: "HTML5 · CSS3 · Bootstrap · JavaScript",
    description:
      "A responsive PET packaging store concept with product pages, search, cart, wishlist, checkout and an admin dashboard. The content is sample data.",
    live: "https://ahmedsadiqsheikh.github.io/Petbot/",
    github: "https://github.com/ahmedsadiqsheikh/Petbot",
    img: "https://raw.githubusercontent.com/ahmedsadiqsheikh/Petbot/main/screenshots/home.png",
  },
  {
    id: 2,
    title: "Healthcare Appointment System",
    tag: "PHP · MySQL · HTML · CSS · JavaScript",
    description:
      "A healthcare website with patient registration, doctor search, appointment booking and separate patient, doctor and admin areas.",
    github: "https://github.com/ahmedsadiqsheikh/Health-Care",
    img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    title: "Jenny Cosmetics & Jewellery Store",
    tag: "PHP · MySQL · HTML · CSS · JavaScript",
    description:
      "An online store for cosmetics and jewellery with product categories, product details, a shopping cart and an admin panel.",
    github: "https://github.com/ahmedsadiqsheikh/jenny-Store",
    img: "https://raw.githubusercontent.com/ahmedsadiqsheikh/jenny-Store/main/jenny_store/assets/Screenshot%202026-01-30%20205329.png",
  },
  {
    id: 4,
    title: "PC Centre Website",
    tag: "HTML · CSS · JavaScript",
    description:
      "A PC and technology website with responsive pages, product information and shopping-cart functionality.",
    github: "https://github.com/ahmedsadiqsheikh/Pc-Center-",
    img: "https://raw.githubusercontent.com/ahmedsadiqsheikh/Pc-Center-/main/images/Capture.PNG",
  },
  {
    id: 5,
    title: "Galleria Paintings Website",
    tag: "HTML · CSS · JavaScript · Bootstrap",
    description:
      "A painting and coatings website with product categories, gallery, about and contact pages.",
    github: "https://github.com/ahmedsadiqsheikh/1st_eproject",
    img: "https://raw.githubusercontent.com/ahmedsadiqsheikh/1st_eproject/main/1semester-eproject/images/Pearl%20Sheen.png",
  },
  {
    id: 6,
    title: "Alfa Gym & Fitness Website",
    tag: "React · TypeScript · Tailwind CSS",
    description:
      "A fitness website with home, shop, diet, about and contact pages, built with React and TypeScript.",
    github: "https://github.com/ahmedsadiqsheikh/alfa-gym",
    img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 7,
    title: "Tic-Tac-Toe Game",
    tag: "HTML · CSS · JavaScript",
    description:
      "A simple browser game where two players take turns to play Tic-Tac-Toe.",
    github: "https://github.com/ahmedsadiqsheikh/Tic-Tac-Toe-game",
    img: "https://raw.githubusercontent.com/ahmedsadiqsheikh/Tic-Tac-Toe-game/main/tictactoe.webp",
  },
];
