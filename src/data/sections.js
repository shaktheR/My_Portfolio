export function visibleSections(c) {
 const about=c.about||{};
 return {about:Boolean(about.heading||about.paragraphs?.length||about.interests?.length),skills:Boolean(c.skills?.length),projects:Boolean(c.projects?.length),experience:Boolean(c.experiences?.some(e=>e.kind==='professional'))};
}
export const NAV_ITEMS=[
 {id:'about',label:'About',needs:'about'},
 {id:'projects',label:'Work',needs:'projects'},
 {id:'skills',label:'Skills',needs:'skills'},
 {id:'experience',label:'Experience',needs:'experience'}
];
export const AVAILABILITY={available:{label:'Available for work',color:'bg-moss'},limited:{label:'Limited availability',color:'bg-fog'},unavailable:{label:'Not available right now',color:'bg-clay'}};
