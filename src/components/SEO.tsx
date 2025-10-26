import { Helmet } from "react-helmet";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
}

const SEO = ({ 
  title = "Sipnatech - Leading Software Training Institute | IBM & Microsoft Partner",
  description = "Expert courses in AI, Machine Learning, AWS, Data Science, and Digital Marketing. Official certificate partner with IBM and Microsoft. Learn from industry experts with flexible online training.",
  keywords = "software training, AI courses, machine learning, AWS certification, data science, digital marketing, IBM certification, Microsoft certification, online training, programming courses",
  image = "/sipnatech-og-image.jpg",
  url = "https://sipnatech.com"
}: SEOProps) => {
  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Sipnatech" />
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <link rel="canonical" href={url} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="Sipnatech" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Additional Meta Tags */}
      <meta name="theme-color" content="#F97316" />
      <meta name="application-name" content="Sipnatech" />
    </Helmet>
  );
};

export default SEO;
