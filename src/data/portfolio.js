export const portfolio = {
 profile: { full_name: 'Shakthe R', title: 'Web & Game Developer · SRG Studio', intro: 'I create interactive games and 3D work, and design and manage studio applications.', photo_url: `${import.meta.env.BASE_URL}My%20Photo%201.jpg`, location: 'Tamil Nadu' },
 about: { heading: 'I build for the web and for play.', paragraphs: ['I’m Shakthe, a web and game developer at SRG Studio (SquadRoundGames). Alongside game development and 3D art, I design and manage studio applications.', 'I enjoy shaping an idea into an experience people can explore and use. Gameplay prototyping, 3D art, and level design let me work across both the creative and practical sides of making things.'], interests: ['Web development', 'Studio application design', 'Game development'] },
 settings: { site_title: 'Shakthe R — Web & Game Developer', meta_description: 'Shakthe R is a web and game developer at SRG Studio (SquadRoundGames), also designing and managing studio applications.', footer_text: 'Web & game development · SRG Studio', copyright_text: '© 2026 Shakthe R' },
 studio: {},
 skills: [
  { id: 'skill-web', category: 'Development', name: 'Web development' },
  { id: 'skill-game', category: 'Development', name: 'Game development' },
  { id: 'skill-prototype', category: 'Development', name: 'Prototyping' },
  { id: 'skill-app-design', category: 'Design & studio operations', name: 'Studio application design' },
  { id: 'skill-app-manage', category: 'Design & studio operations', name: 'Application management' },
  { id: 'skill-gameplay', category: 'Design & studio operations', name: 'Gameplay design' },
  { id: 'skill-3d', category: 'Design & studio operations', name: '3D art' },
  { id: 'skill-level', category: 'Design & studio operations', name: 'Level design' }
 ],
 experiences: [{ id: 'experience-srg', kind: 'professional', company: 'SRG Studio', position: 'Game Developer · 3D Artist · Studio Application Manager & Designer', is_current: true, description: 'At SRG Studio, I work across game development and 3D art, helping turn early ideas into polished, engaging experiences. I also design and manage the studio’s applications.' }],
 projects: [
  { id: 'project-gameplay', slug: 'gameplay-prototyping', title: 'Gameplay Prototyping', category: 'Gameplay', description: 'Thanks for stopping by. This is where I’ll share the gameplay ideas I explore at SRG Studio and how they grow from an early concept into a playable prototype. As each piece is ready to show, I’ll add its goals, the choices made along the way, and images of the result.', technologies: [], is_featured: true, is_visible: true, status: 'published', project_images: [] },
  { id: 'project-worlds', slug: '3d-world-building', title: '3D World Building', category: '3D & level design', description: 'Thanks for taking a look. This page will bring together selected 3D art and level design work from SRG Studio. I’ll add the context behind each piece, the ideas that shaped its space, and images as they’re ready to share.', technologies: [], is_featured: false, is_visible: true, status: 'published', project_images: [] }
 ],
 gallery: [], social: []
};
