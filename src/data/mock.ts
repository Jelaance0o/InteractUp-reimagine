import type { AppreciationTask, CommunityEvent, CommitteeProfile, MemberRecord } from '../types/models';
export const initiatives = [
 {name:'Speak with intent',tag:'COMMUNICATION',desc:'Fluency batches, impromptu rounds and the 30-second speaker booth.',number:'01',tone:'lime'},
 {name:'Find your people',tag:'COMMUNITY',desc:'Peer circles, city chapters, debates and shared momentum.',number:'02',tone:'pink'},
 {name:'Build what matters',tag:'LEADERSHIP',desc:'Startup launchpad, case practice and real-world responsibility.',number:'03',tone:'blue'}
];
export const sampleEvents: CommunityEvent[] = [
 {title:'Sample · Fluency practice batch',category:'Workshops & Meetups',status:'REGISTRATION OPEN',date:'SAMPLE SCHEDULE',desc:'A guided practice space for clear, confident everyday communication.',sample:true,registrationUrl:'',theme:'lime'},
 {title:'Sample · 60-second argument',category:'Debates & Battles',status:'UPCOMING',date:'SAMPLE ROUND',desc:'Build an argument, listen closely and make your point count.',sample:true,registrationUrl:'',theme:'lime'},
 {title:'Sample · Leader Talks',category:'Leader Talks',status:'ARCHIVE',date:'SAMPLE ARCHIVE',desc:'Community members share the small decisions that changed their direction.',sample:true,registrationUrl:'',theme:'lime'},
 {title:'Sample · City chapter meetup',category:'Workshops & Meetups',status:'REQUEST INVITE',date:'SAMPLE EVENT',desc:'Meet peers, exchange ideas and build a local support network.',sample:true,registrationUrl:'',theme:'lime'}
];
export const tasks: AppreciationTask[] = [
 {id:1,title:'Host a speaking practice room',points:40,desc:'Coordinate a 30-minute peer practice session.',partner:true},
 {id:2,title:'Publish the weekly community recap',points:25,desc:'Collect highlights and prepare a concise recap.',partner:false},
 {id:3,title:'Welcome new circle members',points:20,desc:'Help new members find their first activity.',partner:true},
 {id:4,title:'Document a learning resource',points:30,desc:'Create a useful resource for the community library.',partner:false}
];
export const members: MemberRecord[] = [
 {name:'Sample Member 01',email:'member01@interactup.demo',photoUrl:'',role:'Community Lead',tenure:'2026 · Core',points:480,demerits:0,tag:'CONNECTOR'},
 {name:'Sample Member 02',email:'member02@interactup.demo',photoUrl:'',role:'Program Coordinator',tenure:'2026 · Core',points:420,demerits:1,tag:'CATALYST'},
 {name:'Sample Member 03',email:'member03@interactup.demo',photoUrl:'',role:'Chapter Associate',tenure:'2026 · Core',points:365,demerits:0,tag:'BUILDER'},
 {name:'Sample Member 04',email:'member04@interactup.demo',photoUrl:'',role:'Content & Learning',tenure:'2026 · Core',points:310,demerits:0,tag:'STORYTELLER'}
];
export const games = [
 {title:'The Market Entry Room',category:'Technical & Market',desc:'Choose a market, map the friction and pitch a practical first move.'},
 {title:'Signal vs. Noise',category:'Strategy & Logic',desc:'Separate useful evidence from persuasive distraction.'},
 {title:'The Ethical Dilemma',category:'Leadership & Ethics',desc:'Navigate a leadership decision with competing priorities.'},
 {title:'The Pricing Puzzle',category:'Technical & Market',desc:'Build a pricing hypothesis from a limited set of clues.'},
 {title:'Pattern Breaker',category:'Strategy & Logic',desc:'Find the rule hiding inside a changing sequence.'},
 {title:'The Negotiation Table',category:'Leadership & Ethics',desc:'Balance competing needs and build a fair agreement.'},
 {title:'Customer Zero',category:'Technical & Market',desc:'Identify the first customer who would genuinely need a new solution.'},
 {title:'The Resource Riddle',category:'Strategy & Logic',desc:'Allocate limited resources against a changing set of priorities.'},
 {title:'The Trust Test',category:'Leadership & Ethics',desc:'Choose a transparent path when the easy option is not the right one.'},
 {title:'Go-to-Market Sprint',category:'Technical & Market',desc:'Build a simple launch plan for a product with a narrow runway.'}
];

// Illustrative profiles only. These are not real or verified InteractUp committee members.
export const committeeProfiles: CommitteeProfile[] = [
 {id:'sample-01',name:'Sample profile 01',role:'Community & Chapters',tenure:'2026 · Core',traits:['Connector','Empathy'],bio:'Illustrative profile showing how a chapter lead might support peer connection.',initials:'S1',photoUrl:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80'},
 {id:'sample-02',name:'Sample profile 02',role:'Programs & Learning',tenure:'2026 · Core',traits:['Curiosity','Structure'],bio:'Illustrative profile focused on designing accessible learning experiences.',initials:'S2',photoUrl:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80'},
 {id:'sample-03',name:'Sample profile 03',role:'Communication & Fluency',tenure:'2026 · Core',traits:['Clarity','Practice'],bio:'Illustrative profile for a facilitator who helps members practise speaking.',initials:'S3',photoUrl:'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=240&q=80'},
 {id:'sample-04',name:'Sample profile 04',role:'Operations',tenure:'2026 · Core',traits:['Reliability','Action'],bio:'Illustrative profile for the person coordinating people, timelines and details.',initials:'S4',photoUrl:'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80'},
 {id:'sample-05',name:'Sample profile 05',role:'Content & Storytelling',tenure:'2026 · Core',traits:['Creativity','Voice'],bio:'Illustrative profile for a storyteller documenting community experiences.',initials:'S5',photoUrl:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&q=80'},
 {id:'sample-06',name:'Sample profile 06',role:'Events & Partnerships',tenure:'2025 · Alumni',traits:['Initiative','Collaboration'],bio:'Illustrative profile showing event and partnership responsibilities.',initials:'S6',photoUrl:'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=240&q=80'},
 {id:'sample-07',name:'Sample profile 07',role:'Member Experience',tenure:'2025 · Alumni',traits:['Listening','Care'],bio:'Illustrative profile for a member support and onboarding role.',initials:'S7',photoUrl:'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=240&q=80'},
 {id:'sample-08',name:'Sample profile 08',role:'Startup & Innovation',tenure:'2025 · Alumni',traits:['Experimentation','Strategy'],bio:'Illustrative profile for early-stage idea and pitch activities.',initials:'S8',photoUrl:'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=240&q=80'},
 {id:'sample-09',name:'Sample profile 09',role:'Design & Media',tenure:'2024 · Alumni',traits:['Visual thinking','Craft'],bio:'Illustrative profile for visual communication and media support.',initials:'S9',photoUrl:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80'},
 {id:'sample-10',name:'Sample profile 10',role:'Research & Impact',tenure:'2024 · Alumni',traits:['Evidence','Reflection'],bio:'Illustrative profile for research, feedback and learning documentation.',initials:'S10',photoUrl:'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=240&q=80'}
];
