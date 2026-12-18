export const site = {
 name:'Zelalem B. Bogale', title:'Data Engineer | Data Analyst | Machine Learning',
 headline:'Turning complex data into systems that drive decisions.',
 intro:'I build reliable data pipelines, analytical products, and machine learning workflows that make data useful at scale.',
 location:'Addis Ababa, Ethiopia',timezone:'UTC+3 | Remote worldwide',
 email:'zemberhanu@gmail.com', linkedin:'https://www.linkedin.com/in/zelalem-b-bogale',github:'https://github.com/ZelaBerh',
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
  {text:'Reconcile national budget, satellite and investment data across sources. Contributed analysis of $828.37M in government space budgets and three forecasts through 2030 to the ',link:{label:'African Space Industry Annual Report 2026',url:'https://spaceinafrica.com/product/african-space-industry-annual-report-2026/'},after:'.'}
 ]},
 {role:'Sustainability Data Engineer',company:'Hydrus AI Inc.',url:'https://hydrus.ai/',mode:'Remote, USA',period:'Feb 2025 - Oct 2026',details:[
  {text:'Developed workforce demographic metrics for New York Life. Reconciled preliminary results against source snapshots and identified the historical data needed to calculate new-hire and attrition metrics.'},
  {text:'Built SQL-based calculation and validation workflows for enterprise reporting. Developed Power BI dashboards and reporting KPIs for New York Life, MCH Group (Art Basel) and Ultragenyx.'},
  {text:'Documented platform data and calculation workflows to help users trace source data, review calculation steps and reproduce reporting outputs.'}
 ]},
 {role:'Data and LLM Engineer (Contract)',company:'Turing',url:'https://www.turing.com/',mode:'Remote, USA',period:'Jun 2023 - Jul 2025',details:[
  {text:'Built SQL and Databricks analytics workflows, Python forecasting models and interactive Power BI reports for decision support.'},
  {text:'Prepared structured datasets and repeatable benchmark checks for LLM evaluation. Analyzed errors in model reasoning and execution.'}
 ]},
 {role:'Head of Business Intelligence & Machine Learning',company:'A2SV',url:'https://www.a2sv.org/',mode:'Hybrid',period:'Oct 2019 - Jan 2023',details:[
  {text:'Led an 11-person BI team and coordinated analytical requirements and delivery across functions. Used Tableau and Google Analytics to assess product and organizational performance.'}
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
