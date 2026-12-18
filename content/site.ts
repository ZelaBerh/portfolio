export const site = {
 name:'Zelalem B. Bogale', title:'Data Engineer | Data Analyst | Machine Learning',
 headline:'Turning complex data into systems that drive decisions.',
 intro:'I build reliable data pipelines, analytical products, and machine learning workflows that make data useful at scale.',
 location:'Addis Ababa, Ethiopia',timezone:'UTC+3 | Remote worldwide',
 email:'zemberhanu@gmail.com', linkedin:'https://www.linkedin.com/in/zelalem-b-bogale',github:'https://github.com/ZelaBerh', telegram:'https://t.me/ZolaB', telegramUsername:'@ZolaB',
 url:'https://zelalem-b-bogale-portfolio.vercel.app',
 cv:'/cv',languages:['English','Amharic','French'],
 about:'My work sits at the intersection of data engineering, business intelligence, and applied machine learning. My engineering background shaped how I approach data and machine learning: as connected systems that must be designed, tested and understood end to end. My MBA adds a business lens to those technical decisions.',
 education:[{degree:'MBA, Big Data and Business Intelligence',school:'American College of Technology, Ethiopia'},{degree:'BSc, Engineering',school:'École Centrale de Nantes, France'}],
 navigation:[{label:'Expertise',href:'/#expertise'},{label:'Projects',href:'/#work'},{label:'Experience',href:'/#experience'},{label:'CV',href:'/cv'},{label:'Contact',href:'/#contact'}]
};
export const pillars=[
 {id:'engineering',label:'Data Engineering',summary:'Scalable pipelines and reliable data platforms.',skills:['Python','SQL','Databricks','Spark','dbt','ETL/ELT','Data modeling','PostgreSQL','MySQL','BigQuery','Docker','GCP','AWS']},
 {id:'analytics',label:'Data Analysis',summary:'Decision-ready metrics and executive dashboards.',skills:['Power BI','DAX','Tableau','Looker Studio','Excel','Google Analytics','Statistical analysis','Microsoft Fabric']},
 {id:'ml',label:'Machine Learning',summary:'Models designed for measurable business value.',skills:['Pandas','NumPy','scikit-learn','R','ARIMA','Predictive modeling','FastAPI','LLM evaluation']}
];
export type ExperienceDetail = { text: string; link?: { label: string; url: string }; after?: string };
export const experience: { role: string; company: string; url: string; mode: string; period: string; details: ExperienceDetail[] }[] = [
 {role:'Analyst',company:'Space in Africa',url:'https://spaceinafrica.com/',mode:'Remote',period:'Mar 2026 - Present',details:[
  {text:'Reconcile national space budgets, satellite data and investment figures across sources, resolving discrepancies to build consistent datasets for industry analysis.'},
  {text:'Analyzed $828.37M in government space budgets to support evidence-based assessment of African space-sector spending.'},
  {text:'Contributed three forecasts through 2030 to the ',link:{label:'African Space Industry Annual Report 2026',url:'https://spaceinafrica.com/product/african-space-industry-annual-report-2026/'},after:', helping contextualize the sector’s future growth.'}
 ]},
 {role:'Sustainability Data Engineer',company:'Hydrus AI Inc.',url:'https://hydrus.ai/',mode:'Remote, USA',period:'Feb 2025 - Oct 2026',details:[
  {text:'Developed workforce demographic metrics for New York Life, reconciling preliminary results against source snapshots and identifying historical records required for reliable new-hire and attrition calculations.'},
  {text:'Built SQL-based calculation and validation workflows for enterprise reporting, alongside Power BI dashboards and reporting KPIs for New York Life, MCH Group (Art Basel) and Ultragenyx.'},
  {text:'Documented platform data and calculation workflows to help users trace source data, review calculation steps and reproduce reporting outputs.'}
 ]},
 {role:'Data and LLM Engineer (Contract)',company:'Turing',url:'https://www.turing.com/',mode:'Remote, USA',period:'Jun 2023 - Jul 2025',details:[
  {text:'Built SQL and Databricks analytics workflows to prepare structured datasets for analysis and decision support.'},
  {text:'Developed Python forecasting models and interactive Power BI reports to make analytical results accessible and support planning.'},
  {text:'Prepared structured evaluation datasets and repeatable benchmark checks for large language models, analyzing errors in model reasoning and execution.'}
 ]},
 {role:'Head of Business Intelligence & Machine Learning',company:'A2SV',url:'https://www.a2sv.org/',mode:'Hybrid',period:'Oct 2019 - Jan 2023',details:[
  {text:'Led an 11-person business intelligence team, coordinating analytical delivery and supporting collaboration across functions.'},
  {text:'Worked with cross-functional stakeholders to translate analytical requirements into reporting and performance assessment priorities.'},
  {text:'Used Tableau and Google Analytics to assess product and organizational performance, translating data into insights for decision-making.'}
 ]}
];
export const certifications=['Power BI for Data Analysts','Python Data Analysis','SQL: Data Reporting and Analysis','R for Data Science','Google Analytics','Agile Foundations','Atlassian Agile Project Management','Google Project Management Professional Certificate'];

export const awards=[
 {year:'2025',name:'MBA Gold Medal',issuer:'American College of Technology',context:'Graduated with highest honours in Big Data & Business Intelligence.',theme:'DATA & BUSINESS INTELLIGENCE'},
 {year:'2024',name:'Invited Speaker · GITEX Africa',issuer:'GITEX Africa',context:'Invited speaker on technology innovation and emerging technologies.',theme:'TECHNOLOGY COMMUNICATION'},
 {year:'2026',name:'Emerging Space Leaders Grant Awardee',issuer:'International Astronautical Federation',context:'International leadership grant awarded in 2026.',theme:'RESEARCH & LEADERSHIP'},
 {year:'2024',name:'Italian Space Agency Fellowship',issuer:'Italian Space Agency',context:'Selected for the Italian Space Agency fellowship in 2024.',theme:'SYSTEMS THINKING'},
 {year:'2023',name:'African Space Leader Award',issuer:'African professional leadership recognition',context:'Awarded in recognition of leadership in Africa’s space sector.',theme:'TECHNICAL LEADERSHIP'}
];
