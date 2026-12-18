// Edit your details here. Empty values are hidden or show a note.
export const profile={name:'Chaitali Pednekar',title:'Full Stack Developer',email:'chaitalip585@gmail.com',phone:'+91 7020337713',linkedin:'https://linkedin.com/in/chaitalipednekar',resume:'',location:'Mumbai, Maharashtra',github:'https://github.com/chaitalip32'};
export const certifications=[
{name:'Software Testing',date:'NPTEL, Oct 2025'},
{name:'API Beginner Learning Path',date:'Postman, Aug 2025'},
{name:'Programming in Java',date:'NPTEL, Apr 2025'}];
const g='https://github.com/chaitalip32/';
export const projects=[
{name:'Customer Churn Analysis',cat:'Python',icon:'📉',c:['#0F5E9C','#14B8A6'],date:'Oct – Nov 2026',text:'A Python analysis of customer churn patterns, joining customer, subscription and support data from SQLite.',points:['Cleaned data and engineered churn flags, tenure and risk categories.','Measured 28.57% churn, 71.43% retention, ARPU and revenue at risk.','Found 60% churn on the Basic plan against 14.29% on Premium.','Studied geography and support escalations, with charts of the findings.'],tech:['Python','Pandas','NumPy','SQLite','Matplotlib','Seaborn']},
{name:'Leave Management System',cat:'.NET',icon:'🗓️',c:['#4338CA','#7C6CF0'],repo:'LeaveManagementSystem',text:'A leave workflow with employee, manager, HR and admin modules: half-day to multi-day requests, two-level approval, balances and email updates.',tech:['ASP.NET Web Forms','C#','ADO.NET','SQL Server','Bootstrap']},
{name:'Expense Tracker',cat:'Full stack',icon:'📊',c:['#0B7A6E','#19C3A6'],repo:'Expense-Tracker',live:'https://expense-tracker-bw0f.onrender.com/',text:'Record and manage expenses behind a JWT login, with REST APIs, daily, monthly and yearly summaries, category views and charts.',tech:['MongoDB','Express.js','React','Node.js','JWT']},
{name:'Privacy Guardian',cat:'Python',icon:'🛡️',c:['#2F4F1A','#6E9B3A'],repo:'privacy-guadian',text:'Checks passwords against Pwned Passwords and emails against sample breach data, scans PDF or Word files for personal details, and reviews privacy policies for risks.',tech:['Python','Streamlit','Requests','BeautifulSoup','pdfplumber','PyPDF2','python-docx','HTML','CSS']},
{name:'AuraStay Luxe Booking',cat:'Web',icon:'🏨',c:['#9A5B13','#E9A23B'],repo:'aurastay-luxe-booking',text:'A tour guide and luxury stay booking website.',tech:[]},
{name:'Alumni Gyan Setu',cat:'.NET',icon:'🎓',c:['#4B286D','#9B5FC0'],repo:'AluminiWebsite',text:'An alumni network site with registration, login, a members page, events and news, email sending and an admin dashboard.',tech:['ASP.NET Web Forms','C#','SQL Server','Bootstrap']},
{name:'Lawlens',cat:'Full stack',icon:'⚖️',c:['#8F2440','#E0566F'],repo:'Lawlens',text:'A legal help platform: file and track FIRs, get AI suggestions on legal sections, find nearby police stations, store documents in a digital locker and learn your rights.',tech:['React','Node.js','Express.js','MongoDB','JWT','Leaflet','Llama API','Nodemailer']},
{name:'Smart Agriculture API',cat:'API',icon:'🌱',c:['#3F6212','#84A927'],repo:'Smart-Agriculture-API',text:'An API project for smart agriculture.',tech:[]},
{name:'Random Number Guessing Game',cat:'Python',icon:'🎲',c:['#1D4E89','#3F8EDB'],repo:'random-number-guessing-game',text:'A command-line game: guess a number from 1 to 100 in seven tries, with high or low hints, input checks and unit tests.',tech:['Python','unittest']}
].map(p=>({...p,url:p.repo&&g+p.repo}));
export const education=[
['2024 – 2026','Master of Computer Applications (MCA)',"DES's NMITD, Dadar, University of Mumbai",'85.64%'],
['2021 – 2024','B.Sc. Information Technology','M. L. Dahanukar College of Commerce, Vile Parle','CGPA 9.02'],
['2021','HSC, Maharashtra State Board','Smt. N.S. Pantwalawalkar Junior College, Devgad','72.67%']];
