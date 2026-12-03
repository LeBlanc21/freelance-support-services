import os, json, html
NAME = 'FSS Team'
DOM = 'https://freelance-support-services.vercel.app'
EMAIL = '[your@email.com]'
FORM = 'https://formspree.io/f/mrpqnyly'
I = 'M4 6h16M4 12h16M4 18h10'
S = [('Virtual Assistance',
         'Dependable day-to-day support so you can focus on growing your business.',
         'Inbox and calendar management|Scheduling and reminders|Research and summaries|Document preparation',
         'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0'),
     ('Social Media Management',
         'Consistent, on-brand presence across your social channels.',
         'Content calendars|Post scheduling|Community replies|Basic performance reports',
         'M4 5h16v11H9l-5 4z'),
     ('Graphic Design',
         'Clean, purposeful visuals that make your brand look credible.',
         'Social media graphics|Presentations and flyers|Brand-consistent layouts|Print-ready exports',
         'M12 3l9 9-9 9-9-9z'),
     ('Video Editing',
         'Polished edits that keep viewers watching.',
         'Cutting and pacing|Captions and subtitles|Audio cleanup|Social-format exports',
         'M4 5h12v14H4zM16 10l5-3v10l-5-3'),
     ('Content Moderation',
         'Safe, respectful online spaces for your community.',
         'Comment and post review|Guideline enforcement|Escalation reports|Spam filtering',
         'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z'),
     ('Customer Support',
         'Friendly, accurate responses that keep customers coming back.',
         'Email and chat support|Ticket handling|FAQ and macro writing|Issue follow-up',
         'M4 12a8 8 0 0 1 16 0v5h-4v-5M4 12v5h4'),
     ('Cold Calling',
         'Respectful, well-prepared outreach to start new conversations.',
         'Call scripts|Lead outreach|Appointment setting|Call logging',
         'M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2'),
     ('Data Entry',
         'Fast, careful data handling you can trust.',
         'Spreadsheet entry|Database updates|Data cleaning|Accuracy checks',
         'M4 4h16v16H4zM4 10h16M10 4v16'),
     ('Administrative Support',
         'Organized back-office help that keeps operations running.',
         'File organization|Records management|Report formatting|Coordination and follow-ups',
         'M6 3h9l3 3v15H6zM9 11h6M9 15h6')]
FAQ = [('What services do you offer?',
         'I offer nine services: virtual assistance, social media management, graphic design, video editing, content moderation, customer support, cold calling, data entry and administrative support.'),
     ('What is your availability?',
         '[Add your working days, hours and time zone here.] Message me with your project and I will confirm availability.'),
     ('How do we communicate?',
         'Mainly by email, with chat or video calls when helpful. [Add your preferred platforms.]'),
     ('What do you need to start a project?',
         'A short brief with your goals, deadline, preferred tools and any brand or access details.'),
     ('How long does a project take?',
         'It depends on scope. I give a realistic timeline after our consultation, before work begins.'),
     ('How many revisions are included?',
         '[Set your revision policy here.] Revisions are agreed in the project plan.'),
     ('Can we work together long term?',
         'Yes. I take one-off projects and ongoing support.'),
     ('How does payment work?',
         '[Add your rates, accepted payment methods and invoicing terms.] Everything is agreed in writing before work starts.')]
STEPS = [('Initial Consultation',
         'We discuss your goals, needs and timeline.'),
     ('Project Planning',
         'I outline scope, deliverables, schedule and costs.'),
     ('Execution',
         'I do the work with close attention to detail.'),
     ('Review and Communication',
         'You get updates and can request changes.'),
     ('Delivery and Support',
         'I deliver final files and stay available for questions.')]
NAV = [('about',
         'About'),
     ('services',
         'Services'),
     ('qualifications',
         'Qualifications'),
     ('how-i-work',
         'How I Work'),
     ('faq',
         'FAQ')]

def ic(d):
    return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="%s"/></svg>' % d

def card(i,
     s):
    return '<article class="card rv">%s<h3>%s</h3><p>%s</p><ul>%s</ul><a class="link" href="contact.html?service=%s">Inquire about this service →</a></article>' % (ic(s[3]),
     s[0],
     s[1],
     ''.join(('<li>%s</li>' % t for t in s[2].split('|'))),
     s[0].replace(' ',
         '+'))

def hero(h,
     p):
    return '<section class="ph"><div class="wrap"><h1 class="rv">%s</h1><p class="rv lead">%s</p></div></section>' % (h,
     p)
