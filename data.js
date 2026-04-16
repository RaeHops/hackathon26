const schoolData = {
  "Pritzker Science Center": {
    description: "Pritzker Science Center was named after J.B. Pritzker, a 1982 graduate of Milton Academy. The building was built in 2010 and designed by William Rawn Associates.",
    floors: {
      "1": [
        {
          department: "Biology",
          description: "Study of living organisms, genetics, and ecosystems.",
          teachers: ["Mr. Carvallo (h)", "Dr. Richards"]
        },
        {
          department: "Physics",
          description: "Motion, energy, forces, and space science.",
          teachers: ["Ms. Seplaki", "Mr. Gagnon"]
        },
        {
          department: "Neuroscience",
          description: "Learn about brain structures, drug information, and mental health disorders",
          teachers: ["Dr. Richards"]
        }
      ],
      "2": [
        {
          department: "Physics",
          description: "Motion, energy, forces, and space science.",
          teachers: ["Ms. Jacobs"]
        }
      ]
    }
  },

  "Student Center": {
    description: "The Schwarz Student Center, named in honor of the Schwarz family, was completed in 2003. The lower floors serve as the school's central social hub and gathering spot for students and faculty. The upper levels hold both English and History classes.",
    floors: {
      "1": [
        {
          department: "Freshman Section",
          description: "High tables, cubbies, and couches",
          teachers: []
        },
        {
          department: "Sophomore Section",
          description: "Couches",
          teachers: []
        },
        {
          department: "Snack Bar",
          description: "Warm and cold snacks, overpriced coffee, smoothies",
          teachers: ["Forbes Lunch Ladies"]
        }
      ],

      "2":[
        {
          department: "Junior Section",
          description: "Barely any seats",
          teachers: []
        },
        {
          department: "Senior Section",
          description: "Couches make a return",
          teachers: []
        }
      ],

      "3":[
        {
          department: "History",
          description: "Usually we find the freshman and sophomore history classes in this location.",
          teachers: ["Mr. Lou", "Mr. Furst"]
        }
      ],
      "4":[
        {
          department: "English",
          description: "It's like a sauna in these classrooms. Usually upper classman english classes here",
          teachers: ["Ms. Bond", "Ms. Baker"]
        }
      ]

    }
  },

  "Warren Hall": {
    description: "Built in 1885, and renovated in 2002, Warren Hall holds the majority of the english department, deans' offices, and the Office of Admissions.",
    floors: {
        "1": [
            {
          department: "Book Store and ATS",
          description: "Best snack place on campus, and get your computers fixed at ATS for free.",
          teachers: []
        }
        ],
        "2":[
            {
          department: "Admissions",
          description: "All the admissions offices are here, where tour guides start, where you do your interview, and also where the principals office is.",
          teachers: ["Ms. Stone"]
        }
        ],
        "3":[
            {
          department: "English",
          description: "Harkness table heaven",
          teachers: ["Dr. Nurenberg", "Lou", "Ms. Antonellis", "Ms. Figueroa", "Mr. Spiro", "Ms. Palmero", "Mr. Idsvoog","Ms. Polk", "Ms. Abernathy", "Ms. Margarath"]
        },
        ],
        "4":[
            {
          department: "English",
          description: "Too many stairs, connects to the Stu english department",
          teachers: ["Lou", "Ms. Palmero", "Ms. Hamblet", "Ms. Bond", "Ms. Baker", "Mr. Chung"]
        }
        ]
    }
  },

  "Arts and Media Center": {
    description: "Art, film, photography, and coding building",
    floors: {
        "1": [
            {
          department: "Computer Science",
          description: "Where the magic happens",
          teachers: ["Mr. Hales", "Ms. Blair", "Mx. Bradford", "Mr. Kim"]
        },
        {
          department: "Film",
          description: "The Joker",
          teachers: ["Mr. Fuller"]
        }
        ],
        "2": [
            {
          department: "Drawing and Painting",
          description: "Uncomfortable chairs",
          teachers: ["Ms. Darling"]
        },
        {
          department: "Ceramics",
          description: "You spin me right round baby right round",
          teachers: ["Mr. mcDermott"]
        },
        {
          department: "Architecture",
          description: "Really difficult class",
          teachers: []
        }
        ],
        "3":[
            {
          department: "Photography",
          description: "Barely any seats",
          teachers: ["Mr. Nobles"]
        }
        ]
    }
  },
  "Wigglesworth Hall": {
    description: "Named for the Wigglesworth family, specifically George Wigglesworth, who served as the president of the Board of Trustees in the early 1900s. The family was central to the 'Milton Renaissance,' a period of massive growth for the school. 'Wigg' was originally built to be the 'Great House' of the campus. In the early days, it wasn't just a place to live; it was the social center where students and faculty would gather for formal afternoon tea, a tradition that emphasized the school’s early efforts to model itself after British boarding schools like Eton or Winchester.",
    floors: {
        "1": [
             {
          department: "Library",
          description: "The Quiet Layer",
          teachers: ["Intense Librarians"]
        }
        ],
        "2": [
             {
          department: "Library",
          description: "The Loud Layer, also near the skills center",
          teachers: ["Chill Librarians", "Ms. Mumford", "Ms. Sloman"]
        }
        ],
        "3": [
             {
          department: "History",
          description: "Where most of the history classes are.",
          teachers: ["Mr. Lou", "Mr. Furst", "Mr. Bachelor", "Mr. Mcguirk", "Ms. Foster"]
        }
        ]
    }
  },
  "Ware Hall": {
    description: "While it is now an academic building, Ware Hall was originally a dormitory. If you look closely at the floor plans or some of the older wood molding in the upper offices, you can still see where the 'bedroom' footprints used to be before it was converted into the humanities hub it is today.",
    floors: {
        "1": [
             {
          department: "Middle School",
          description: "Awkward...",
          teachers: []
        }
        ],
        "2": [
             {
          department: "Middle School",
          description: "Awkward...",
          teachers: []
        }
        ],
        "3": [
             {
          department: "Language",
          description: "Bonjourno",
          teachers: ["Mme. Huuge", "Mr. Morlot", "Mme. Carpenter", "Mme. Ryshalsky"]
        }
        ],
        "4": [
             {
          department: "language",
          description: "ABC",
          teachers: []
        }
        ]
    }
  },
  "Robert Saltonstall Gym": {
    description: "Named for Robert Saltonstall, a member of one of the most famous 'Brahmin' families in Massachusetts history. The Saltonstalls have a lineage that traces back to the founding of the Massachusetts Bay Colony, and Robert was a devoted alumnus and athlete. Before the ACC existed, RSG was the 'everything' building. During the mid-20th century, it wasn't just for basketball; it was the site of the all-school dances and the original location for the graduation 'march' when the weather didn't cooperate. The basement of RSG has been home to some of the most intense (and sweaty) wrestling and training sessions in the school's history, earning it a reputation as the 'gritty' heart of Milton sports.",
    floors: {
        "1": [
            {
          department: "Athletics/Health",
          description: "Contains 'The Cage' where you recieve any sports uniforms, the wrestling room, the rock climbing wall, and extra classrooms for cpr and HSNR",
          teachers: ["Ms. Bonn", "Mr. Lawlor"]
        }
        ],
        "2": [
            {
          department: "Athletics/Health",
          description: "Gym",
          teachers: []
        }
        ],
        "3":[
        {
          department: "Offices and random stuff",
          description: "Idk no one really goes up here, its sometimes used for sports film",
          teachers: []
        }
    ]
    }
  }


};