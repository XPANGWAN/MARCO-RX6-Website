(() => {
  "use strict";
  const translations = {
    en: {
      title:"MARCO RX6 — Official Download", description:"Download the official MARCO RX6 Android app. Choose the APK version that fits your device and get the latest release.",
      navLabel:"Main navigation",languageLabel:"Language",skipContent:"Skip to content",navExperience:"Home",navFeatures:"Features",navCommunity:"Community",navGetApp:"Download",navHome:"Home",navDownload:"Download",latestLabel:"LATEST RELEASE",recommendedLabel:"RECOMMENDED",officialFiles:"OFFICIAL RELEASE FILES",updatesKicker:"ALWAYS MOVING FORWARD",updatesTitle:"Stay up to date.",updatesText:"New improvements and fixes arrive with every release.",
      eyebrow:"THE OFFICIAL MARCO RX6 APP",previewLabel:"APP INTERFACE PREVIEW",previewWelcome:"WELCOME BACK",previewLibrary:"Your library",previewExplore:"EXPLORE",previewDownloads:"Downloads",previewManage:"Manage your files",previewCollection:"GAME COLLECTION",previewFavorites:"YOUR FAVORITES",previewHome:"HOME",previewSearch:"SEARCH",previewMore:"MORE",previewAndroid:"ANDROID",previewMadeFor:"MADE FOR GAMERS",previewAria:"Illustrative preview of the MARCO RX6 Android app",apkLabel:"ANDROID APPLICATION",universalName:"Universal APK",arm64Name:"ARM64 APK",arm32Name:"ARMv7 APK",heroTitle:"YOUR GAME WORLD.<br><span>ONE APP.</span>",heroDescription:"Your PlayStation collection, organised in one place. Get the official Android app below.",heroButton:"DOWNLOAD MARCO RX6",discoverButton:"DISCOVER MORE",officialLabel:"OFFICIAL MARCO RX6 DOWNLOAD",wolfCaption:"MARCO RX6 ANDROID APP",scrollCue:"SCROLL TO DOWNLOAD",
      experienceKicker:"01 / THE EXPERIENCE",experienceTitle:"YOUR GAMES.<br><span>YOUR SPACE.</span>",experienceText:"One place to organise your games, manage downloads and make the experience your own.",experienceSubtext:"Simple. Personal. Made for gamers.",
      featuresKicker:"02 / WHAT DEFINES US",featuresTitle:"EVERYTHING YOU<br><span>NEED.</span>",featuresIntro:"A focused gaming experience, without the clutter.",detailsKicker:"03 / INSIDE THE APP",detailsTitle:"MORE THAN A<br><span>GAME LIST.</span>",detailsIntro:"Everything you need to keep your gaming collection organised and your experience connected.",detailLibraryTitle:"A HOME FOR YOUR GAMES",detailLibraryText:"Keep your collection together, browse your library and make it easier to find what you want to play.",detailCoversTitle:"COVERS & CONTENT",detailCoversText:"Give your library a personal look with game artwork and organised details.",detailConnectTitle:"CONNECTED WORKFLOW",detailConnectText:"Use Google Drive and Blogger features to support your content and publishing workflow.",detailControlTitle:"YOUR SETTINGS, YOUR WAY",detailControlText:"Personalise the app experience and choose the options that suit your device and preferences.",featureLibraryTitle:"YOUR LIBRARY",featureLibraryText:"Organise your collection in one place.",featureDownloadsTitle:"SMART DOWNLOADS",featureDownloadsText:"Manage downloads with clear progress and status.",featurePersonalTitle:"BUILT AROUND YOU",featurePersonalText:"Make the interface feel like yours.",
      manifesto:"YOUR LIBRARY.<br><span>YOUR RULES.</span>",downloadKicker:"01 / OFFICIAL DOWNLOAD",downloadTitle:"CHOOSE YOUR<br><span>APK VERSION.</span>",downloadText:"Choose the APK that matches your Android device.",downloadButton:"FOLLOW OFFICIAL UPDATES",downloadNote:"APP DOWNLOAD DETAILS COMING SOON",
      communityKicker:"05 / STAY CONNECTED",communityTitle:"JOIN THE<br><span>PACK.</span>",communityText:"News, updates and community.",telegram:"TELEGRAM",youtube:"YOUTUBE",rights:"ALL RIGHTS RESERVED.",backTop:"BACK TO TOP ↑",backTopLabel:"Back to top",downloadLoading:"Checking the latest release…",downloadUnavailable:"Not available yet",universalDescription:"The recommended compatibility option for most supported Android phones.",arm64Description:"For modern Android phones using the 64-bit ARM architecture.",arm32Description:"For older Android phones using the 32-bit ARM architecture.",downloadHelp:"Not sure which version to choose? Universal APK is the simplest option.",allReleases:"Release history ↗",downloadError:"Downloads are temporarily unavailable. Please try again later."
    },
    ar: {
      title:"MARCO RX6 — التحميل الرسمي",description:"حمّل تطبيق MARCO RX6 الرسمي لنظام Android. اختر نسخة APK المناسبة لجهازك واحصل على أحدث إصدار.",
      navLabel:"القائمة الرئيسية",languageLabel:"اللغة",skipContent:"انتقل إلى المحتوى",navExperience:"الرئيسية",navFeatures:"المميزات",navCommunity:"المجتمع",navGetApp:"تحميل التطبيق",navHome:"الرئيسية",navDownload:"تحميل",latestLabel:"أحدث إصدار",recommendedLabel:"الخيار الموصى به",officialFiles:"ملفات الإصدار الرسمية",updatesKicker:"تحديثات مستمرة",updatesTitle:"ابقَ على اطلاع.",updatesText:"تحسينات وإصلاحات جديدة مع كل إصدار.",
      eyebrow:"التطبيق الرسمي لـ MARCO RX6",previewLabel:"معاينة واجهة التطبيق",previewWelcome:"مرحباً بعودتك",previewLibrary:"مكتبتك",previewExplore:"استكشف",previewDownloads:"التنزيلات",previewManage:"إدارة ملفاتك",previewCollection:"مكتبة الألعاب",previewFavorites:"ألعابك المفضلة",previewHome:"الرئيسية",previewSearch:"بحث",previewMore:"المزيد",previewAndroid:"أندرويد",previewMadeFor:"صُمّم للاعبين",previewAria:"معاينة توضيحية لتطبيق MARCO RX6 على أندرويد",apkLabel:"تطبيق أندرويد",universalName:"النسخة الشاملة APK",arm64Name:"نسخة ARM64",arm32Name:"نسخة ARMv7",heroTitle:"عالم ألعابك.<br><span>في تطبيق واحد.</span>",heroDescription:"اجمع ألعاب PlayStation في مكتبة واحدة، ونظّم مجموعتك وتابع تنزيلاتك بسهولة عبر تطبيق MARCO RX6 الرسمي لأندرويد.",heroButton:"تحميل MARCO RX6",discoverButton:"اكتشف المزيد",officialLabel:"التحميل الرسمي لـ MARCO RX6",wolfCaption:"تطبيق MARCO RX6 لنظام Android",scrollCue:"انتقل إلى التحميل",
      experienceKicker:"01 / التجربة",experienceTitle:"ألعابك.<br><span>مساحتك الخاصة.</span>",experienceText:"مكان واحد لتنظيم ألعابك وإدارة التنزيلات وتخصيص تجربتك كما تحب.",experienceSubtext:"بسيط. شخصي. صُنع للاعبين.",
      featuresKicker:"02 / ما يميزنا",featuresTitle:"كل ما<br><span>تحتاج إليه.</span>",featuresIntro:"تجربة ألعاب مركّزة، بعيداً عن الفوضى.",detailsKicker:"03 / داخل التطبيق",detailsTitle:"أكثر من مجرد<br><span>قائمة ألعاب.</span>",detailsIntro:"كل ما تحتاجه لتنظيم مكتبة ألعابك والحفاظ على تجربة مترابطة.",detailLibraryTitle:"مساحة لألعابك",detailLibraryText:"اجمع ألعابك في مكان واحد، وتصفح مكتبتك واعثر بسهولة على ما تريد تشغيله.",detailCoversTitle:"الأغلفة والمحتوى",detailCoversText:"امنح مكتبتك طابعاً شخصياً باستخدام صور الألعاب وتفاصيلها المنظمة.",detailConnectTitle:"أدوات متصلة",detailConnectText:"استفد من ميزات Google Drive وBlogger لدعم المحتوى وسير عمل النشر.",detailControlTitle:"إعداداتك بطريقتك",detailControlText:"خصص تجربة التطبيق واختر الخيارات المناسبة لجهازك وتفضيلاتك.",featureLibraryTitle:"مكتبتك",featureLibraryText:"نظّم مجموعتك في مكان واحد.",featureDownloadsTitle:"تنزيلات ذكية",featureDownloadsText:"تابع التنزيلات مع عرض واضح للتقدم والحالة.",featurePersonalTitle:"مصمم لك",featurePersonalText:"اجعل الواجهة تعكس أسلوبك.",
      manifesto:"مكتبتك.<br><span>قواعدك.</span>",downloadKicker:"01 / التحميل الرسمي",downloadTitle:"اختر نسخة<br><span>APK المناسبة.</span>",downloadText:"اختر ملف التثبيت المناسب لمعمارية هاتفك. وإذا لم تكن متأكداً، فالنسخة الشاملة هي الخيار الأسهل.",downloadButton:"تابع التحديثات الرسمية",downloadNote:"تفاصيل تحميل التطبيق قريباً",
      communityKicker:"05 / ابقَ على تواصل",communityTitle:"انضم إلى<br><span>القطيع.</span>",communityText:"الأخبار والتحديثات والمجتمع.",telegram:"تيليغرام",youtube:"يوتيوب",rights:"جميع الحقوق محفوظة.",backTop:"العودة إلى الأعلى ↑",backTopLabel:"العودة إلى الأعلى",downloadLoading:"جارٍ التحقق من أحدث إصدار…",downloadUnavailable:"غير متاح حالياً",universalDescription:"الخيار الأنسب لمعظم الهواتف؛ يوفر توافقاً واسعاً دون الحاجة إلى معرفة معمارية جهازك.",arm64Description:"للأجهزة الحديثة التي تعمل بمعمارية ARM ذات 64 بت.",arm32Description:"للأجهزة التي تعمل بمعمارية ARM ذات 32 بت.",downloadHelp:"لا تعرف أي نسخة تناسب هاتفك؟ اختر النسخة الشاملة؛ فهي الخيار الأسهل لمعظم المستخدمين.",allReleases:"سجل الإصدارات ↗",downloadError:"التنزيلات غير متاحة مؤقتاً. حاول مرة أخرى لاحقاً."
    }
  };
  const root=document.documentElement;
  function setLanguage(requested, refreshDownloads=true) {
    const lang=Object.prototype.hasOwnProperty.call(translations,requested)?requested:"en";
    const t=translations[lang];
    root.lang=lang;
    root.dir=lang==="ar"?"rtl":"ltr";
    root.classList.toggle("is-arabic",lang==="ar");
    document.title=t.title;
    document.querySelectorAll("[data-i18n]").forEach(el=>{
      const value=t[el.dataset.i18n];
      if(value===undefined)return;
      if(el.dataset.i18nHtml==="true")el.innerHTML=value;
      else el.textContent=value;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(el=>{
      const value=t[el.dataset.i18nAria];
      if(value)el.setAttribute("aria-label",value);
    });
    const desc=document.querySelector('meta[name="description"]');
    const ogDesc=document.querySelector('meta[property="og:description"]');
    const ogTitle=document.querySelector('meta[property="og:title"]');
    if(desc)desc.content=t.description;
    if(ogDesc)ogDesc.content=t.description;
    if(ogTitle)ogTitle.content=t.title;
    document.querySelectorAll(".language-button").forEach(btn=>{
      const active=btn.dataset.language===lang;
      btn.classList.toggle("is-active",active);
      btn.setAttribute("aria-pressed",String(active));
    });
    try{localStorage.setItem("marco-rx6-language",lang)}catch(error){}
    if(refreshDownloads && typeof loadDownloads==="function")loadDownloads();
  }
  document.addEventListener("click",event=>{
    if(event.target.closest('.download-link[aria-disabled="true"]')){
      event.preventDefault();
      return;
    }
    const languageButton=event.target.closest("[data-language]");
    if(languageButton){event.preventDefault();setLanguage(languageButton.dataset.language);return}
    const menuButton=event.target.closest(".menu-toggle");
    if(menuButton){
      const nav=document.querySelector(".main-nav");
      const open=nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded",String(open));
      menuButton.setAttribute("aria-label",open?(root.lang==="ar"?"إغلاق القائمة":"Close navigation"):(root.lang==="ar"?"فتح القائمة":"Open navigation"));
      return;
    }
    if(event.target.closest(".main-nav a")){
      const nav=document.querySelector(".main-nav");
      const toggle=document.querySelector(".menu-toggle");
      nav.classList.remove("open");
      if(toggle){toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label",root.lang==="ar"?"فتح القائمة":"Open navigation")}
    }
  });
  let initial="en";
  try{initial=localStorage.getItem("marco-rx6-language")||"en"}catch(error){}
  setLanguage(initial,false);

  // Load the latest stable release. If the Pages API is unavailable, fall back
  // to GitHub's public releases API so the download section never stays stale.
  let downloadLoading=false;
  let lastDownloadRefresh=Date.now();
  async function loadDownloads(){
    if(downloadLoading)return;
    downloadLoading=true;
    lastDownloadRefresh=Date.now();
    const cards=[...document.querySelectorAll(".download-card")];
    cards.forEach(card=>card.setAttribute("aria-busy","true"));
    const grid=document.getElementById("download-options");
    if(grid)grid.setAttribute("aria-busy","true");
    try{
    const meta=document.getElementById("release-meta");
    const releaseLink=document.getElementById("release-page-link");
    const lang=root.lang==="ar"?"ar":"en";
    const messages=lang==="ar"
      ?{loading:"جارٍ التحقق من أحدث إصدار…",error:"تعذر تحميل معلومات الإصدار حالياً.",size:"حجم الملف",version:"أحدث إصدار",published:"تاريخ الإصدار"}
      :{loading:"Checking the latest release…",error:"Release information is temporarily unavailable.",size:"File size",version:"Latest release",published:"Released"};
    if(meta)meta.textContent=messages.loading;

    let release=null;
    let source="pages";
    try{
      const response=await fetch("/api/update?ts="+Date.now(),{cache:"no-store",headers:{Accept:"application/json"}});
      if(response.ok){
        const data=await response.json();
        if(data&&data.versionName&&Array.isArray(data.assets))release=data;
      }
    }catch(error){}

    if(!release){
      source="github";
      try{
        const response=await fetch("https://api.github.com/repos/XPANGWAN/MARCO-RX6-RELEASES/releases/latest",{
          cache:"no-store",
          headers:{Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28"}
        });
        if(!response.ok)throw new Error("GitHub release lookup failed: "+response.status);
        const data=await response.json();
        if(!data||data.draft||data.prerelease||!data.tag_name||!Array.isArray(data.assets))throw new Error("No stable release");
        release={
          versionName:String(data.tag_name).replace(/^[vV]/,""),
          published_at:data.published_at||data.created_at||null,
          html_url:data.html_url,
          assets:data.assets.map(asset=>({
            name:asset.name,
            size:asset.size,
            downloadUrl:asset.browser_download_url,
            state:asset.state
          }))
        };
      }catch(error){
        if(meta)meta.textContent=messages.error;
        cards.forEach(card=>{
          const size=card.querySelector(".download-size");
          const link=card.querySelector(".download-link");
          if(size)size.textContent=lang==="ar"?"تعذر جلب بيانات الملف":"Unable to load file details";
          if(link){
            link.href="https://github.com/XPANGWAN/MARCO-RX6-RELEASES/releases/latest";
            link.classList.remove("is-disabled");
            link.removeAttribute("aria-disabled");
            const label=link.querySelector("span");
            if(label)label.textContent=lang==="ar"?"فتح صفحة الإصدارات":"Open releases";
          }
        });
        return;
      }
    }

    const variants=[
      {file:"app-universal-release.apk",route:"universal",index:0},
      {file:"app-arm64-v8a-release.apk",route:"arm64",index:1},
      {file:"app-armeabi-v7a-release.apk",route:"arm32",index:2}
    ];
    if(meta)meta.textContent=messages.version+" · "+release.versionName;
    if(releaseLink&&release.html_url)releaseLink.href=release.html_url;
    const releaseDate=document.getElementById("release-date");
    const dateValue=release.published_at||release.publishedAt||release.releaseDate||release.created_at||null;
    if(releaseDate){
      if(dateValue){
        const parsedDate=new Date(dateValue);
        if(!Number.isNaN(parsedDate.getTime())){
          const locale=lang==="ar"?"ar":"en";
          releaseDate.textContent=messages.published+" · "+new Intl.DateTimeFormat(locale,{year:"numeric",month:"short",day:"numeric"}).format(parsedDate);
          releaseDate.hidden=false;
        }else releaseDate.hidden=true;
      }else releaseDate.hidden=true;
    }

    variants.forEach(variant=>{
      const asset=release.assets.find(item=>item.name===variant.file&&(item.state===undefined||item.state==="uploaded"));
      const card=cards[variant.index];
      if(!card)return;
      const size=card.querySelector(".download-size");
      const link=card.querySelector(".download-link");
      if(asset){
        if(size)size.textContent=messages.size+" · "+formatBytes(asset.size);
        if(link){
          link.href=source==="github"&&asset.downloadUrl?asset.downloadUrl:"/download/"+variant.route;
          link.classList.remove("is-disabled");
          link.removeAttribute("aria-disabled");
          const label=link.querySelector("span");
          if(label)label.textContent=lang==="ar"?"تحميل النسخة":"Download APK";
        }
      }else{
        if(size)size.textContent=lang==="ar"?"لم تُرفق هذه النسخة بهذا الإصدار":"Not included in this release";
        if(link){
          link.href=release.html_url||"#download";
          link.classList.add("is-disabled");
          link.setAttribute("aria-disabled","true");
          const label=link.querySelector("span");
          if(label)label.textContent=lang==="ar"?"غير متاحة":"Unavailable";
        }
      }
    });
    }finally{
      downloadLoading=false;
      cards.forEach(card=>card.removeAttribute("aria-busy"));
      if(grid)grid.setAttribute("aria-busy","false");
    }
  }
  function formatBytes(bytes){
    if(!Number.isFinite(bytes)||bytes<=0)return "—";
    const units=["B","KB","MB","GB"];
    const index=Math.min(Math.floor(Math.log(bytes)/Math.log(1024)),units.length-1);
    return (bytes/Math.pow(1024,index)).toFixed(index===0?0:1)+" "+units[index];
  }
  loadDownloads();

  // Keep the public download cards synchronized with newly published stable releases.
  // The API reads GitHub Releases directly, so the site does not need a rebuild per APK release.
  function refreshDownloadsIfDue(){
    const now=Date.now();
    if(now-lastDownloadRefresh<15000)return;
    lastDownloadRefresh=now;
    loadDownloads();
  }
  window.setInterval(()=>{
    if(document.visibilityState==="visible")refreshDownloadsIfDue();
  },60000);
  window.addEventListener("focus",refreshDownloadsIfDue);
  document.addEventListener("visibilitychange",()=>{
    if(document.visibilityState==="visible")refreshDownloadsIfDue();
  });

  const year=document.getElementById("year");
  if(year)year.textContent=new Date().getFullYear();

  // Subtle page progress and contextual navigation state.
  const progressFill=document.getElementById("scroll-progress-fill");
  const topButton=document.querySelector(".floating-top");
  let scrollTicking=false;
  function updateScrollUI(){
    const maxScroll=document.documentElement.scrollHeight-window.innerHeight;
    const progress=maxScroll>0?(window.scrollY/maxScroll)*100:0;
    if(progressFill)progressFill.style.width=progress+"%";
    if(topButton)topButton.classList.toggle("is-visible",window.scrollY>420);
    scrollTicking=false;
  }
  window.addEventListener("scroll",()=>{
    if(!scrollTicking){window.requestAnimationFrame(updateScrollUI);scrollTicking=true}
  },{passive:true});
  updateScrollUI();
  const navLinks=[...document.querySelectorAll('.main-nav a[href^="#"]')];
  const sections=navLinks.map(link=>document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if("IntersectionObserver"in window&&sections.length){
    const sectionObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(!entry.isIntersecting)return;
        navLinks.forEach(link=>{
          const active=link.getAttribute("href")==="#"+entry.target.id;
          if(active)link.setAttribute("aria-current","location");
          else link.removeAttribute("aria-current");
        });
      });
    },{rootMargin:"-35% 0px -55% 0px",threshold:0});
    sections.forEach(section=>sectionObserver.observe(section));
  }
  document.addEventListener("keydown",event=>{
    if(event.key!=="Escape")return;
    const nav=document.querySelector(".main-nav");
    const toggle=document.querySelector(".menu-toggle");
    if(nav&&nav.classList.contains("open")){
      nav.classList.remove("open");
      if(toggle){toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label",root.lang==="ar"?"فتح القائمة":"Open navigation");toggle.focus()}
    }
  });

  const targets=document.querySelectorAll(".intro-grid,.feature-card,.manifesto p,.download-panel,.community-row");
  targets.forEach(el=>el.classList.add("reveal"));
  if("IntersectionObserver"in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}
    }),{threshold:.12});
    targets.forEach(el=>observer.observe(el));
  }else targets.forEach(el=>el.classList.add("visible"));
})();