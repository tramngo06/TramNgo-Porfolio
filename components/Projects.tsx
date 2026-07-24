import { Playfair_Display } from "next/font/google";
import ProjectCard from "./ProjectsCard";


const playfair = Playfair_Display({
  subsets:["latin"],
  style:["italic"],
});



const projects = [

{
title:
"Music Disovery With AI",

description:
"Built a recommendation engine for Spotify using machine learning techniques to analyze user listening behavior and generate personalized playlist recommendations.",

role:
"Developed the recommendation pipeline, performed data preprocessing, feature engineering, model evaluation, and data visualization.",

technologies:
"Python • SQL • Jupyter Notebook • Data Visualization • Big Data Analysis",

video:
"https://www.youtube.com/embed/pGntmcy_HX8",

github:
"https://github.com/tramngo06/Spotify-Recommender-System"
},

{
title:
"AI Fashion Stylist ",

description:
"What if AI could become your personal fashion stylist? This project uses machine learning to understand fashion products and recommend styles tailored to each shopper's preferences.",

role:
"Build end-to-end ML pipeline, recommendation system to generate items, delivery insights of customer behavior, testing the system's trust-worhtiness ",

technologies:
"Python • AI/ML • Data Visualization",

video:
"https://www.youtube.com/embed/bPIRBDI5Sus",

github:
"https://github.com/tramngo06/Fashion-Products-Recommender-Engine"
},
{
title: "E-commerce Database",

description:
"Designed and implemented a relational database system for an online retail application including customers, products, orders, payments, and shipping management.",

role:
"Designed database schema, created SQL queries, implemented relationships, and optimized data organization.",

technologies:
"SQL • Database Design",

video:
"",

github:
"https://github.com/tramngo06/Online-Retail-Database"
},
{
title:
"Fake Articles Detection ",

description:
"Can AI help stop misinformation? This project uses natural language processing and machine learning to identify fake news articles and support more trustworthy information online.",

role:
"Perfome EDA & visualization, prepare text features, and built AI/ML models to detect misclassified informations online",

technologies:
"Python • AI/ML • Data Visualization",

video:
"",

github:
"https://github.com/tramngo06/Fake-News-Detection-Analysis"
},
{
title:
"Social Media Mood Tracker",

description:
"Computer can think like human! This project will use AI/ML to classify wheter a social media post/content/status is positive, negative, or neutral. This is a foundation step to help remove and block any toxic contents. This is built using [re-trained models on HuggingFace.",

role:
"Performed EDA, processed text data, and developed NLP models to classify sentiment and analyze social media trends.",

technologies:
"Python • EDA • Data Visualization • Jupyter Notebook",

video:
"",

github:
"https://github.com/tramngo06/Twitter-Text-Sentiment-Classification"
}




];



export default function Projects(){

return(

<section
id="projects"
className="
min-h-screen
bg-gradient-to-b
from-black
to-[#12081f]
text-white
px-20
py-32
"
>


<div className="max-w-7xl mx-auto">


{/* TITLE */}

<div className="mb-16">


<h2
className="
text-5xl
tracking-[0.2em]
font-bold
text-center
"
>
Projects
</h2>



<p
className="
text-gray-300
mt-5
text-3xl
"
>

Things I{" "}

<span
className={`
${playfair.className}
text-4xl
text-pink-300
`}
>
Shipped
</span>


</p>


</div>




{/* PROJECT GRID */}

<div
className="
grid
md:grid-cols-2
gap-8
"
>


{
projects.map((project,index)=>(

<ProjectCard
key={index}
project={project}
/>

))
}



</div>



</div>


</section>


)

}