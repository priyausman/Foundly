export const CATS={Technology:['Web','Mobile','AI','Backend'],Design:['UI/UX','Branding','Video'],Marketing:['Social Media','SEO','Content'],Business:['Sales','Operations','Strategy'],Finance:['Accounting','Fundraising'],Legal:['Contracts','Registration']};
export const LOCATIONS=['Remote','Karachi','Hyderabad','Lahore','Islamabad'];
const R=(category,role,skills)=>({category,role,skills});
const U=(id,name,bio,experience,skills,weeklyHours,investmentCapacity,isVerified)=>({id,name,bio,experience,skills,weeklyHours,investmentCapacity,isVerified,linkedinUrl:'',githubUrl:'',whatsapp:'+92000000000'+id.slice(1)});
export const users=[
U('u1','Hassan Ali','Backend developer building tools for schools.','Experienced',['Web','Backend'],25,50000,true),
U('u2','Sara Khan','Product designer with 3 shipped mobile apps.','Experienced',['UI/UX','Branding'],15,0,true),
U('u3','Bilal Ahmed','Runs social media for local brands.','Beginner',['Social Media','Content'],20,10000,false),
U('u4','Ayesha Noor','Business student, strong in sales and operations.','Student',['Sales','Operations'],12,0,true),
U('u5','Usman Raza','Full-stack student learning AI.','Student',['Web','AI','Mobile'],18,0,true)];
export const seedPosts=[
{id:'p1',ownerId:'me',startupName:'Matric Mentor',idea:'Short video lessons and past papers for matric students, in Urdu.',stage:'Idea',rolesNeeded:[R('Design','UI/UX Designer',['UI/UX','Branding']),R('Marketing','Content Lead',['Content','Social Media'])],hoursPerWeek:10,investment:0,equity:10,location:'Remote',aiSummary:'Urdu video lessons and past papers for matric students.'},
{id:'p2',ownerId:'u1',startupName:'FeeBook',idea:'Tracks school fees and sends reminders to parents on WhatsApp.',stage:'Prototype',rolesNeeded:[R('Design','Product Designer',['UI/UX','Branding']),R('Business','Sales Lead',['Sales'])],hoursPerWeek:15,investment:25000,equity:15,location:'Karachi',aiSummary:'Fee tracking and reminders for private schools.'},
{id:'p3',ownerId:'u4',startupName:'Kisan Connect',idea:'Connects small farmers directly to city buyers with fair prices.',stage:'Idea',rolesNeeded:[R('Technology','Mobile Developer',['Mobile','Backend']),R('Marketing','Growth Marketer',['Social Media'])],hoursPerWeek:20,investment:0,equity:20,location:'Hyderabad',aiSummary:'A direct marketplace for farmers and buyers.'},
{id:'p4',ownerId:'u1',startupName:'HalalBite',idea:'Verified home chefs deliver lunch to students and offices.',stage:'Launched',rolesNeeded:[R('Design','Video Creator',['Video']),R('Marketing','SEO Specialist',['SEO','Social Media'])],hoursPerWeek:8,investment:0,equity:8,location:'Lahore',aiSummary:'Home-cooked lunch delivery with verified chefs.'},
{id:'p5',ownerId:'u2',startupName:'DocuDesk',idea:'AI that explains rent and job contracts in simple Urdu.',stage:'Prototype',rolesNeeded:[R('Technology','AI Engineer',['AI','Web']),R('Legal','Legal Advisor',['Contracts'])],hoursPerWeek:12,investment:50000,equity:18,location:'Remote',aiSummary:'Plain-language contract explainer.'},
{id:'p6',ownerId:'u3',startupName:'ShaadiPlan',idea:'Budget and vendor planner for wedding families.',stage:'Idea',rolesNeeded:[R('Technology','Web Developer',['Web']),R('Finance','Finance Partner',['Accounting'])],hoursPerWeek:10,investment:0,equity:12,location:'Islamabad',aiSummary:'Wedding budget and vendor planning.'}];
export const seedRequests=[
{id:'r1',postId:'p1',applicantId:'u2',message:'Hi! I design mobile apps and love education products. I can give 15 hours a week.',status:'pending'},
{id:'r2',postId:'p1',applicantId:'u3',message:'I manage social media for brands and can grow your first 1,000 students.',status:'pending'}];
