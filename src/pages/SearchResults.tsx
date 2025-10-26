import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, FileText, BookOpen, Award, Globe } from "lucide-react";
import { searchContent } from "@/lib/searchData";
import { Helmet } from "react-helmet";

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [results, setResults] = useState<any[]>([]);

  useEffect(() => {
    if (query) {
      const searchResults = searchContent(query);
      setResults(searchResults);
    } else {
      setResults([]);
    }
  }, [query]);

  const getIcon = (type: string) => {
    switch (type) {
      case "course":
        return BookOpen;
      case "service":
        return Globe;
      case "certification":
        return Award;
      case "page":
        return FileText;
      default:
        return FileText;
    }
  };

  const getBadgeVariant = (type: string) => {
    switch (type) {
      case "course":
        return "default";
      case "service":
        return "secondary";
      case "certification":
        return "outline";
      default:
        return "outline";
    }
  };

  return (
    <>
      <Helmet>
        <title>Search Results: {query} | Sipnatech</title>
        <meta name="description" content={`Search results for "${query}" - Find courses, services, and more at Sipnatech`} />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Navbar />
        
        <main className="flex-1">
          {/* Header */}
          <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-12">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <Search className="h-8 w-8 text-primary" />
                  <h1 className="text-3xl md:text-4xl font-bold">Search Results</h1>
                </div>
                {query && (
                  <p className="text-lg text-muted-foreground">
                    Showing results for: <span className="font-semibold text-foreground">"{query}"</span>
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Results */}
          <section className="py-12">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                {!query ? (
                  <div className="text-center py-12">
                    <Search className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                    <h2 className="text-2xl font-semibold mb-2">Start Searching</h2>
                    <p className="text-muted-foreground">
                      Enter a search term in the search bar above to find courses, services, and more.
                    </p>
                  </div>
                ) : results.length === 0 ? (
                  <div className="text-center py-12">
                    <Search className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                    <h2 className="text-2xl font-semibold mb-2">No Results Found</h2>
                    <p className="text-muted-foreground mb-6">
                      We couldn't find anything matching "{query}". Try different keywords or browse our courses.
                    </p>
                    <Link 
                      to="/courses" 
                      className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6"
                    >
                      Browse All Courses
                    </Link>
                  </div>
                ) : (
                  <>
                    <div className="mb-6">
                      <p className="text-muted-foreground">
                        Found <span className="font-semibold text-foreground">{results.length}</span> result{results.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                    
                    <div className="space-y-4">
                      {results.map((result, index) => {
                        const IconComponent = getIcon(result.type);
                        return (
                          <Link key={index} to={result.link}>
                            <Card className="hover:shadow-lg transition-all duration-300 hover:border-primary/30">
                              <CardHeader>
                                <div className="flex items-start justify-between gap-4">
                                  <div className="flex items-start gap-3 flex-1">
                                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                                      <IconComponent className="w-5 h-5 text-primary" />
                                    </div>
                                    <div className="flex-1">
                                      <CardTitle className="text-xl mb-2 hover:text-primary transition-colors">
                                        {result.title}
                                      </CardTitle>
                                      <CardDescription className="text-base">
                                        {result.description}
                                      </CardDescription>
                                    </div>
                                  </div>
                                  <Badge variant={getBadgeVariant(result.type) as any}>
                                    {result.type}
                                  </Badge>
                                </div>
                              </CardHeader>
                            </Card>
                          </Link>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            </div>
          </section>
        </main>

        <Footer />
        <WhatsAppButton />
      </div>
    </>
  );
};

export default SearchResults;
