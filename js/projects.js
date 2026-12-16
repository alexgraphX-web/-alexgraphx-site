/* =========================================================
   TES PROJETS
   ---------------------------------------------------------
   Pour ajouter un projet :
   1. Mets son image dans le dossier images/work/
      (nom en minuscules, sans espace ni accent, ex. mon-projet.jpg)
   2. Copie un bloc { ... } ci-dessous, colle-le dans la liste
      et remplis les infos.
   3. featured: true  -> le projet apparaît aussi sur la page d'accueil
                         (les 4 premiers "featured" sont affichés).
   C'est tout : la carte se crée toute seule.

   Page détaillée d'un projet :
   - Mets ses images dans images/projects/<slug>/
   - Ajoute un bloc  details: { ... }  au projet (copie celui
     d'IceRoll Corner comme modèle).
   - La carte du projet mène alors vers project.html?p=<slug>.
     Sans "details", la carte reste simplement sur la page Work.
   ========================================================= */

window.PROJECTS = [
  {
    slug: "let-me-love-you",
    title: "Let Me Love You!",
    type: "Novel cover & book layout",
    image: "images/work/let-me-love-you.jpg",
    alt: "Hardcover novel Let Me Love You! with an illustrated cover, on a wooden shelf",
    featured: true,

    /* ----- Page projet (project.html?p=let-me-love-you) ----- */
    details: {
      subtitle: "Novel illustration & book layout",
      description: "Cover, interior illustrations, 500-page layout and ePub for Let Me Love You!, a self-published novel by M. S. Martin.",

      intro: {
        image: "images/projects/let-me-love-you/cover.webp",
        alt: "Illustrated cover of Let Me Love You!: a hand holding a camera reflecting a girl",
        text: [
          "<em>Let Me Love You!</em> is the debut novel of <strong>M. S. Martin</strong>, an independent author, and the first volume of a <strong>duology</strong>. Self-published through Amazon KDP in <strong>paperback and ebook</strong>, it is a <strong>psychological romance and Young Adult</strong> novel.",
          "The story explores powerful themes: <strong>rebuilding yourself after bullying</strong>, resilience, self-confidence and mental health."
        ]
      },

      mission: {
        image: "images/projects/let-me-love-you/mission.webp",
        text: [
          "I was entrusted with the <strong>complete creation of this novel's print and digital editions</strong>: from the illustrations to the interior layout, all the way to files ready for publication on Amazon KDP.",
          "The goal was to turn a manuscript into a <strong>real, professional book</strong>, one that readers would want to pick up, and that would stay <strong>comfortable to read</strong> across 500 pages."
        ]
      },

      blocks: [
        {
          image: "images/projects/let-me-love-you/chapter-header.webp",
          alt: "Open book showing an illustrated chapter header for Chapter 14",
          title: "What I Did",
          text: [
            "I created <strong>all the illustrations</strong> for the book: the cover, designed to catch the eye in a bookshop or as a small thumbnail on Amazon, as well as the <strong>interior illustrations</strong>, with chapter headers, scene-break ornaments and an illustrated title page that give the novel its own visual identity.",
            "For the interior, I laid out all <strong>500 pages</strong> in InDesign, with a focus on <strong>typographic comfort and consistency</strong>: clear chapter openings, a balanced text block, carefully placed footnotes and a table of contents.",
            "I then adapted the book into an <strong>ePub version</strong>, rebuilding the structure so that the chapters, notes and navigation work smoothly on any e-reader. I worked closely with the author at every step, from the first drafts to the <strong>final print-ready files</strong>."
          ]
        },
        {
          images: [
            { image: "images/projects/let-me-love-you/title-page.webp", alt: "Illustrated title page of Let Me Love You!, with the copyright page opposite" },
            { image: "images/projects/let-me-love-you/half-title.webp", alt: "Half-title page of Let Me Love You!" }
          ]
        },
        {
          image: "images/projects/let-me-love-you/book-standing.webp",
          alt: "Let Me Love You! standing on a sunlit wooden shelf next to a wooden hand model"
        }
      ]
    }
  },
  {
    slug: "bois-merveilles",
    title: "Bois & Merveilles",
    type: "Product catalogue",
    image: "images/work/bois-merveilles.jpg",
    alt: "Cover of the Bois & Merveilles wooden toy catalogue",
    featured: true,

    /* ----- Page projet (project.html?p=bois-merveilles) ----- */
    details: {
      subtitle: "Product catalogue",
      description: "Product catalogue for Bois & Merveilles, a French shop of eco-responsible wooden toys, designed during my graphic design training and recently updated.",

      intro: {
        image: "images/projects/bois-merveilles/logo.webp",
        alt: "Bois & Merveilles logo with leaves over a baby play gym",
        text: [
          "Bois & Merveilles is a toy shop based in France, specialising in <strong>eco-responsible wooden toys</strong>. The brand focuses on <strong>sustainability and French craftsmanship</strong>, offering a range of toys for newborns and toddlers, from rattles to puzzles, all made from sustainably sourced wood by local artisans.",
          "Their approach is built around a simple idea: creating <strong>quality toys that respect both children’s development and the environment</strong>, while supporting local craftsmanship and responsible forestry."
        ]
      },

      mission: {
        image: "images/projects/bois-merveilles/mission.webp",
        text: [
          "This project was completed during my graphic design training. I created the <strong>complete product catalogue</strong> for Bois & Merveilles, from layout and typography to the overall visual direction.",
          "The goal was to translate the brand’s values (<strong>sustainability, craftsmanship, warmth</strong>) into a <strong>cohesive visual language</strong>, from cover to product pages."
        ]
      },

      blocks: [
        {
          image: "images/projects/bois-merveilles/catalogue-cover.webp",
          alt: "Bois & Merveilles catalogue cover with a sleeping baby and knitted wooden-ring rattles",
          title: "What I Did",
          text: [
            "This catalogue started as a project during my graphic design training: designing a <strong>product catalogue</strong> for Bois & Merveilles, a brand of wooden games and toys for young children. I recently came back to it to <strong>update and refine it</strong> with everything I've learned since.",
            "I wanted the catalogue to feel as <strong>soft and reassuring</strong> as the toys themselves. The cover uses a warm, muted photograph and a gentle neutral palette, with the brand's rounded, playful logo bringing a touch of childhood.",
            "Inside, the challenge was to present many products <strong>without overwhelming the reader</strong>: a clear grid, plenty of white space and a consistent structure for every page, so that parents can <strong>browse easily</strong> and find what they're looking for."
          ]
        },
        {
          images: [
            { image: "images/projects/bois-merveilles/catalogue-1.webp", alt: "Catalogue spread for the 0–6 months section with teething rings" },
            { image: "images/projects/bois-merveilles/catalogue-2.webp", alt: "Catalogue spread for the 3 years and up section with wooden puzzles" }
          ]
        },
        {
          image: "images/projects/bois-merveilles/catalogue-3.webp",
          alt: "Open catalogue spread with wooden rocking horses and ride-on toys"
        }
      ]
    }
  },
  {
    slug: "bgf-communication",
    title: "BGF Communication",
    type: "Corporate brochure",
    image: "images/work/bgf-communication.jpg",
    alt: "Open BGF Communication brochure with yellow and black zebra pattern",
    featured: true,

    /* ----- Page projet (project.html?p=bgf-communication) ----- */
    details: {
      subtitle: "Corporate brochure",
      description: "30-page corporate brochure designed for BGF Communication, a communication agency in Charleville-Mézières, within its existing brand guidelines.",

      intro: {
        image: "images/projects/bgf-communication/logo.webp",
        alt: "BGF Communication logo on a dark circle over a video camera",
        text: [
          "BGF Communication is a <strong>communication agency</strong> based in Charleville-Mézières, in the Ardennes region of France. The agency works across <strong>six areas of expertise</strong>: branding & strategy, graphic design, web & web design, social media, image & video production, and event management.",
          "Their approach is built around a simple idea: <strong>aligning what is true with what is perceived</strong>, helping companies uncover the essence of their business through a strong identity, a clear message and impactful, all-around communication."
        ]
      },

      mission: {
        image: "images/projects/bgf-communication/mission.webp",
        text: [
          "During my internship, I was tasked with designing the company’s <strong>commercial brochure</strong>, a <strong>30-page corporate document</strong> presenting BGF Communication’s services, expertise, and past projects. Working within the agency’s existing visual identity guidelines, I focused on <strong>maintaining design consistency</strong> across a long-form layout while adapting my approach based on regular feedback and progress reviews."
        ]
      },

      blocks: [
        {
          image: "images/projects/bgf-communication/brochure-1.webp",
          alt: "BGF Communication brochure: zebra-pattern cover, welcome page and table of contents",
          title: "What I Did",
          text: [
            "BGF Communication offers a wide range of services, from web design to SEO and the newer field of GEO, visibility in AI search engines. During my internship with the agency, I designed the <strong>company brochure</strong> that presents the agency and all of its services in one document.",
            "Working from the copy provided, I stayed strictly within the <strong>existing brand guidelines</strong>: the black and yellow palette, the typography and the logo. To keep a long list of services easy to follow, I built a <strong>consistent page structure</strong>, with a recurring black band for page numbers, and bold yellow keywords that guide the eye through each spread.",
            "Some topics, like SEO and GEO, can feel technical for clients. I made them easier to take in with <strong>simple icons, charts and “Did you know?” callouts</strong>, so that every page stays <strong>clear, light and easy to read</strong>."
          ]
        },
        {
          images: [
            { image: "images/projects/bgf-communication/brochure-2.webp", alt: "BGF Communication brochure spread about SEO and GEO" },
            { image: "images/projects/bgf-communication/brochure-3.webp", alt: "BGF Communication brochure spread presenting video services with QR codes" }
          ]
        }
      ]
    }
  },
  {
    slug: "iceroll-corner",
    title: "IceRoll Corner",
    type: "Tri-fold leaflet",
    image: "images/work/iceroll-corner.jpg",
    alt: "IceRoll Corner tri-fold leaflet, unfolded, with rolled ice cream photos",
    featured: true,

    /* ----- Page projet (project.html?p=iceroll-corner) ----- */
    details: {
      subtitle: "Tri-fold leaflet & website concept",
      description: "Tri-fold leaflet designed for IceRoll Corner, an event-based rolled ice cream company, plus a self-initiated website concept.",

      // Image + texte de présentation en haut de page
      intro: {
        image: "images/projects/iceroll-corner/logo.webp",
        alt: "IceRoll Corner logo in pink script over a close-up of rolled ice cream",
        text: [
          "IceRoll Corner is a company specializing in <strong>event-based culinary entertainment</strong>, offering the creation of <strong>artisanal rolled ice cream prepared live</strong> in front of guests on a griddle chilled to -30°C.",
          "Thanks to fresh ingredients and preparation performed on the spot, the company delivers an experience that is both <strong>indulgent, interactive and original</strong>."
        ]
      },

      // Bandeau photo "The Mission"
      mission: {
        image: "images/projects/iceroll-corner/mission.webp",
        text: [
          "During my internship, I was tasked with <strong>designing a three-panel leaflet</strong> to present the company and its concept. The goal was to create a <strong>clear, attractive communication piece</strong> consistent with the brand’s visual identity, in order to highlight its services, how it operates, and the offerings available to both individuals and professionals.",
          "This project allowed me to work on <strong>information hierarchy, layout design</strong>, and the creation of a document intended for commercial distribution."
        ]
      },

      /* Partie "What I Did" : une liste de blocs, dans l'ordre.
         3 sortes de blocs :
         - { image, alt, title, text: [...] }      -> image à gauche, texte à droite
           (ajoute  reverse: true  pour mettre l'image à droite)
         - { images: [ {image, alt}, {image, alt} ] } -> deux images côte à côte
         - { image, alt }                          -> une image en pleine largeur
         "title" et "label" sont facultatifs.
         Astuce : entoure un mot de <strong> ... </strong> pour le
         mettre en gras orange. */
      blocks: [
        {
          image: "images/projects/iceroll-corner/leaflet-1.webp",
          alt: "IceRoll Corner tri-fold leaflet, outside and cover",
          title: "What I Did",
          text: [
            "IceRoll Corner brings rolled ice cream to private parties and corporate events, made live in front of the guests. During my internship with the company, my brief was to <strong>express and explain this concept</strong>, one that many people had never heard of.",
            "I designed a tri-fold leaflet that <strong>walks the reader through it step by step</strong>: the cover catches the eye with close-up food photography on a deep black background, the inside explains what an IceRoll is and shows the creative recipes, and the back makes it easy to get in touch for an event. The brand's pink script ties everything together.",
            "The goal: <strong>make people curious, make them hungry</strong>, then give them every reason to book."
          ]
        },
        {
          images: [
            { image: "images/projects/iceroll-corner/leaflet-2.webp", alt: "Inside of the IceRoll Corner leaflet with creative recipe ideas" },
            { image: "images/projects/iceroll-corner/leaflet-3.webp", alt: "IceRoll Corner leaflet with contact details and cover" }
          ]
        },
        {
          image: "images/projects/iceroll-corner/website.webp",
          alt: "IceRoll Corner website concept on a laptop screen",
          label: "Self-initiated · Website concept",
          reverse: true,
          text: [
            "In order to develop my web design skills and enrich my portfolio, I chose to carry out a <strong>complete redesign of the IceRoll Corner website</strong>. Although this project was not part of the tasks assigned to me during my internship, it draws on the knowledge I gained within the company and on its brand identity.",
            "The goal was to offer a <strong>more modern interface</strong>, improve content hierarchy, and provide a smoother user experience. This project also allowed me to apply the principles of <strong>UI/UX design and responsive design</strong>, and to design a web mockup consistent with the company’s needs, while adding my own creative vision."
          ]
        }
      ]
    }
  },
  {
    slug: "yello",
    title: "Yello",
    type: "Children's book illustration",
    image: "images/work/yello.jpg",
    alt: "Yello children's book with an illustrated dragonfly on the cover",
    featured: false,

    /* ----- Page projet (project.html?p=yello) ----- */
    details: {
      subtitle: "Children's book illustration & layout",
      description: "Illustration and layout of Yello, a children's picture book by Frédéric Capmartin, illustrated in Clip Studio Paint and laid out in InDesign.",

      intro: {
        image: "images/projects/yello/cover.webp",
        alt: "Yello the ice cube riding a green dragonfly, from the book cover",
        text: [
          "<em>Yello</em> is a children's picture book about a <strong>curious little ice cube</strong> who dreams of leaving his ice factory to discover the big world of humans. But outside, everything can become dangerous for such a small cube of ice…",
          "A <strong>gentle and funny tale</strong> about curiosity, adventure and courage, written by Frédéric Capmartin."
        ]
      },

      mission: {
        image: "images/projects/yello/mission.webp",
        text: [
          "I was entrusted with bringing this story to life from start to finish: <strong>illustrating every page</strong> of this 13-page book in Clip Studio Paint and <strong>laying out the whole book</strong> in InDesign, from the cover to the print-ready files.",
          "The challenge was to give the little hero imagined by the author a look that children would instantly love, in a world that feels both <strong>familiar and huge</strong> when you are only the size of an ice cube."
        ]
      },

      blocks: [
        {
          image: "images/projects/yello/book-spread.webp",
          alt: "Open Yello book: Yello hiding in tall grass while children play in a park",
          title: "What I Did",
          text: [
            "I imagined Yello's world <strong>from his point of view</strong>: tall grass becomes a jungle, a park becomes an adventure, and a dragonfly becomes the perfect ride. Low camera angles and soft, luminous colours keep the story <strong>exciting without ever being scary</strong>.",
            "Each spread pairs a <strong>full-page illustration</strong> with short blocks of text, placed in the lighter areas of the image so that young readers and the adults reading aloud can <strong>follow the story easily</strong>.",
            "For the cover, I wanted Yello's <strong>joy and sense of adventure</strong> to come through at first glance, with a fresh blue-and-green palette and a simple, rounded title that matches the character."
          ]
        },
        {
          images: [
            { image: "images/projects/yello/book-back-front.webp", alt: "Yello book back and front cover, with a round Yello badge on the back" },
            { image: "images/projects/yello/book-stack.webp", alt: "Stack of Yello books" }
          ]
        },
        {
          image: "images/projects/yello/book-pages.webp",
          alt: "Several Yello spreads: a girl jogging in the park, Yello in the grass, a dragonfly"
        }
      ]
    }
  }
];
