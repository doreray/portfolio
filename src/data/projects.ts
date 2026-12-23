
import type { Project } from '../types/project'
import ricefieldScreenshot from '../assets/images/ricefield/ricefield_screenshot.png'
import ricefieldImage from '../assets/images/ricefield/038.jpg'

export const projects: Project[] = [
  {
    name: 'Ricefield',
    sector: 'Full-Stack Development',
    description:
      'Co-founded and developed a social platform for student communities, supporting user profiles, posts, real-time feeds, and authentication. Reached over 600 beta users.',
    tech: ['React', 'TypeScript', 'Node.js', 'Firebase'],
    accent: '#78ffa8',
    position: 'left: 14%; top: 12%',
    size: 150,
    images: [ricefieldScreenshot, ricefieldImage],
  },
  {
    name: 'High-Performance Binary Rotation - CSE 416',
    sector: 'Performance Engineering',
    description:
      'Implemented an in-place 90-degree binary image rotation algorithm using divide-and-conquer block transformations, AVX2 SIMD instructions, and parallel execution.',
    tech: ['C++', 'AVX2', 'SIMD', 'Multithreading'],
    accent: '#e0af0e',
    position: 'left: 36%; top: 10%',
    size: 170,
    githubUrl: 'https://github.com/doreray/image-rotation-CSE416',
  },
  {
    name: '3D Scene Rendering & Simulation - CSE 416',
    sector: 'Performance Engineering',
    description:
      'Optimized a 3D sphere renderer and physics simulator using parallel execution, AVX2 SIMD acceleration, and spatial optimizations. Implemented tiled rendering with cached pixel rays and sweep-and-prune collision detection to reduce unnecessary computations.',
    tech: ['C', 'Cilk', 'AVX2', 'SIMD', 'Ray Tracing', 'Parallel Computing'],
    accent: '#e0af0e',
    position: 'left: 62%; top: 13%',
    size: 150,
    githubUrl: 'https://github.com/doreray/3D-scenes-render-and-simulation-CSE416',
  },
  {
    name: 'Parallel Graph Processing - CSE 416',
    sector: 'Parallel Computing',
    description:
      'Implemented parallel breadth-first search (BFS) using OpenMP, with top-down, bottom-up, and hybrid traversal strategies. Optimized parallel frontier expansion using atomic operations, thread-local buffers, and adaptive switching between traversal strategies.',
    tech: ['C++', 'OpenMP', 'Graph Algorithms', 'Parallel Computing', 'Concurrency'],
    accent: '#86a8ff',
    position: 'left: 78%; top: 30%',
    size: 150,
    githubUrl: 'https://github.com/doreray/OpenMP-graph-processing-CSE416',
  },
  {
    name: 'CarPrep',
    sector: 'Backend Development',
    description:
      'Used CarPrep as a hands-on project to learn .NET, building a C# ASP.NET Core backend and integrating it with an Angular frontend and SQLite-based local storage for offline functionality.',
    tech: ['C#', '.NET', 'ASP.NET Core', 'Angular', 'SQLite'],
    accent: '#a9a3ff',
    position: 'left: 10%; top: 39%',
    size: 145,
  },
  {
    name: 'The Water Way',
    sector: 'Interactive Web Development',
    description:
      'Built an interactive charity: water-themed game where players collect and carry water to town while avoiding spills. Applied charity: water\'s visual identity through its color palette, imagery, and mission-driven messaging to encourage engagement with its clean-water mission.',
    tech: ['Web Development', 'Game Design', 'UI/UX', 'Branding'],
    accent: '#78ffd6',
    position: 'left: 34%; top: 31%',
    size: 140,
    githubUrl: 'https://github.com/doreray/the-water-way',
    websiteUrl: 'https://doreray.github.io/the-water-way/',
    presentationUrl:
      'https://docs.google.com/presentation/d/1xlV0sImWQX4G_icPfCIxfa7VtTBQ1WqT/edit?usp=sharing',
  },
  {
    name: 'OOP Game - CSE 335',
    sector: 'Game Development',
    description:
      'Developed a C++ game as part of CSE 335, applying object-oriented programming, modular design, and interactive game mechanics.',
    tech: ['C++', 'OOP', 'Game Development'],
    accent: '#ffb86b',
    position: 'left: 56%; top: 38%',
    size: 125,
    githubUrl: 'https://github.com/doreray/CSE335_Proj1_Game',
  },
  {
    name: 'Video Keyframe Editor - CSE 335',
    sector: 'Interactive Web Development',
    description:
      'Built a browser-based video keyframe editor with timeline-based controls and interactive functionality for editing keyframes.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    accent: '#f47d7d',
    position: 'left: 78%; top: 52%',
    size: 135,
    githubUrl: 'https://github.com/doreray/CSE335_Proj2_Video_Keyframe_Editor'
  },
  {
    name: 'Account Management API - CSE 380',
    sector: 'Backend Development',
    description:
      'Built a Python Flask REST API for account management, supporting registration, login, profile retrieval, and account updates. Implemented SQLite persistence, validation rules, salted password hashing, password history, and signed JWT authentication.',
    tech: ['Python', 'Flask', 'SQLite', 'REST APIs', 'JWT'],
    accent: '#d6ff78',
    position: 'left: 12%; top: 62%',
    size: 145,
    githubUrl: 'https://github.com/doreray/account-management-CSE380-proj1'
  },
  {
    name: 'Recipe Sharing API - CSE 380',
    sector: 'Backend Development',
    description:
      'Built a Flask REST API for a recipe-sharing platform with user authentication, recipe creation and search, and social features like following users and liking recipes. Used JWT-based authentication and SQLite to manage users, recipes, ingredients, and relationships.',
    tech: ['Python', 'Flask', 'SQLite', 'REST APIs', 'JWT'],
    accent: '#86a8ff',
    position: 'left: 40%; top: 58%',
    size: 145,
    githubUrl: 'https://github.com/doreray/recipe-sharing-CSE380-proj2'
  },
  {
    name: 'Ride-Sharing Microservices - CSE 380',
    sector: 'Backend & Distributed Systems',
    description:
      'Designed an Uber-inspired ride-sharing backend using a microservices architecture, separating user management, ride requests, and trip matching into independent Flask services. Implemented REST APIs for inter-service communication, Docker containerization, and JWT-based authentication.',
    tech: ['Python', 'Flask', 'Microservices', 'Docker', 'REST APIs', 'JWT'],
    accent: '#78ffa8',
    position: 'left: 66%; top: 74%',
    size: 150,
    githubUrl: 'https://github.com/doreray/ride-sharing-microservice-CSE380-proj3'
  },
  {
    name: 'Adaptive Driving Beam - CSE 435',
    sector: 'Software Engineering & Project Management',
    description:
      'Led a team project developing an Adaptive Driving Beam system for an industry partner. Coordinated requirements, system design, team responsibilities, and project deliverables throughout the development process.',
    tech: ['Requirements Engineering', 'Agile', 'Jira', 'Team Leadership'],
    accent: '#ff93c8',
    position: 'left: 28%; top: 82%',
    size: 130,
    websiteUrl: 'https://www.egr.msu.edu/cse435/2026/adb2/'
  }
]
