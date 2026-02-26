import { Company, TimelineSignal } from './types'

export const MOCK_COMPANIES: Company[] = [
  { id:'1', name:'Vercel', website:'https://vercel.com', description:'Frontend cloud platform for deploying and scaling web applications. Creators of Next.js.', stage:'Series C', sector:'Developer Tools', geography:'San Francisco, CA', founded:2015, employees:'501-1000', tags:['frontend','cloud','next.js','edge-computing'] },
  { id:'2', name:'Linear', website:'https://linear.app', description:'Issue tracking and project management tool built for high-performance software teams.', stage:'Series B', sector:'Productivity', geography:'San Francisco, CA', founded:2019, employees:'51-200', tags:['productivity','project-management','b2b','saas'] },
  { id:'3', name:'Retool', website:'https://retool.com', description:'Low-code platform for building internal tools and admin panels faster.', stage:'Series C', sector:'Developer Tools', geography:'San Francisco, CA', founded:2017, employees:'201-500', tags:['low-code','internal-tools','b2b','saas'] },
  { id:'4', name:'Descript', website:'https://descript.com', description:'AI-powered audio and video editing platform that works like a document.', stage:'Series C', sector:'AI / ML', geography:'San Francisco, CA', founded:2017, employees:'201-500', tags:['ai','video-editing','creator-tools'] },
  { id:'5', name:'Supabase', website:'https://supabase.com', description:'Open source Firebase alternative. Build in a weekend, scale to millions.', stage:'Series B', sector:'Developer Tools', geography:'San Francisco, CA', founded:2020, employees:'51-200', tags:['open-source','backend','postgres'] },
  { id:'6', name:'Clerk', website:'https://clerk.com', description:'Complete user management and authentication platform for modern web applications.', stage:'Series A', sector:'Security', geography:'New York, NY', founded:2020, employees:'51-200', tags:['auth','security','identity'] },
  { id:'7', name:'Resend', website:'https://resend.com', description:'Email API for developers. Send transactional emails with modern infrastructure.', stage:'Seed', sector:'Developer Tools', geography:'San Francisco, CA', founded:2022, employees:'11-50', tags:['email','api','infrastructure'] },
  { id:'8', name:'Posthog', website:'https://posthog.com', description:'Open source product analytics, session recording, feature flags and A/B testing.', stage:'Series B', sector:'Analytics', geography:'San Francisco, CA', founded:2020, employees:'51-200', tags:['analytics','open-source','saas'] },
  { id:'9', name:'Runway', website:'https://runwayml.com', description:'Next-generation AI creative tools for video generation and editing.', stage:'Series C', sector:'AI / ML', geography:'New York, NY', founded:2018, employees:'51-200', tags:['ai','video-generation','creative-tools'] },
  { id:'10', name:'Codeium', website:'https://codeium.com', description:'AI-powered code acceleration toolkit for developers with autocomplete and search.', stage:'Series B', sector:'AI / ML', geography:'Mountain View, CA', founded:2021, employees:'51-200', tags:['ai','code-completion','llm'] },
  { id:'11', name:'Mintlify', website:'https://mintlify.com', description:'Modern documentation platform that helps developers write and maintain beautiful docs.', stage:'Seed', sector:'Developer Tools', geography:'San Francisco, CA', founded:2021, employees:'11-50', tags:['documentation','developer-tools','devex'] },
  { id:'12', name:'Ashby', website:'https://ashbyhq.com', description:'All-in-one recruiting platform combining ATS, scheduling, and analytics.', stage:'Series B', sector:'HR Tech', geography:'San Francisco, CA', founded:2019, employees:'51-200', tags:['recruiting','ats','hr-tech'] },
  { id:'13', name:'Raycast', website:'https://raycast.com', description:'Blazingly fast, totally extendable launcher for macOS that replaces Spotlight.', stage:'Series A', sector:'Productivity', geography:'Berlin, Germany', founded:2020, employees:'11-50', tags:['productivity','macos','developer-tools'] },
  { id:'14', name:'Neon', website:'https://neon.tech', description:'Serverless Postgres with branching — developer-friendly database platform.', stage:'Series B', sector:'Developer Tools', geography:'Menlo Park, CA', founded:2021, employees:'51-200', tags:['database','postgres','serverless'] },
  { id:'15', name:'Mistral AI', website:'https://mistral.ai', description:'European AI lab building open and efficient language models for enterprise use.', stage:'Series A', sector:'AI / ML', geography:'Paris, France', founded:2023, employees:'51-200', tags:['llm','open-source','foundation-models'] },
  { id:'16', name:'Weaviate', website:'https://weaviate.io', description:'Open source vector database for building AI-powered search and retrieval applications.', stage:'Series B', sector:'AI / ML', geography:'Amsterdam, Netherlands', founded:2019, employees:'51-200', tags:['vector-database','ai','search'] },
  { id:'17', name:'Temporal', website:'https://temporal.io', description:'Open source workflow orchestration platform for distributed applications.', stage:'Series B', sector:'Developer Tools', geography:'San Francisco, CA', founded:2019, employees:'201-500', tags:['workflow','orchestration','distributed-systems'] },
  { id:'18', name:'Cal.com', website:'https://cal.com', description:'Open source scheduling infrastructure — the Calendly alternative for developers.', stage:'Series A', sector:'Productivity', geography:'San Francisco, CA', founded:2021, employees:'11-50', tags:['scheduling','open-source','calendar'] },
  { id:'19', name:'Modal', website:'https://modal.com', description:'Serverless cloud platform for running Python code — ML workloads and batch jobs.', stage:'Series A', sector:'Developer Tools', geography:'New York, NY', founded:2021, employees:'11-50', tags:['serverless','python','ml-infrastructure'] },
  { id:'20', name:'Langchain', website:'https://langchain.com', description:'Framework for developing applications powered by language models and LLM agents.', stage:'Series A', sector:'AI / ML', geography:'San Francisco, CA', founded:2022, employees:'51-200', tags:['llm','ai-framework','agents'] },
]

export const MOCK_SIGNALS: Record<string, TimelineSignal[]> = {
  '1': [
    { id:'s1', date:'2024-03-01', type:'funding', title:'Series D Announced', description:'$150M Series D led by Accel at $3.25B valuation.' },
    { id:'s2', date:'2024-01-15', type:'product', title:'Next.js 14 Released', description:'Major release with partial pre-rendering and improved caching.' },
    { id:'s3', date:'2023-11-20', type:'hiring', title:'Engineering Hiring Surge', description:'50+ open engineering roles posted across infra and product teams.' },
  ],
  '2': [
    { id:'s1', date:'2024-02-10', type:'product', title:'Linear AI Launch', description:'AI-powered issue writing and project summarization shipped.' },
    { id:'s2', date:'2023-08-15', type:'funding', title:'Series B Close', description:'$35M Series B raised to expand enterprise offerings.' },
  ],
}

export const SECTORS = ['AI / ML','Analytics','Data Infrastructure','Developer Tools','Fintech','HR Tech','Productivity','Security']
export const STAGES = ['Pre-Seed','Seed','Series A','Series B','Series C','Growth']
export const EMPLOYEE_RANGES = ['1-10','11-50','51-200','201-500','501-1000','1001+']
