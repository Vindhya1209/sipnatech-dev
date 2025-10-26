import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

interface CourseNavigationProps {
  courseName: string;
}

const CourseNavigation = ({ courseName }: CourseNavigationProps) => {
  return (
    <nav className="bg-muted py-4 border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-2 text-sm">
          <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
            Home
          </Link>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
          <Link to="/courses" className="text-muted-foreground hover:text-primary transition-colors">
            Courses
          </Link>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
          <span className="text-foreground font-medium">{courseName}</span>
        </div>
      </div>
    </nav>
  );
};

export default CourseNavigation;
