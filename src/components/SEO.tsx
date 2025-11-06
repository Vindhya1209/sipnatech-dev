// import { Helmet } from "react-helmet";

// interface SEOProps {
//   title?: string;
//   description?: string;
//   keywords?: string;
//   image?: string;
//   url?: string;
// }

// const SEO = ({ 
//   title = "Sipnatech - Leading Software Training Institute | IBM & Microsoft Partner",
//   description = "Expert courses in AI, Machine Learning, AWS, Data Science, and Digital Marketing. Official certificate partner with IBM and Microsoft. Learn from industry experts with flexible online training.",
//   keywords = "software training, AI courses, machine learning, AWS certification, data science, digital marketing, IBM certification, Microsoft certification, online training, programming courses",
//   image = "/sipnatech-og-image.jpg",
//   url = "https://sipnatech.com"
// }: SEOProps) => {
//   return (
//     <Helmet>
//       {/* Primary Meta Tags */}
//       <title>{title}</title>
//       <meta name="title" content={title} />
//       <meta name="description" content={description} />
//       <meta name="keywords" content={keywords} />
//       <meta name="author" content="Sipnatech" />
//       <meta name="robots" content="index, follow" />
//       <meta name="language" content="English" />
//       <link rel="canonical" href={url} />

//       {/* Open Graph / Facebook */}
//       <meta property="og:type" content="website" />
//       <meta property="og:url" content={url} />
//       <meta property="og:title" content={title} />
//       <meta property="og:description" content={description} />
//       <meta property="og:image" content={image} />
//       <meta property="og:site_name" content="Sipnatech" />

//       {/* Twitter */}
//       <meta name="twitter:card" content="summary_large_image" />
//       <meta name="twitter:url" content={url} />
//       <meta name="twitter:title" content={title} />
//       <meta name="twitter:description" content={description} />
//       <meta name="twitter:image" content={image} />

//       {/* Additional Meta Tags */}
//       <meta name="theme-color" content="#F97316" />
//       <meta name="application-name" content="Sipnatech" />
//     </Helmet>
//   );
// };

// export default SEO;

import { Helmet } from "react-helmet";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
}

const SEO = ({
  title = "SipnaTech – Software Training & Web Development | Vijayawada",
  description = "SipnaTech offers professional online and offline training in Python, Power BI, Data Science, Web Development, and Full Stack Development with 100% job assistance and real-time projects.",
  keywords = "SipnaTech, software training in Vijayawada, online IT courses, Best training institue in vijayawada,full stack development, data science training, Power BI, Python, web development, job oriented courses, tech training institute",
  image = "https://sipnatech.com/assets/images/logo.png",
  url = "https://sipnatech.com/"
}: SEOProps) => {
  return (
    <Helmet>
      {/* ✅ Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="SipnaTech Technologies" />
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      <link rel="canonical" href={url} />

      {/* ✅ Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content="Join SipnaTech to build your career in IT with real-time projects, expert trainers, and 100% job support. Learn Python, Power BI, Data Science, and more." />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="SipnaTech" />

      {/* ✅ Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content="Top software training institute in Vijayawada. Learn Full Stack, Data Science, and Power BI with job-oriented courses." />
      <meta name="twitter:image" content={image} />

      {/* ✅ Favicon */}
      <link rel="icon" type="image/png" href="https://sipnatech.com/assets/images/favicon.png" />

      {/* ✅ Extra SEO signals */}
      <meta name="theme-color" content="#F97316" />
      <meta name="application-name" content="SipnaTech" />
    </Helmet>
  );
};

export default SEO;
