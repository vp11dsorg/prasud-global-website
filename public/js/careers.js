const CAREERS = [
 {
  "slug": "cyber-defence-analyst",
  "title": "Cyber Defence Analyst",
  "official": "Cybersecurity specialists",
  "stack": "SIEM \u00b7 EDR \u00b7 AWS / Azure IAM \u00b7 Linux \u00b7 Firewalls \u00b7 Zero-trust",
  "overview": "Protect our clients' cloud, network, and identity systems. You will watch security alerts, investigate what is real, and stop incidents before they spread.",
  "must": [
   "Monitor security alerts and logs, and investigate anomalies",
   "Run incident response playbooks and contain incidents",
   "Set up and maintain access controls, firewalls, and VPNs",
   "Run vulnerability scans and fix the gaps they find",
   "Write incident reports and keep security records up to date"
  ],
  "nice": [
   "Container security experience",
   "NIST, ISO, or CIS framework knowledge",
   "Scripting in Python or Bash"
  ]
 },
 {
  "slug": "business-technology-consultant",
  "title": "Business Technology Consultant",
  "official": "Business systems specialists",
  "stack": "REST / GraphQL APIs \u00b7 SaaS / ERP / CRM \u00b7 SQL \u00b7 BI tools \u00b7 Jira",
  "overview": "Turn what a client business needs into systems that work. You will talk to clients, write clear specifications, and test that what was built does what was asked.",
  "must": [
   "Work with clients to scope system changes and write specifications",
   "Map business processes and recommend better ways of working",
   "Write test cases and run system, integration, and user acceptance tests",
   "Support clients through rollout and after launch"
  ],
  "nice": [
   "ERP or CRM implementation experience",
   "Data modelling or workflow automation",
   "Experience with Indian SMB clients"
  ]
 },
 {
  "slug": "data-platform-engineer",
  "title": "Data Platform Engineer",
  "official": "Database analysts and data administrators",
  "stack": "PostgreSQL \u00b7 MySQL \u00b7 Snowflake \u00b7 BigQuery \u00b7 SQL \u00b7 ETL pipelines",
  "overview": "Build and run the data platforms our clients report from. You will design databases, keep queries fast, and make sure the numbers can be trusted.",
  "must": [
   "Design and build database schemas and data models",
   "Write and tune SQL, procedures, and queries",
   "Build and maintain ETL pipelines",
   "Monitor database performance and fix slow workloads",
   "Enforce data governance, access rules, and naming standards"
  ],
  "nice": [
   "Data warehousing or lakehouse experience",
   "dbt or data catalog tools",
   "Experience with large Indian retail or finance data"
  ]
 },
 {
  "slug": "platform-software-engineer",
  "title": "Platform Software Engineer",
  "official": "Computer systems developers and programmers",
  "stack": "C / C++ / Rust / Go / Python \u00b7 Linux \u00b7 Git \u00b7 CI/CD",
  "overview": "Build the core software that other software stands on \u2014 runtimes, tools, and internal platforms that must be fast and reliable.",
  "must": [
   "Write, test, and maintain system-level and utility code",
   "Debug performance and memory problems at runtime",
   "Refactor existing code to fix defects and improve stability",
   "Write technical documentation and runbooks"
  ],
  "nice": [
   "Operating systems or networking internals",
   "Profiling and diagnostics tools",
   "Open-source contributions"
  ]
 },
 {
  "slug": "product-software-engineer",
  "title": "Product Software Engineer",
  "official": "Software developers and programmers",
  "stack": "TypeScript / JavaScript \u00b7 Python / Java / Go \u00b7 REST / GraphQL \u00b7 Cloud",
  "overview": "Ship software people use every day. You will build features end to end \u2014 from the API to the screen \u2014 and keep them running in production.",
  "must": [
   "Build and test application features for web and mobile products",
   "Turn product requirements into clean, modular code",
   "Debug production issues and improve performance",
   "Write documentation and review other engineers' code"
  ],
  "nice": [
   "Full-stack experience with React and Node.js",
   "Automated testing and CI/CD",
   "Experience shipping to Indian users at scale"
  ]
 },
 {
  "slug": "frontend-experience-engineer",
  "title": "Frontend Experience Engineer",
  "official": "Web developers and programmers",
  "stack": "HTML5 \u00b7 CSS3 \u00b7 JavaScript / TypeScript \u00b7 React / Next.js \u00b7 APIs",
  "overview": "Build fast, accessible web experiences that Indian users love on any phone. You will turn designs into working pages and keep them fast.",
  "must": [
   "Build responsive web applications and integrate APIs",
   "Run performance, accessibility, and security checks",
   "Keep Core Web Vitals green and pages fast on mobile data",
   "Work with designers and backend engineers on new features"
  ],
  "nice": [
   "Next.js or Vue experience",
   "Design systems or component libraries",
   "Web performance optimisation"
  ]
 }
]

$(function(){
  function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
  function showDetail(slug){
    var c = CAREERS.find(function(x){ return x.slug===slug; }); if(!c) return;
    var html = '<p class="kicker">'+esc(c.official)+'</p><h2>'+esc(c.title)+'</h2>'
      + '<p>'+esc(c.overview)+'</p>'
      + '<p><b>Main stack:</b> '+esc(c.stack)+'</p>'
      + '<h3>Must-have</h3><ol class="num">'+c.must.map(function(m){ return '<li>'+esc(m)+'</li>'; }).join('')+'</ol>'
      + '<h3>Nice-to-have</h3><ul class="plain">'+c.nice.map(function(m){ return '<li>'+esc(m)+'</li>'; }).join('')+'</ul>'
      + '<p><b>Only selected candidates will be contacted.</b></p>'
      + '<p><a class="btn" href="#applyForm" data-apply="'+esc(c.slug)+'">Apply for this role</a></p>';
    $('#jobDetail').html(html);
    $('#arole').val(c.slug);
    $('#jobList button').removeClass('on');
    $('#jobList button[data-role="'+slug+'"]').addClass('on');
  }
  window.CAREERS_SHOW = showDetail;
  $('#jobList button').on('click', function(){ showDetail($(this).data('role')); });
  function filterJobs(){
    var f = $('#jobFilter').val(), q = ($('#jobSearch').val()||'').toLowerCase();
    $('#jobList button').each(function(){
      var okCat = f==='all' || $(this).data('cat')===f;
      var okQ = !q || ($(this).data('title')||'').toLowerCase().indexOf(q) !== -1;
      $(this).toggle(okCat && okQ);
    });
  }
  $('#jobFilter').on('change', filterJobs);
  $('#jobSearch').on('input', filterJobs);
  $('#applyForm').on('submit', function(e){
    if(this.action.indexOf('SAMPLE_FORM_ID') !== -1){ e.preventDefault();
      $('#formNote').text('Sample mode — this was NOT sent. The real form endpoint is not set up yet.'); }
  });
  // Show the first role on load.
  var first = $('#jobList button:visible').first();
  if(first.length) showDetail(first.data('role'));
});
