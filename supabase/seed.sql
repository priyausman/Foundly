-- OPTIONAL demo data: 5 demo founders and 6 startup posts so the feed is not empty.
-- Run AFTER schema.sql. These demo users cannot sign in; they only own the sample posts.
-- If the first INSERT gives an error on your Supabase version, skip this file.
insert into auth.users (id, instance_id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, recovery_token, email_change_token_new, email_change)
values
('11111111-1111-1111-1111-111111111101','00000000-0000-0000-0000-000000000000','authenticated','authenticated','hassan@demo.foundly.test','',now(),'{"provider":"google","providers":["google"]}','{"full_name":"Hassan Ali"}',now(),now(),'','','',''),
('11111111-1111-1111-1111-111111111102','00000000-0000-0000-0000-000000000000','authenticated','authenticated','sara@demo.foundly.test','',now(),'{"provider":"google","providers":["google"]}','{"full_name":"Sara Khan"}',now(),now(),'','','',''),
('11111111-1111-1111-1111-111111111103','00000000-0000-0000-0000-000000000000','authenticated','authenticated','bilal@demo.foundly.test','',now(),'{"provider":"google","providers":["google"]}','{"full_name":"Bilal Ahmed"}',now(),now(),'','','',''),
('11111111-1111-1111-1111-111111111104','00000000-0000-0000-0000-000000000000','authenticated','authenticated','ayesha@demo.foundly.test','',now(),'{"provider":"github","providers":["github"]}','{"full_name":"Ayesha Noor"}',now(),now(),'','','',''),
('11111111-1111-1111-1111-111111111105','00000000-0000-0000-0000-000000000000','authenticated','authenticated','usman@demo.foundly.test','',now(),'{"provider":"github","providers":["github"]}','{"full_name":"Usman Raza"}',now(),now(),'','','','')
on conflict (id) do nothing;

update public.profiles set bio='Backend developer building tools for schools.', experience='Experienced', skills=array['Web','Backend'], weekly_hours=25, investment_capacity=50000, whatsapp='+920000000001' where id='11111111-1111-1111-1111-111111111101';
update public.profiles set bio='Product designer with 3 shipped mobile apps.', experience='Experienced', skills=array['UI/UX','Branding'], weekly_hours=15, investment_capacity=0, whatsapp='+920000000002' where id='11111111-1111-1111-1111-111111111102';
update public.profiles set bio='Runs social media for local brands.', experience='Beginner', skills=array['Social Media','Content'], weekly_hours=20, investment_capacity=10000, whatsapp='' where id='11111111-1111-1111-1111-111111111103';
update public.profiles set bio='Business student, strong in sales and operations.', experience='Student', skills=array['Sales','Operations'], weekly_hours=12, investment_capacity=0, whatsapp='+920000000004' where id='11111111-1111-1111-1111-111111111104';
update public.profiles set bio='Full-stack student learning AI.', experience='Student', skills=array['Web','AI','Mobile'], weekly_hours=18, investment_capacity=0, whatsapp='+920000000005' where id='11111111-1111-1111-1111-111111111105';

insert into public.posts (owner_id, startup_name, idea, stage, roles_needed, hours_per_week, investment, equity, location, ai_summary) values
('11111111-1111-1111-1111-111111111101','FeeBook','Tracks school fees and sends reminders to parents on WhatsApp.','Prototype','[{"category":"Design","role":"Product Designer","skills":["UI/UX","Branding"]},{"category":"Business","role":"Sales Lead","skills":["Sales"]}]',15,25000,15,'Karachi','Fee tracking and reminders for private schools.'),
('11111111-1111-1111-1111-111111111104','Kisan Connect','Connects small farmers directly to city buyers with fair prices.','Idea','[{"category":"Technology","role":"Mobile Developer","skills":["Mobile","Backend"]},{"category":"Marketing","role":"Growth Marketer","skills":["Social Media"]}]',20,0,20,'Hyderabad','A direct marketplace for farmers and buyers.'),
('11111111-1111-1111-1111-111111111101','HalalBite','Verified home chefs deliver lunch to students and offices.','Launched','[{"category":"Design","role":"Video Creator","skills":["Video"]},{"category":"Marketing","role":"SEO Specialist","skills":["SEO","Social Media"]}]',8,0,8,'Lahore','Home-cooked lunch delivery with verified chefs.'),
('11111111-1111-1111-1111-111111111102','DocuDesk','AI that explains rent and job contracts in simple Urdu.','Prototype','[{"category":"Technology","role":"AI Engineer","skills":["AI","Web"]},{"category":"Legal","role":"Legal Advisor","skills":["Contracts"]}]',12,50000,18,'Remote','Plain-language contract explainer.'),
('11111111-1111-1111-1111-111111111103','ShaadiPlan','Budget and vendor planner for wedding families.','Idea','[{"category":"Technology","role":"Web Developer","skills":["Web"]},{"category":"Finance","role":"Finance Partner","skills":["Accounting"]}]',10,0,12,'Islamabad','Wedding budget and vendor planning.'),
('11111111-1111-1111-1111-111111111105','Matric Mentor','Short video lessons and past papers for matric students, in Urdu.','Idea','[{"category":"Design","role":"UI/UX Designer","skills":["UI/UX","Branding"]},{"category":"Marketing","role":"Content Lead","skills":["Content","Social Media"]}]',10,0,10,'Remote','Urdu video lessons and past papers for matric students.');
