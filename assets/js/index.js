let btn = document.getElementById("settings-sidebar");
let btncloos = document.getElementById("close-settings");
let settingssidebar = document.getElementById("settings-sidebar");
let btnNext = document.getElementById("next-testimonial");
let btnprev = document.getElementById("prev-testimonial");
let testimonialscarousel = document.getElementById("testimonials-carousel");
let btntow = document.getElementById("btn-tow");
let btns = document.querySelectorAll("#portfolio button");
let btnsetting = document.getElementById("settings-toggle");
let mycolor = document.getElementById("my-color");
let mycolortow = document.getElementById("my-color-tow");
let mycolorthree = document.getElementById("my-color-three");
let mycolorFour =document.getElementById("my-color-four");
let Homelink = document.getElementById("Homelink");
let aboutLink = document.getElementById("aboutlink");
let portfoliolink = document.getElementById("portfoliolink");
let experiencelink = document.getElementById("experiencelink");
let testimonialslink = document.getElementById("testimonialslink");
let contactlink = document.getElementById("contactlink");
let herosection = document.getElementById("hero-section");
let skillssection = document.getElementById("skills-section");
let portfoliosection = document.getElementById("portfolio");
let experiencesection  = document.getElementById("experience");
let testimonialssection = document.getElementById("testimonials")





let navLinks = [
  document.getElementById("Homelink"),
  document.getElementById("portfoliolink"),
  document.getElementById("experiencelink"),
  document.getElementById("testimonialslink"),
  document.getElementById("contactlink"),
  document.getElementById("aboutlink")
];
console.log(contactlink);


function hamada()
{
  document.documentElement.classList.toggle("dark")
}

function btnsettings()
{
  btn.classList.remove("translate-x-full")
  btnsetting.classList.add("hidden")

  
}


btncloos.addEventListener("click" , function()
{
  settingssidebar.classList.add("translate-x-full")
   btnsetting.classList.remove("hidden")
}) 


btnNext.addEventListener("click" , function(){
    testimonialscarousel.classList.add("slider")
    if(index === 6)
    {
      index = 0
    }
    
})

btnprev.addEventListener("click" , function(){
  testimonialscarousel.classList.add("sliderprev")
  
})





var projects = [
  {
    image: "/assets/imgs/portfolio-1-BqicZ04C.webp",
    lable : "موقع ويب",
    title : "متجر إلكتروني متكامل",
    desc : "  منصة تجارة إلكترونية حديثة مع نظام دفع آمن وإدارة المنتجات", 
    tools : [ "react" , "node js" , "mongodb"],
    category : "website"
  },
  {
    image: "assets/imgs/portfolio-2-D0_acfF_.webp",
    lable : "تطبيق",
    title : "تطبيق إدارة المهام",
    desc : "تطبيق ويب تفاعلي لإدارة المهام مع ميزات التعاون الجماعي", 
    tools : [ "Vue.js" , "Firebase" , "Tailwind"],
    category : "mobile"
  },
  {
    image: "assets/imgs/portfolio-3-uJsBXCgl.webp",
    lable : "تصميم",
    title : "موقع شخصي إبداعي",
    desc : "تصميم موقع شخصي بأسلوب عصري وألوان جريئة", 
    tools : [ "Figma" , "UI/UX" , "Prototype"],
    category : "design"
  },
  {
    image: "assets/imgs/portfolio-4-Czusdp5K.webp",
    lable : "موقع ويب",
    title : "موقع شركة استشارية",
    desc : "  موقع احترافي لشركة استشارات مع نظام حجز المواعيد", 
    tools : [ "Next.js" , "TypeScript" , "Prisma"],
    category : "website"
  },
  {
    image: "assets/imgs/portfolio-5-ChqqtI-W.webp",
    lable : "تطبيق",
    title : "لوحة تحليلات اجتماعية",
    desc : "منصة تحليل وإدارة حسابات التواصل الاجتماعي", 
    tools : [ "React" , "Chart.js" , "API"],
    category : "mobile"
  },
  {
    image: "assets/imgs/portfolio-6-C9bxzsei.webp",
    lable : "تجارة",
    title : "متجر أزياء فاخر",
    desc : "منصة تسوق راقية للأزياء مع تجربة مستخدم استثنائية", 
    tools : [ "Next.js" , "Stripe" , "Sanity"],
    category : "ecommerce"
  },
  {
    image: "assets/imgs/portfolio-7-BXDNVwGk.webp",
    lable : "موقع ويب",
    title : "موقع مطعم وتوصيل",
    desc : "منصة طلب طعام مع نظام توصيل وتتبع الطلبات", 
    tools : [ "React" , "Express" , "PostgreSQL"],
    category : "website"
  },
    {
    image: "assets/imgs/portfolio-8-BnHB_F_a.webp",
    lable : "تطبيق",
    title : "تطبيق لياقة بدنية",
    desc : "تطبيق متكامل لتتبع التمارين والتغذية والتقدم", 
    tools : [ "React Native" , "Redux" , "Firebase"],
    category : "mobile"
  },
    {
    image: "assets/imgs/portfolio-9-Q6q-wpwU.webp",
    lable : "تصميم",
    title : "تصميم تطبيق جوال",
    desc : "تصميم UI/UX كامل لتطبيق جوال متعدد الوظائف", 
    tools : [ "Figma" , "Adobe XD" , "Sketch"],
    category : "design"
  },
]




function displayProject (hamada){
  var box = ""

  for (let i = 0; i < projects.length; i++) {

    if(hamada == projects[i].category || hamada == "all") {


      
    box += `
    
                  <div
              class="portfolio-item group relative bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-primary transition-all duration-300 "
              data-category="web"
             
              
            >
              <div class="relative h-72 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                  src="${projects[i].image}"
                  alt="modern e-commerce website design with purple gradient, shopping cart interface, product showcase"
                />
                <div
                  class="absolute inset-0 bg-linear-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-3">
                  <span
                    class="px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                    >${projects[i].lable}</span
                  >
                  <div class="flex gap-2">
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="معاينة المشروع"
                    >
                      <i
                        class="fa-solid fa-eye text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                    <a
                      href="#"
                      class="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center hover:bg-primary transition-colors duration-300 group"
                      aria-label="كود المشروع على GitHub"
                    >
                      <i
                        class="fa-brands fa-github text-slate-600 dark:text-white group-hover:dark:text-white hover:text-white"
                        aria-hidden="true"
                      ></i>
                    </a>
                  </div>
                </div>
                <h3 class="text-2xl font-bold mb-2">${projects[i].title}</h3>
                <p class="text-slate-500 dark:text-slate-400 mb-4">
                  ${projects[i].desc}
                </p>
                <div class="flex flex-wrap gap-2">
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >${projects[i].tools[0]}</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >${projects[i].tools[1]}</span
                  >
                  <span
                    class="px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs"
                    >${projects[i].tools[2]}</span
                  >
                </div>
              </div>
            </div>
            
    `
    

    }
    

  }

  document.getElementById("portfolio-grid").innerHTML= box
}


displayProject("all")









for( var i =0 ; i < btns.length ; i++)
{


  btns[i].addEventListener("click" , function (e)
{

for( let i = 0 ; i < btns.length ; i++ )
{
  btns[i].classList.remove("active")
}
e.target.classList.add("active")
}
 )
}




mycolor.addEventListener("click" , function()
{
  document.documentElement.style.setProperty("--color-secondary" , "orange");
    document.documentElement.style.setProperty("--color-primary" , "orange");
    document.documentElement.style.setProperty("--color-accent" , "orange");
})



mycolortow.addEventListener("click" , function()
{
  document.documentElement.style.setProperty("--color-secondary" , "#09c");
   document.documentElement.style.setProperty("--color-primary" , "#09c");
   document.documentElement.style.setProperty("--color-accent" , "#09c");
})

mycolorthree.addEventListener("click" , function()
{
  document.documentElement.style.setProperty("--color-secondary" , "green");
   document.documentElement.style.setProperty("--color-primary" , "green");
   document.documentElement.style.setProperty("--color-accent" , "green");
})

mycolorFour.addEventListener("click" , function()
{
  document.documentElement.style.setProperty("--color-secondary" , "orangered");
   document.documentElement.style.setProperty("--color-primary" , "orangered");
   document.documentElement.style.setProperty("--color-accent" , "orangered");
})




let aboutSection = document.getElementById("about")





window.addEventListener( "scroll" , function() {


console.log( window.scrollY);

console.log(aboutSection.offsetTop);


if(  window.scrollY >= herosection.offsetTop  ) {



for( let i = 0  ; i < navLinks.length ; i++)
{
navLinks[i].classList.remove("active")

}

  
  Homelink.classList.add("active")



}


 if( window.scrollY >= aboutSection.offsetTop)
{
  console.log("hm");
  
for( let i = 0  ; i < navLinks.length ; i++)
{
navLinks[i].classList.remove("active")

}
aboutLink.classList.add("active")

} 

 if( window.scrollY >= skillssection.offsetTop)
{
  // console.log("hm");
  
for( let i = 0  ; i < navLinks.length ; i++)
{
navLinks[i].classList.remove("active")

}
portfoliolink.classList.add("active")

} 

 if( window.scrollY >=  portfoliosection.offsetTop)
{
  // console.log("hm");
  
for( let i = 0  ; i < navLinks.length ; i++)
{
navLinks[i].classList.remove("active")

}
experiencelink.classList.add("active")

} 

 if( window.scrollY >=  experiencesection.offsetTop)
{
  // console.log("hm");
  
for( let i = 0  ; i < navLinks.length ; i++)
{
navLinks[i].classList.remove("active")

}
testimonialslink.classList.add("active")

} 
 if( window.scrollY >=  testimonialssection.offsetTop)
{
  // console.log("hm");
  
for( let i = 0  ; i < navLinks.length ; i++)
{
navLinks[i].classList.remove("active")

}
contactlink.classList.add("active")

} 


} )